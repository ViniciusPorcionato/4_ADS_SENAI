import catalog from "../../public/catalog/records.json";

export type PartImage = {
  id: string;
  url: string;
  name: string;
  extension: string;
  size: number;
  uploadDate: string;
  tags?: string[];
};
export const MAX_FILE_SIZE = 4 * 1024 * 1024;
export const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/gif"];
export function formatSize(size: number) {
  return size >= 1024 * 1024
    ? `${(size / (1024 * 1024)).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} MB`
    : `${Math.max(1, Math.round(size / 1024))} KB`;
}
export function validateImage(file: { size: number; type: string } | null) {
  if (!file) return "Selecione um arquivo";
  if (!ACCEPTED_TYPES.includes(file.type))
    return "Formato inválido. Use PNG, JPEG ou GIF";
  if (file.size === 0) return "O arquivo selecionado está vazio";
  if (file.size > MAX_FILE_SIZE) return "O arquivo deve ter no máximo 4 MB";
  return "";
}
export function validateDetails(name: string, tags: string) {
  return {
    name: !name.trim()
      ? "Informe o nome da peça"
      : name.trim().length > 50
        ? "O nome deve ter no máximo 50 caracteres"
        : "",
    tags: !tags.split(",").some((tag) => tag.trim())
      ? "Informe pelo menos uma palavra-chave"
      : tags.trim().length > 50
        ? "As palavras-chave devem ter no máximo 50 caracteres"
        : "",
  };
}
// Catálogo ilustrativo local; a galeria principal usa os registros da API.
export const demoImages: PartImage[] = catalog;

export function formatDate(date: string) {
  const [year, month, day] = date.split("T")[0].split("-");
  return day && month && year ? `${day}/${month}/${year}` : "Não informada";
}
