import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";

// Importação explícita e repetível: nunca apaga registros e evita duplicações.
const base = (process.env.IMAGES_API_URL || "http://localhost:8080").replace(
  /\/$/,
  "",
);
const endpoint = `${base}/v1/images`;
const catalog = JSON.parse(
  await readFile(
    new URL("../seed/computer-parts/catalog.json", import.meta.url),
    "utf8",
  ),
);
async function list() {
  const response = await fetch(endpoint, {
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok)
    throw new Error(
      `Não foi possível consultar o catálogo: HTTP ${response.status}`,
    );
  const records = await response.json();
  if (!Array.isArray(records))
    throw new Error("A API retornou um catálogo inválido.");
  return records;
}

const existing = await list();
const names = new Set(existing.map((item) => item.name));
const result = [];
for (const item of catalog) {
  const bytes = await readFile(
    new URL(`../public/catalog/${item.file}`, import.meta.url),
  );
  if (!bytes.length || bytes.length > 4 * 1024 * 1024)
    throw new Error(`Tamanho de imagem inválido: ${item.file}`);
  if (names.has(item.name)) {
    console.log(`Já cadastrado: ${item.name}`);
    continue;
  }
  const body = new FormData();
  body.set("name", item.name);
  item.tags
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
    .forEach((tag) => body.append("tags", tag));
  body.set("file", new Blob([bytes], { type: "image/jpeg" }), item.file);
  const response = await fetch(endpoint, {
    method: "POST",
    body,
    signal: AbortSignal.timeout(45000),
  });
  if (!response.ok)
    throw new Error(`Falha ao cadastrar ${item.name}: HTTP ${response.status}`);
  names.add(item.name);
  result.push({ name: item.name, location: response.headers.get("location") });
  console.log(`Cadastrado: ${item.name}`);
}

const records = await list();
const verified = [];
for (const item of catalog) {
  const record = records.find((record) => record.name === item.name);
  if (!record)
    throw new Error(`Registro não encontrado após a importação: ${item.name}`);
  const id = new URL(record.url).pathname.split("/").filter(Boolean).pop();
  const response = await fetch(`${endpoint}/${encodeURIComponent(id)}`, {
    signal: AbortSignal.timeout(15000),
  });
  if (
    !response.ok ||
    !response.headers.get("content-type")?.startsWith("image/jpeg")
  )
    throw new Error(`Imagem indisponível para ${item.name}`);
  const actual = Buffer.from(await response.arrayBuffer());
  const expected = await readFile(
    new URL(`../public/catalog/${item.file}`, import.meta.url),
  );
  const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
  if (hash(actual) !== hash(expected))
    throw new Error(
      `A imagem cadastrada não corresponde ao arquivo local: ${item.name}`,
    );
  verified.push({
    id,
    name: item.name,
    file: item.file,
    size: actual.length,
    sha256: hash(actual),
    uploadDate: record.uploadDate,
  });
}
await writeFile(
  new URL("../seed/computer-parts/import-result.json", import.meta.url),
  JSON.stringify(
    {
      verifiedAt: new Date().toISOString(),
      created: result.length,
      verifiedCount: verified.length,
      records: verified,
    },
    null,
    2,
  ) + "\n",
);
console.log(
  `${verified.length} produtos conferidos na API, com imagens idênticas aos arquivos locais. ${result.length} novos registros.`,
);
