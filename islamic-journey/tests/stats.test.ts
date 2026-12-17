import { test } from "node:test";
import assert from "node:assert/strict";
import { dayScore, keyOf, lastDays, summarize } from "../src/lib/stats.ts";

const data = {
  tracker: {
    "2026-12-13": { fardh: { fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true }, sunnah: { dhuha: true }, tilawah: 5, dzikir: true, sedekah: false, puasa: false },
    "2026-12-14": { fardh: { fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true }, sunnah: {}, tilawah: 0, dzikir: false, sedekah: true, puasa: true },
    "2026-12-15": { fardh: { fajr: true, dhuhr: true }, sunnah: { rawatib: true, witir: false }, tilawah: 0, dzikir: false, sedekah: false, puasa: false },
  },
  quran: { readLog: { "2026-12-14": 20 } },
} as never;

test("lastDays menghasilkan rentang berurutan, termasuk lintas bulan", () => {
  const d = lastDays(new Date(2026, 11, 2), 4).map(keyOf);
  assert.deepEqual(d, ["2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02"]);
});

test("dayScore menggabungkan tilawah manual dan dari pembaca Al-Qur'an", () => {
  const s = dayScore(data, "2026-12-14");
  assert.equal(s.fardh, 5);
  assert.equal(s.tilawah, 20);
  assert.equal(s.sedekah, true);
  assert.equal(dayScore(data, "2026-12-15").sunnah, 1);
  assert.equal(dayScore(data, "2026-01-01").fardh, 0);
});

test("summarize menghitung rasio dan hari lengkap berturut-turut", () => {
  const keys = ["2026-12-12", "2026-12-13", "2026-12-14"];
  const sum = summarize(keys.map((k) => dayScore(data, k)));
  assert.equal(sum.streak, 2);
  assert.equal(sum.fullFardhDays, 2);
  assert.equal(sum.tilawah, 25);
  assert.equal(Math.round(sum.fardhRate * 100), 67);
  // Hari ini (12-15) baru 2/5: belum memutus rangkaian 13–14.
  assert.equal(summarize(["2026-12-13", "2026-12-14", "2026-12-15"].map((k) => dayScore(data, k))).streak, 2);
  // Hari yang terlewat di tengah tetap memutus rangkaian.
  assert.equal(summarize(["2026-12-13", "2026-12-15", "2026-12-14"].map((k) => dayScore(data, k))).streak, 1);
  assert.equal(summarize(["2026-12-15", "2026-12-01"].map((k) => dayScore(data, k))).streak, 0);
});
