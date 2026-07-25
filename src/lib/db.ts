/**
 * db.ts — MongoDB Atlas data layer.
 *
 * One-time JSON → MongoDB migration already completed (`_migration_state`
 * document with key `json_to_mongodb_v1` was written on first successful
 * import). All CRUD now goes through MongoDB Atlas exclusively — the
 * legacy JSON fallback has been removed.
 *
 * Collections used by the app:
 *   users, sessions, products, categories, brands, orders, cart,
 *   wishlist, reviews, notifications, settings, coupons, couponUsages,
 *   pending_codes, image_library, _migration_state
 */

import { MongoClient, type Db, type Collection, type Filter } from "mongodb";

type AnyDoc = Record<string, any>;

const MONGODB_DB = process.env.MONGODB_DB || "eyewear_store";
const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  throw new Error("Missing MONGODB_URI in environment");
}

// ── Connection ───────────────────────────────────────────────────────────────
//
// The client (and its in-flight connect promise) are cached on `globalThis` so
// that Next.js dev-mode hot reloads reuse a single pooled connection instead of
// opening a new one on every module reload.
//
// IMPORTANT: if a connection attempt fails we MUST clear the cached promise.
// Otherwise a single transient network blip (e.g. an Atlas server-selection
// timeout) would leave a permanently-rejected promise cached, turning a brief
// hiccup into a persistent outage until the process restarts.

const globalForMongo = globalThis as unknown as {
  _mongoClient?: MongoClient;
  _mongoClientPromise?: Promise<MongoClient>;
};

function createClient(): MongoClient {
  return new MongoClient(MONGODB_URI!, {
    // Generous timeouts: Atlas free-tier clusters can be slow to wake on the
    // first request. 5s was too aggressive and caused intermittent 500s.
    serverSelectionTimeoutMS: 15000,
    connectTimeoutMS: 15000,
    socketTimeoutMS: 45000,
    maxPoolSize: 10,
    retryWrites: true,
    retryReads: true,
  });
}

function getClient(): Promise<MongoClient> {
  if (!globalForMongo._mongoClientPromise) {
    const client = createClient();
    globalForMongo._mongoClient = client;
    globalForMongo._mongoClientPromise = client.connect().catch((err) => {
      // Reset the cache so the next call retries with a fresh client instead
      // of returning this rejected promise forever.
      globalForMongo._mongoClient = undefined;
      globalForMongo._mongoClientPromise = undefined;
      throw err;
    });
  }
  return globalForMongo._mongoClientPromise;
}

async function connect(): Promise<Db> {
  // Retry once on transient connection failures before giving up.
  try {
    const client = await getClient();
    return client.db(MONGODB_DB);
  } catch {
    const client = await getClient();
    return client.db(MONGODB_DB);
  }
}

async function getCollection<T extends AnyDoc>(collection: string): Promise<Collection<T>> {
  const database = await connect();
  return database.collection<T>(collection);
}

// ── Indexes (created lazily once) ────────────────────────────────────────────

let indexesEnsured = false;
async function ensureIndexes(): Promise<void> {
  if (indexesEnsured) return;
  const database = await connect();

  await Promise.all([
    database.collection("users").createIndex({ id: 1 }, { unique: true }),
    database.collection("users").createIndex({ email: 1 }, { unique: true }),
    database.collection("sessions").createIndex({ id: 1 }, { unique: true }),
    database.collection("sessions").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    database.collection("products").createIndex({ id: 1 }, { unique: true }),
    database.collection("products").createIndex({ slug: 1 }),
    database.collection("products").createIndex({ category: 1 }),
    database.collection("products").createIndex({ brand: 1 }),
    database.collection("orders").createIndex({ id: 1 }, { unique: true }),
    database.collection("orders").createIndex({ customerId: 1 }),
    database.collection("orders").createIndex({ orderStatus: 1 }),
    database.collection("orders").createIndex({ createdAt: -1 }),
    database.collection("categories").createIndex({ id: 1 }, { unique: true }),
    database.collection("categories").createIndex({ slug: 1 }, { unique: true }),
    database.collection("brands").createIndex({ id: 1 }, { unique: true }),
    database.collection("brands").createIndex({ slug: 1 }, { unique: true }),
    database.collection("coupons").createIndex({ id: 1 }, { unique: true }),
    database.collection("coupons").createIndex({ code: 1 }, { unique: true }),
    database.collection("couponUsages").createIndex({ couponCode: 1 }),
    database.collection("couponUsages").createIndex({ userId: 1 }),
    database.collection("pending_codes").createIndex({ id: 1 }, { unique: true }),
    database.collection("settings").createIndex({ id: 1 }, { unique: true }),
  ]);

  indexesEnsured = true;
}

