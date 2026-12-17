import { test } from "node:test";
import assert from "node:assert/strict";
import { generateCode, normalizeCode, hashCode, safeEqual } from "../src/lib/server/license.ts";

test("kode baru selalu lolos normalisasi", () => {
  for (let i = 0; i < 200; i++) {
    const c = generateCode();
    assert.match(c, /^IJ-[2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4}$/);
    assert.equal(normalizeCode(c), c);
  }
});

test("normalisasi menerima huruf kecil, spasi, dan tanpa awalan", () => {
  assert.equal(normalizeCode(" ij-abcd efgh-jkmn "), "IJ-ABCD-EFGH-JKMN");
  assert.equal(normalizeCode("ABCDEFGHJKMN"), "IJ-ABCD-EFGH-JKMN");
});

test("normalisasi menolak bentuk yang salah", () => {
  assert.equal(normalizeCode(""), null);
  assert.equal(normalizeCode("IJ-ABCD-EFGH"), null);
  assert.equal(normalizeCode("IJ-ABCD-EFGH-JKM0"), null); // 0 tidak dipakai
  assert.equal(normalizeCode("IJ-ABCD-EFGH-JKMNP"), null);
});

test("hash stabil dan berbeda per kode", () => {
  assert.equal(hashCode("IJ-ABCD-EFGH-JKMN"), hashCode("IJ-ABCD-EFGH-JKMN"));
  assert.notEqual(hashCode("IJ-ABCD-EFGH-JKMN"), hashCode("IJ-ABCD-EFGH-JKMP"));
});

test("safeEqual", () => {
  assert.equal(safeEqual("rahasia-panjang-123", "rahasia-panjang-123"), true);
  assert.equal(safeEqual("rahasia-panjang-123", "rahasia-panjang-124"), false);
  assert.equal(safeEqual("a", "ab"), false);
});
