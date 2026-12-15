import { test } from "node:test";
import assert from "node:assert/strict";
import { parseLynkPayload } from "../src/lib/server/lynk.ts";

test("payload bersarang yang lunas", () => {
  const ev = parseLynkPayload({ event: "order.paid", data: { order_id: "INV-1", status: "PAID", customer: { email: " Pembeli@Contoh.ID " } } });
  assert.deepEqual(ev, { orderRef: "INV-1", email: "pembeli@contoh.id", paid: true, productRef: undefined });
});

test("payload datar, belum lunas", () => {
  const ev = parseLynkPayload({ order_id: 42, email: "a@b.co", status: "pending" });
  assert.equal(ev?.orderRef, "42");
  assert.equal(ev?.paid, false);
});

test("menolak payload tanpa email valid atau tanpa order", () => {
  assert.equal(parseLynkPayload({ order_id: "1", email: "bukan-email", status: "paid" }), null);
  assert.equal(parseLynkPayload({ email: "a@b.co", status: "paid" }), null);
  assert.equal(parseLynkPayload(null), null);
});

test("status tidak dikenal dianggap belum lunas", () => {
  assert.equal(parseLynkPayload({ order_id: "1", email: "a@b.co", status: "refunded" })?.paid, false);
  assert.equal(parseLynkPayload({ order_id: "1", email: "a@b.co" })?.paid, false);
});
