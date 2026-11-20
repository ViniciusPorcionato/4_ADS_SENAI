import assert from "node:assert/strict";
import { test } from "node:test";
import { formatBytes, formatDate } from "../src/lib/format-utils.ts";

test("tamanhos: zero, Bytes e limites de KB, MB e GB", () => {
  assert.equal(formatBytes(), "0 Bytes");
  assert.equal(formatBytes(0), "0 Bytes");
  assert.equal(formatBytes(512), "512 Bytes");
  assert.equal(formatBytes(1024), "1 KB");
  assert.equal(formatBytes(1024 ** 2), "1 MB");
  assert.equal(formatBytes(1024 ** 3), "1 GB");
  assert.equal(formatBytes(1.25 * 1024 ** 3), "1,25 GB");
});

test("precisão configurável e entradas inválidas", () => {
  assert.equal(formatBytes(1536), "1,5 KB");
  assert.equal(formatBytes(1536, 0), "2 KB");
  assert.equal(formatBytes(1536, -1), "2 KB");
  assert.equal(formatBytes(1264, 3), "1,234 KB");
  for (const value of [-1, NaN, Infinity]) {
    assert.equal(formatBytes(value), "0 Bytes");
  }
  assert.equal(formatBytes(1024 ** 4), "1.024 GB");
});

test("datas brasileiras da API e ISO legado sem conversão de fuso", () => {
  assert.equal(formatDate("19/11/2026"), "19/11/2026");
  assert.equal(formatDate("2026-11-19"), "19/11/2026");
  assert.equal(formatDate("2026-11-19T00:00:00Z"), "19/11/2026");
  assert.equal(formatDate(), "Não informada");
  assert.equal(formatDate("invalid"), "Não informada");
});
