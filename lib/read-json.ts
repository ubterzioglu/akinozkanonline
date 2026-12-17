import "server-only";

export async function readSmallJson(request: Request, maxLength: number): Promise<unknown> {
  if (Number(request.headers.get("content-length") ?? 0) > maxLength) return null;
  try {
    const text = await request.text();
    return text.length > maxLength ? null : (JSON.parse(text) as unknown);
  } catch {
    return null;
  }
}
