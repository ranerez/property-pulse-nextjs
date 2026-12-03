// Converts top-level ObjectId/Date values of a `.lean()` document to strings so
// the object can be passed from Server Components to Client Components.
export function convertToSerializableObject<T extends object>(leanDocument: T): T {
  const doc = leanDocument as Record<string, unknown>;
  for (const key of Object.keys(doc)) {
    const value = doc[key] as { toJSON?: unknown; toString?: unknown } | null;
    if (value != null && typeof value.toJSON === 'function' && typeof value.toString === 'function') {
      doc[key] = value.toString();
    }
  }
  return leanDocument;
}
