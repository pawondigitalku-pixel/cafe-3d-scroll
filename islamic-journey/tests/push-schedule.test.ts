import { test } from "node:test";
import assert from "node:assert/strict";
import { dueReminder, isValidTimeZone, type ReminderPrefs } from "../src/lib/push-schedule.ts";
import { scheduleFor } from "../src/lib/prayer.ts";

const jakarta: ReminderPrefs = { lat: -6.2088, lng: 106.8456, method: "kemenag", madhab: "shafi", adjust: {}, tz: "Asia/Jakarta", beforeMin: 0, label: "Jakarta" };

// Waktu Magrib Jakarta 16 Des 2026 dihitung sekali sebagai acuan.
const maghrib = scheduleFor(new Date(2026, 11, 16, 12), jakarta).maghrib;
const plus = (d: Date, min: number) => new Date(d.getTime() + min * 60_000);

test("acuan Magrib Jakarta masuk akal (17:30–18:30 WIB)", () => {
  const wib = (maghrib.getUTCHours() + 7) % 24 + maghrib.getUTCMinutes() / 60;
  assert.ok(wib > 17.5 && wib < 18.5, `Magrib ${wib}`);
});

test("terkirim tepat setelah masuk waktu, tidak sebelum", () => {
  assert.equal(dueReminder(jakarta, plus(maghrib, -1), null), null);
  const r = dueReminder(jakarta, plus(maghrib, 2), null);
  assert.equal(r?.key, "maghrib");
  assert.equal(r?.title, "Waktu Magrib");
  assert.match(r!.body, /^Magrib pukul \d{2}:\d{2} · Jakarta$/);
});

test("tidak dikirim ulang setelah tercatat terkirim", () => {
  const r = dueReminder(jakarta, plus(maghrib, 2), null)!;
  assert.equal(dueReminder(jakarta, plus(maghrib, 7), r.fireAt), null);
});

test("dilewati bila sudah lewat dari masa tenggang", () => {
  assert.equal(dueReminder(jakarta, plus(maghrib, 11), null), null);
});

test("pengingat sebelum waktu salat", () => {
  const p = { ...jakarta, beforeMin: 10 };
  const r = dueReminder(p, plus(maghrib, -8), null);
  assert.equal(r?.key, "maghrib");
  assert.equal(r?.title, "10 menit lagi Magrib");
});

test("Isya setelah tengah malam UTC tetap terdeteksi (Jakarta = UTC+7)", () => {
  const isha = scheduleFor(new Date(2026, 11, 16, 12), jakarta).isha;
  assert.equal(dueReminder(jakarta, plus(isha, 1), null)?.key, "isha");
});

test("validasi zona waktu", () => {
  assert.equal(isValidTimeZone("Asia/Makassar"), true);
  assert.equal(isValidTimeZone("Bukan/Zona"), false);
});
