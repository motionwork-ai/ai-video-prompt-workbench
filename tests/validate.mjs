import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const prompts = JSON.parse(await readFile(new URL("../data/prompts.json", import.meta.url), "utf8"));
const required = ["id", "title", "category", "useCase", "duration", "aspect", "tags", "prompt", "negative", "tip"];
const ids = new Set();
const categories = new Set();

assert.ok(prompts.length >= 20, "library should contain at least 20 prompts");
for (const item of prompts) {
  for (const field of required) assert.ok(item[field], `${item.id || "unknown"} missing ${field}`);
  assert.ok(!ids.has(item.id), `duplicate id: ${item.id}`);
  ids.add(item.id);
  categories.add(item.category);
  assert.match(item.duration, /^\d+s$/);
  assert.match(item.aspect, /^(9:16|16:9)$/);
  assert.ok(item.prompt.length >= 180, `${item.id} prompt is too thin`);
  assert.ok(item.negative.length >= 20, `${item.id} negative prompt is too thin`);
  assert.ok(Array.isArray(item.tags) && item.tags.length >= 2, `${item.id} needs tags`);
  assert.doesNotMatch(JSON.stringify(item), /https?:\/\//, `${item.id} should not contain external URLs`);
}
assert.ok(categories.size >= 6, "library should cover at least six categories");
console.log(`Validated ${prompts.length} prompts across ${categories.size} categories.`);
