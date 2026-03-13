const cache = new Map<string, { expiresAt: number; value: unknown }>();

export async function remember<T>(key: string, ttlMs: number, factory: () => Promise<T>): Promise<T> {
  const hit = cache.get(key);
  if (hit && hit.expiresAt > Date.now()) {
    return hit.value as T;
  }

  const value = await factory();
  cache.set(key, { expiresAt: Date.now() + ttlMs, value });
  return value;
}
