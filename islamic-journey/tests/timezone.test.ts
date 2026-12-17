import { test } from "node:test";
import assert from "node:assert/strict";
import { currentPrayer, formatTime, locationDate, nextPrayer, prayerDateForMark, scheduleFor, scheduleOn, type PrayerOptions } from "../src/lib/prayer.ts";
import { appToday, cityLocation, gpsLocation, locationTimeZone, prayerOptions } from "../src/lib/location.ts";
import { dueReminder, nextLocalReminder } from "../src/lib/push-schedule.ts";
import { fardhState, setFardh } from "../src/lib/tracker.ts";
import { addDays, lastLocalDates, localDate, zoneLabel } from "../src/lib/zoned.ts";
import { CITIES } from "../src/lib/cities.ts";
import type { DayRecord } from "../src/lib/store.ts";

/** Menjalankan `fn` seolah-olah perangkat berada di zona `tz` (Node membaca ulang process.env.TZ). */
function onDevice<T>(tz: string, fn: () => T): T {
  const prev = process.env.TZ;
  process.env.TZ = tz;
  try {
    return fn();
  } finally {
    if (prev === undefined) delete process.env.TZ;
    else process.env.TZ = prev;
  }
}

const DEVICES = ["Asia/Jakarta", "Asia/Jayapura", "Europe/London", "America/Los_Angeles", "Pacific/Kiritimati", "UTC"];
const settings = (label: string) => ({ location: cityLocation(label)!, method: "kemenag" as const, madhab: "shafi" as const, adjust: { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 } });
const opts = (label: string, method: PrayerOptions["method"] = "kemenag") => ({ ...prayerOptions(settings(label))!, method });
const times = (o: PrayerOptions, date: string) => {
  const s = scheduleOn(date, o);
  return Object.fromEntries(Object.entries(s).map(([k, v]) => [k, formatTime(v, o.tz)]));
};

test("setiap kota punya zona IANA yang valid dan sesuai WIB/WITA/WIT", () => {
  const at = new Date("2026-12-17T05:00:00Z");
  for (const c of CITIES) assert.doesNotThrow(() => localDate(c.tz, at), c.label);
  const zone = (l: string) => zoneLabel(cityLocation(l)!.tz!, at);
  assert.equal(cityLocation("Jakarta")!.tz, "Asia/Jakarta");
  assert.equal(cityLocation("Surabaya")!.tz, "Asia/Jakarta");
  assert.equal(cityLocation("Makassar")!.tz, "Asia/Makassar");
  assert.equal(cityLocation("Jayapura")!.tz, "Asia/Jayapura");
  assert.equal(cityLocation("Makkah")!.tz, "Asia/Riyadh");
  assert.deepEqual(["Jakarta", "Pontianak", "Denpasar", "Banjarmasin", "Manado", "Ambon", "Jayapura"].map(zone), ["WIB", "WIB", "WITA", "WITA", "WITA", "WIT", "WIT"]);
  assert.equal(zone("Makkah"), "UTC+3");
});

test("jadwal tidak bergantung pada zona perangkat (perangkat di luar negeri, lokasi Indonesia)", () => {
  const expected = { imsak: "04:01", fajr: "04:11", sunrise: "05:32", dhuhr: "11:51", asr: "15:18", maghrib: "18:05", isha: "19:21" };
  for (const device of DEVICES) {
    onDevice(device, () => {
      assert.deepEqual(times(opts("Jakarta"), "2026-12-17"), expected, device);
      // 17 Des 23:30 WIB: di Los Angeles masih 17 Des pagi, di Kiritimati sudah 18 Des.
      const now = new Date("2026-12-17T16:30:00Z");
      assert.equal(locationDate(now, opts("Jakarta")), "2026-12-17", device);
      const next = nextPrayer(now, opts("Jakarta"));
      assert.equal(next.key, "fajr");
      assert.equal(next.date, "2026-12-18");
      assert.equal(formatTime(next.at, "Asia/Jakarta"), "04:11");
    });
  }
});