// ── Document shape normalization ─────────────────────────────────────────────

function stripMongoMeta<T extends AnyDoc>(doc: AnyDoc | null): T | null {
  if (!doc) return null;
  const { _id, ...rest } = doc;
  return rest as T;
}

// ── Public CRUD helpers ─────────────────────────────────────────────────────

export async function readCollection<T extends AnyDoc>(collection: string): Promise<T[]> {
  await ensureIndexes();
  const col = await getCollection<T>(collection);
  const docs = await col.find({}).toArray();
  return docs.map((d) => stripMongoMeta<T>(d) as T);
}

export async function writeCollection<T extends AnyDoc>(
  collection: string,
  data: T[]
): Promise<void> {
  await ensureIndexes();
  const col = await getCollection<T>(collection);
  await col.deleteMany({});
  if (data.length) {
    await col.insertMany(data as any);
  }
}

export async function readOne<T extends { id: string } & AnyDoc>(
  collection: string,
  id: string
): Promise<T | null> {
  await ensureIndexes();
  const col = await getCollection<T>(collection);
  const doc = await col.findOne({ id } as any);
  return stripMongoMeta<T>(doc) as T | null;
}

export async function findOne<T extends AnyDoc>(
  collection: string,
  predicate: (item: T) => boolean
): Promise<T | null> {
  const items = await readCollection<T>(collection);
  return items.find(predicate) ?? null;
}

export async function findOneBy<T extends AnyDoc>(
  collection: string,
  query: Filter<T>
): Promise<T | null> {
  await ensureIndexes();
  const col = await getCollection<T>(collection);
  const doc = await col.findOne(query);
  return stripMongoMeta<T>(doc) as T | null;
}

export async function insertOne<T extends { id: string } & AnyDoc>(
  collection: string,
  item: T
): Promise<T> {
  await ensureIndexes();
  const col = await getCollection<T>(collection);
  await col.updateOne({ id: item.id } as any, { $set: item } as any, { upsert: true });
  return item;
}

export async function updateOne<T extends { id: string } & AnyDoc>(
  collection: string,
  id: string,
  updates: Partial<T>
): Promise<T | null> {
  await ensureIndexes();
  const col = await getCollection<T>(collection);
  // NOTE: mongodb driver v6 returns the document directly from
  // findOneAndUpdate (not wrapped in `{ value }` like v4/v5). Reading
  // `result.value` here would always be undefined.
  const result = await col.findOneAndUpdate(
    { id } as any,
    { $set: updates } as any,
    { returnDocument: "after" }
  );
  return stripMongoMeta<T>(result as AnyDoc) as T | null;
}

export async function deleteOne<T extends { id: string } & AnyDoc>(
  collection: string,
  id: string
): Promise<boolean> {
  await ensureIndexes();
  const col = await getCollection<T>(collection);
  const res = await col.deleteOne({ id } as any);
  return (res.deletedCount ?? 0) > 0;
}

export function generateId(prefix: string = ""): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return prefix ? `${prefix}_${timestamp}${random}` : `${timestamp}${random}`;
}
