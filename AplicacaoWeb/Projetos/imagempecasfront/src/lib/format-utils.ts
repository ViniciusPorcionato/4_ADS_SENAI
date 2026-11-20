export function formatBytes(bytes: number = 0, decimals: number = 2) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 Bytes";
  const precision = Number.isFinite(decimals)
    ? Math.min(20, Math.max(0, Math.trunc(decimals)))
    : 2;
  const units = ["Bytes", "KB", "MB", "GB"];
  const index = Math.min(
    units.length - 1,
    Math.max(0, Math.floor(Math.log(bytes) / Math.log(1024))),
  );
  return `${(bytes / 1024 ** index).toLocaleString("pt-BR", {
    maximumFractionDigits: precision,
  })} ${units[index]}`;
}

export function formatDate(date: string = "") {
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(date)) return date;
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/.exec(date);
  return match ? `${match[3]}/${match[2]}/${match[1]}` : "Não informada";
}
