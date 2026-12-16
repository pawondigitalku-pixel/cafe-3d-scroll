import { test } from "node:test";
import assert from "node:assert/strict";
import { decideSync } from "../src/lib/sync-decide.ts";

test("cloud kosong: unggah", () => {
  assert.equal(decideSync(100, null, null), "push");
  assert.equal(decideSync(100, null, 50), "push");
});

test("perangkat baru dengan cadangan di cloud: ambil cloud walau lokal lebih baru", () => {
  assert.equal(decideSync(900, 100, null), "pull");
});

test("tidak ada yang berubah sejak sinkron terakhir", () => {
  assert.equal(decideSync(100, 100, 100), "same");
});

test("hanya satu sisi berubah", () => {
  assert.equal(decideSync(100, 200, 100), "pull");
  assert.equal(decideSync(200, 100, 100), "push");
});

test("keduanya berubah: yang terakhir diubah menang", () => {
  assert.equal(decideSync(300, 200, 100), "push");
  assert.equal(decideSync(200, 300, 100), "pull");
});
