import { test } from "node:test";
import assert from "node:assert/strict";
import { dateKey, gregorianDaysOfHijriMonth, toHijri } from "../src/lib/hijri.ts";

test("1 Ramadan 1447 H (Umm al-Qura) jatuh pada 18 Februari 2026", () => {
  assert.deepEqual(toHijri(new Date(2026, 1, 18)), { day: 1, month: 9, year: 1447 });
});

test("offset menggeser (Syakban 1447 berumur 29 hari) tanggal Hijriah", () => {
  assert.deepEqual(toHijri(new Date(2026, 1, 18), -1), { day: 29, month: 8, year: 1447 });
});

test("bulan Ramadan berisi 29 atau 30 hari berurutan", () => {
  const days = gregorianDaysOfHijriMonth(1447, 9, 0, new Date(2026, 0, 1));
  assert.ok(days.length === 29 || days.length === 30);
  assert.equal(dateKey(days[0]), "2026-02-18");
  for (let i = 1; i < days.length; i++) assert.equal(days[i].getTime() - days[i - 1].getTime() > 0, true);
});
