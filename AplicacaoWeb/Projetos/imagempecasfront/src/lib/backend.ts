import { getImagesApiUrl } from "./images-api-url.mjs";

export function apiError(error: string, status = 502) {
  return Response.json({ error }, { status });
}

export async function backendFetch(path: string, init?: RequestInit) {
  return fetch(`${getImagesApiUrl()}${path}`, {
    ...init,
    cache: "no-store",
    signal: AbortSignal.timeout(45000),
  });
}
