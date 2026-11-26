import assert from "node:assert/strict";
import { test } from "node:test";
import { getImagesApiUrl } from "../src/lib/images-api-url.mjs";

test("aceita o endereço do servidor e a URL completa do catálogo", () => {
  const endpoint = "https://api.example.com/pecas/v1/images";
  assert.equal(getImagesApiUrl("https://api.example.com/pecas/"), endpoint);
  assert.equal(getImagesApiUrl(` ${endpoint}/ `), endpoint);
  assert.equal(getImagesApiUrl(""), "http://localhost:8080/v1/images");
});
