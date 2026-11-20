import catalog from "../../public/catalog/records.json";
export { formatBytes, formatDate } from "./format-utils";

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
export const demoImages: PartImage[] = catalog;
