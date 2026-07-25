import { supabase } from './supabase';

type AnyDoc = Record<string, any>;

export async function readCollection<T extends AnyDoc>(collection: string): Promise<T[]> {
  const { data, error } = await supabase.from(collection).select('*');
  if (error) throw error;
  return (data || []) as T[];
}

export async function readOne<T extends AnyDoc>(
  collection: string,
  id: string
): Promise<T | null> {
  const { data, error } = await supabase.from(collection).select('*').eq('id', id).single();
  if (error && error.code !== 'PGRST116') throw error;
  return data as T | null;
}

export async function findOneBy<T extends AnyDoc>(
  collection: string,
  predicate: (item: T) => boolean
): Promise<T | null> {
  const items = await readCollection<T>(collection);
  return items.find(predicate) ?? null;
}

export async function insertOne<T extends { id: string } & AnyDoc>(
  collection: string,
  item: T
): Promise<T> {
  const { data, error } = await supabase.from(collection).upsert(item as any).select().single();
  if (error) throw error;
  return data as T;
}

export async function writeCollection<T extends { id: string } & AnyDoc>(
  collection: string,
  items: T[]
): Promise<void> {
  const { error } = await supabase.from(collection).upsert(items as any);
  if (error) throw error;
}

export async function updateOne<T extends { id: string } & AnyDoc>(
  collection: string,
  id: string,
  updates: Partial<T>
): Promise<T | null> {
  const { data, error } = await supabase.from(collection).update(updates as any).eq('id', id).select().single();
  if (error) throw error;
  return data as T;
}

export async function deleteOne<T = any>(collection: string, id: string): Promise<boolean> {
  const { error } = await supabase.from(collection).delete().eq('id', id);
  return !error;
}

export function generateId(prefix: string = ""): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return prefix ? `${prefix}_${timestamp}${random}` : `${timestamp}${random}`;
}