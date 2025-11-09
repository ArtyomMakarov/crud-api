export function extractUserId(path: string): string | null {
  const match = path.match(/^\/api\/users\/(.+)$/);
  return match ? match[1] : null;
}