test("perangkat di Jakarta, lokasi Makkah: jam ditampilkan dalam waktu Makkah", () => {
  onDevice("Asia/Jakarta", () => {
    const o = opts("Makkah", "ummalqura");
    assert.deepEqual(times(o, "2026-12-17"), { imsak: "05:20", fajr: "05:30", sunrise: "06:52", dhuhr: "12:17", asr: "15:21", maghrib: "17:42", isha: "19:12" });
    // Regresi B1: dulu Isya Makkah tampil 23:12 (jam perangkat).
    assert.notEqual(formatTime(scheduleOn("2026-12-17", o).isha, "Asia/Jakarta"), "19:12");
    // 18 Des 00:30 WIB = 17 Des 20:30 waktu Makkah: jadwal yang berlaku masih tanggal 17 di Makkah.
    const now = new Date("2026-12-17T17:30:00Z");
    assert.equal(locationDate(now, o), "2026-12-17");
    assert.equal(scheduleFor(now, o).fajr.getTime(), scheduleOn("2026-12-17", o).fajr.getTime());
    const next = nextPrayer(now, o);
    assert.deepEqual([next.key, next.date, formatTime(next.at, o.tz)], ["fajr", "2026-12-18", times(o, "2026-12-18").fajr]);
    assert.equal(times(o, "2026-12-18").fajr, "05:31");
  });
});

test("perangkat WIB, lokasi Makassar (WITA)", () => {
  onDevice("Asia/Jakarta", () => {
    const o = opts("Makassar");
    assert.deepEqual(times(o, "2026-12-17"), { imsak: "04:12", fajr: "04:22", sunrise: "05:44", dhuhr: "12:00", asr: "15:27", maghrib: "18:13", isha: "19:29" });
    // 17 Des 23:30 WIB = 18 Des 00:30 WITA: tanggal lokasi sudah 18, perangkat masih 17.
    const now = new Date("2026-12-17T16:30:00Z");
    assert.equal(localDate("Asia/Jakarta", now), "2026-12-17");
    assert.equal(locationDate(now, o), "2026-12-18");
    assert.equal(appToday(settings("Makassar"), now), "2026-12-18");
  });
});

test("perangkat WIB, lokasi Jayapura (WIT)", () => {
  onDevice("Asia/Jakarta", () => {
    const o = opts("Jayapura");
    assert.deepEqual(times(o, "2026-12-17"), { imsak: "03:53", fajr: "04:03", sunrise: "05:23", dhuhr: "11:35", asr: "15:02", maghrib: "17:43", isha: "18:59" });
    // 17 Des 22:30 WIB = 18 Des 00:30 WIT.
    const now = new Date("2026-12-17T15:30:00Z");
    assert.equal(locationDate(now, o), "2026-12-18");
    const next = nextPrayer(now, o);
    assert.deepEqual([next.key, next.date, formatTime(next.at, o.tz)], ["fajr", "2026-12-18", times(o, "2026-12-18").fajr]);
  });
});

test("pergantian tanggal tepat pukul 00:00 di lokasi", () => {
  for (const device of ["Asia/Jakarta", "America/Los_Angeles"]) {
    onDevice(device, () => {
      const o = opts("Jakarta");
      const before = new Date("2026-12-17T16:59:59Z"); // 23:59:59 WIB
      const after = new Date("2026-12-17T17:00:00Z"); // 00:00:00 WIB
      assert.equal(locationDate(before, o), "2026-12-17");
      assert.equal(locationDate(after, o), "2026-12-18");
      assert.equal(scheduleFor(before, o).fajr.getTime(), scheduleOn("2026-12-17", o).fajr.getTime());
      assert.equal(scheduleFor(after, o).fajr.getTime(), scheduleOn("2026-12-18", o).fajr.getTime());
      // Salat berikutnya sama di kedua sisi tengah malam: Subuh 18 Des.
      assert.equal(nextPrayer(before, o).at.getTime(), nextPrayer(after, o).at.getTime());
      assert.equal(nextPrayer(before, o).date, "2026-12-18");
    });
  }
});

test("aritmetika tanggal lintas bulan, tahun, dan DST perangkat", () => {
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(addDays("2027-03-01", -1), "2027-02-28");
  assert.equal(addDays("2028-03-01", -1), "2028-02-29");
  onDevice("America/Los_Angeles", () => {
    // DST AS mulai 14 Mar 2027; tanggal kalender tidak boleh bergeser.
    assert.deepEqual(lastLocalDates("2027-03-15", 3), ["2027-03-13", "2027-03-14", "2027-03-15"]);
  });
});

