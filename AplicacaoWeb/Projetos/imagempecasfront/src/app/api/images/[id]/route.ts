import { apiError, backendFetch } from "@/lib/backend";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  if (!/^[a-zA-Z0-9-]+$/.test(id))
    return apiError("Identificador de imagem inválido.", 400);
  try {
    const response = await backendFetch(`/${encodeURIComponent(id)}`);
    if (!response.ok)
      return apiError(
        "Imagem não encontrada.",
        response.status === 404 ? 404 : 502,
      );
    const type = response.headers.get("content-type")?.split(";")[0] || "";
    if (!["image/png", "image/jpeg", "image/gif"].includes(type))
      return apiError("Formato de imagem não suportado.");
    const headers = new Headers({
      "Content-Type": type,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, max-age=300",
    });
    const disposition = response.headers.get("content-disposition");
    if (disposition) headers.set("Content-Disposition", disposition);
    return new Response(response.body, {
      headers,
    });
  } catch {
    return apiError("Serviço de imagens indisponível.", 503);
  }
}
