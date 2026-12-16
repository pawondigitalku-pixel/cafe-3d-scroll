import { test } from "node:test";
import assert from "node:assert/strict";
import { parseSubscribeBody } from "../src/lib/server/push.ts";

const good = {
  subscription: { endpoint: "https://fcm.googleapis.com/fcm/send/abc", keys: { p256dh: "BKey", auth: "authKey" } },
  prefs: { lat: -6.2, lng: 106.8, method: "kemenag", madhab: "shafi", adjust: { fajr: 2, isha: 99 }, beforeMin: 10, tz: "Asia/Jakarta", label: "Jakarta" },
};

test("menerima langganan yang sah dan membuang koreksi di luar batas", () => {
  const r = parseSubscribeBody(good);
  assert.ok(r);
  assert.deepEqual(r.prefs.adjust, { fajr: 2 });
  assert.equal(r.prefs.beforeMin, 10);
});

test("menolak endpoint bukan https, koordinat, metode, atau zona waktu yang tidak sah", () => {
  const bad = (patch: (b: typeof good) => void) => {
    const b = structuredClone(good);
    patch(b);
    return parseSubscribeBody(b);
  };
  assert.equal(bad((b) => (b.subscription.endpoint = "http://x")), null);
  assert.equal(bad((b) => (b.prefs.lat = 120)), null);
  assert.equal(bad((b) => (b.prefs.method = "ngawur")), null);
  assert.equal(bad((b) => (b.prefs.tz = "Mars/Olympus")), null);
  assert.equal(bad((b) => (b.prefs.beforeMin = 500)), null);
  assert.equal(parseSubscribeBody(null), null);
  assert.equal(parseSubscribeBody({}), null);
});