test("perubahan zona lokasi dan perubahan lokasi pengguna", () => {
  const now = new Date("2026-12-17T16:30:00Z"); // 23:30 WIB, 00:30 WITA
  assert.equal(appToday(settings("Jakarta"), now), "2026-12-17");
  assert.equal(appToday(settings("Makassar"), now), "2026-12-18");
  assert.equal(appToday(settings("Makkah"), now), "2026-12-17");
  // Ganti lokasi Jakarta → Makassar: jam Subuh yang ditampilkan ikut zona lokasi baru.
  assert.notEqual(times(opts("Jakarta"), "2026-12-18").fajr, times(opts("Makassar"), "2026-12-18").fajr);
  // Data lama tanpa `tz` diselesaikan dari daftar kota tanpa mengubah data.
  const legacy = { lat: -5.1477, lng: 119.4327, label: "Makassar" };
  assert.equal(locationTimeZone(legacy, () => "Asia/Jakarta"), "Asia/Makassar");
  assert.equal("tz" in legacy, false);
  // Lokasi GPS lama tanpa `tz`: pakai zona perangkat (lokasi itu direkam di tempat).
  assert.equal(locationTimeZone({ lat: 1, lng: 2, label: "Lokasi saya" }, () => "Asia/Jayapura"), "Asia/Jayapura");
  // Lokasi GPS baru menyimpan zonanya; perangkat yang pindah zona kemudian tidak mengubah jadwal lokasi itu.
  const gps = gpsLocation(-2.5337, 140.7181, "Asia/Jayapura");
  assert.equal(onDevice("Asia/Jakarta", () => locationTimeZone(gps, () => "Asia/Jakarta")), "Asia/Jayapura");
  // Zona tidak valid diabaikan.
  assert.equal(locationTimeZone({ lat: 0, lng: 0, label: "x", tz: "Bukan/Zona" }, () => "UTC"), "UTC");
});

test("Isya setelah tengah malam dicatat pada tanggal jadwalnya (B3)", () => {
  onDevice("Asia/Jakarta", () => {
    const o = opts("Jakarta");
    const at0030 = new Date("2026-12-17T17:30:00Z"); // 18 Des 00:30 WIB, sebelum Subuh 04:11
    const at0500 = new Date("2026-12-17T22:00:00Z"); // 18 Des 05:00 WIB, setelah Subuh
    assert.deepEqual(currentPrayer(at0030, o), { key: "isha", date: "2026-12-17" });
    assert.equal(prayerDateForMark("isha", "2026-12-18", at0030, o), "2026-12-17");
    assert.equal(prayerDateForMark("isha", "2026-12-18", at0500, o), "2026-12-18");
    assert.equal(prayerDateForMark("maghrib", "2026-12-18", at0030, o), "2026-12-18");
    // Membuka tanggal lain (mis. kemarin) tidak dialihkan.
    assert.equal(prayerDateForMark("isha", "2026-12-17", at0030, o), "2026-12-17");
    // Tanpa lokasi, tidak ada pengalihan.
    assert.equal(prayerDateForMark("isha", "2026-12-18", at0030, null), "2026-12-18");

    const tracker: Record<string, DayRecord> = {
      "2026-12-17": { fardh: { fajr: true, dhuhr: true, asr: true, maghrib: true }, sunnah: {}, tilawah: 0, dzikir: false, sedekah: false, puasa: false },
    };
    const before18 = structuredClone(tracker["2026-12-18"]);
    const written = setFardh(tracker, "isha", "2026-12-18", at0030, o, true, "Asia/Jakarta");
    assert.equal(written, "2026-12-17");
    assert.equal(tracker["2026-12-17"].fardh.isha, true);
    assert.deepEqual(tracker["2026-12-18"], before18, "tanggal 18 tidak tersentuh");
    const mark = tracker["2026-12-17"].fardhLog!.isha!;
    assert.equal(mark.prayerTime, scheduleOn("2026-12-17", o).isha.toISOString());
    assert.equal(mark.completedAt, at0030.toISOString());
    assert.equal(mark.tz, "Asia/Jakarta");
    // Petak Isya pada "hari ini" sebelum Subuh menampilkan Isya kemarin.
    assert.deepEqual(fardhState(tracker, "isha", "2026-12-18", at0030, o), { date: "2026-12-17", done: true });
    assert.deepEqual(fardhState(tracker, "isha", "2026-12-18", at0500, o), { date: "2026-12-18", done: false });
    // Membatalkan menghapus rinciannya tanpa menyentuh salat lain.
    setFardh(tracker, "isha", "2026-12-18", at0030, o, false, "Asia/Jakarta");
    assert.equal(tracker["2026-12-17"].fardh.isha, false);
    assert.equal(tracker["2026-12-17"].fardhLog, undefined);
    assert.equal(tracker["2026-12-17"].fardh.maghrib, true);
  });
});

test("Isya setelah tengah malam di lokasi berbeda zona (perangkat WIB, lokasi Jayapura)", () => {
  onDevice("Asia/Jakarta", () => {
    const o = opts("Jayapura");
    // 17 Des 23:00 WIB = 18 Des 01:00 WIT: di Jayapura Isya yang berjalan milik 17 Des.
    const now = new Date("2026-12-17T16:00:00Z");
    const today = locationDate(now, o);
    assert.equal(today, "2026-12-18");
    assert.equal(prayerDateForMark("isha", today, now, o), "2026-12-17");
    const tracker: Record<string, DayRecord> = {};
    setFardh(tracker, "isha", today, now, o, true, "Asia/Jakarta");
    assert.deepEqual(Object.keys(tracker), ["2026-12-17"]);
    assert.equal(tracker["2026-12-17"].fardhLog!.isha!.tz, "Asia/Jayapura");
  });
});

test("catatan lama tanpa rincian tidak diubah oleh perhitungan tampilan", () => {
  const tracker: Record<string, DayRecord> = {
    "2026-12-10": { fardh: { fajr: true, isha: true }, sunnah: {}, tilawah: 3, dzikir: false, sedekah: false, puasa: false },
  };
  const snapshot = structuredClone(tracker);
  fardhState(tracker, "isha", "2026-12-10", new Date("2026-12-17T17:30:00Z"), opts("Jakarta"));
  assert.deepEqual(tracker, snapshot);
});

test("notifikasi push pada pergantian hari memakai zona lokasi", () => {
  for (const device of ["UTC", "America/Los_Angeles"]) {
    onDevice(device, () => {
      const base = { method: "kemenag" as const, madhab: "shafi" as const, adjust: {}, beforeMin: 0 };
      // Subuh 18 Des 04:11 WIB (= 17 Des 21:11 UTC; di server UTC masih tanggal 17).
      const jkt = { ...base, lat: -6.2088, lng: 106.8456, tz: "Asia/Jakarta", label: "Jakarta" };
      const fajr18 = scheduleOn("2026-12-18", opts("Jakarta")).fajr;
      const due = dueReminder(jkt, new Date(fajr18.getTime() + 60_000), null);
      assert.ok(due, device);
      assert.equal(due!.key, "fajr");
      assert.equal(due!.prayerAt.getTime(), fajr18.getTime());
      assert.equal(due!.body, "Subuh pukul 04:11 · Jakarta");
      // Isya 17 Des di Jayapura (18:59 WIT) dikirim dengan jam WIT, bukan jam server/perangkat.
      const jyp = { ...base, lat: -2.5337, lng: 140.7181, tz: "Asia/Jayapura", label: "Jayapura" };
      const isha17 = scheduleOn("2026-12-17", opts("Jayapura")).isha;
      assert.equal(dueReminder(jyp, isha17, null)!.body, "Isya pukul 18:59 · Jayapura");
      // Tidak terkirim dua kali.
      assert.equal(dueReminder(jyp, new Date(isha17.getTime() + 120_000), isha17), null);
    });
  }
});

test("notifikasi lokal: lintas tengah malam dan tidak berulang untuk salat yang sama (B7)", () => {
  onDevice("Asia/Jakarta", () => {
    const o = opts("Jakarta");
    const isha17 = scheduleOn("2026-12-17", o).isha;
    // Dibuka 2 menit sebelum Isya dengan pengingat 5 menit: dikirim segera, sekali.
    const now = new Date(isha17.getTime() - 2 * 60_000);
    const first = nextLocalReminder(o, now, 5, null);
    assert.equal(first.key, "isha");
    assert.equal(first.fireAt.getTime(), now.getTime());
    // Setelah dikirim, pengingat berikutnya adalah Subuh tanggal 18, bukan Isya lagi.
    const second = nextLocalReminder(o, new Date(now.getTime() + 61_000), 5, first.prayerAt.getTime());
    assert.equal(second.key, "fajr");
    assert.equal(second.date, "2026-12-18");
    assert.equal(formatTime(second.prayerAt, o.tz), "04:11");
    assert.equal(second.fireAt.getTime(), second.prayerAt.getTime() - 5 * 60_000);
  });
});

test("simulasi zona perangkat benar-benar berlaku (penjaga agar tes di atas tidak kosong)", () => {
  const at = new Date("2026-12-17T12:00:00Z");
  assert.equal(onDevice("Asia/Jakarta", () => at.getHours()), 19);
  assert.equal(onDevice("America/Los_Angeles", () => at.getHours()), 4);
  assert.equal(onDevice("Pacific/Kiritimati", () => at.getDate()), 18);
});
