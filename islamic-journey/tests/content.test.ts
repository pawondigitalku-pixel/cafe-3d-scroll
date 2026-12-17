import { test } from "node:test";
import assert from "node:assert/strict";
import { DOA } from "../src/content/doa.ts";
import { DZIKIR } from "../src/content/dzikir.ts";
import { PENDING_MESSAGE, contentSummary, displayOf, publicKategori, publishBlockers } from "../src/content/policy.ts";
import type { Bacaan } from "../src/content/types.ts";

const records = (): Bacaan[] => [...new Set([...DOA, ...DZIKIR].flatMap((k) => k.items))];

test("24 bacaan hasil ketikan AI disembunyikan; ayat dari sumber tetap tampil tanpa klaim riwayat", () => {
  const s = contentSummary([DOA, DZIKIR]);
  assert.equal(s.hidden, 24);
  assert.equal(s.quranOnly, 10);
  assert.equal(s.full, 0);
  assert.equal(s.unverified + s.revisionRequired, s.total);
  const hadith = records().filter((b) => b.kind === "hadith");
  assert.equal(hadith.length, 24);
  assert.ok(hadith.every((b) => displayOf(b) === "hidden"));
});

test("setiap bacaan punya rujukan, jejak audit, dan pekerjaan verifikasi yang terbuka", () => {
  for (const b of records()) {
    assert.ok(b.referenceText.trim(), b.id);
    assert.ok(["unverified", "revision_required"].includes(b.verification.status), b.id);
    assert.ok(b.verification.issues.length > 0, b.id);
    assert.deepEqual(b.verification.history.map((h) => h.action), ["created", "audited"], b.id);
    if (b.kind === "hadith") {
      assert.ok(b.arabic && b.sourceCollection && b.hadithNumber, b.id);
      assert.equal(b.sourceEdition, undefined, `${b.id}: edisi belum ditetapkan peninjau`);
      assert.equal(b.hadithGrading, undefined, `${b.id}: derajat tidak boleh diisi tanpa peninjau`);
    }
    if (b.kind === "quran") assert.ok(b.quran && !b.arabic, `${b.id}: teks ayat tidak boleh disimpan di konten`);
  }
});

test("rujukan ganda dan duplikat ditandai revision_required", () => {
  const byId = (id: string) => records().filter((b) => b.id === id);
  for (const b of byId("la-yadhurru")) assert.equal(b.verification.status, "revision_required");
  assert.equal(byId("sebelum-makan")[0].verification.status, "revision_required");
  assert.equal(byId("sebelum-tidur")[0].verification.status, "unverified");
});

test("kategori yang tampil tidak memuat bacaan tersembunyi dan menghitung yang disembunyikan", () => {
  for (const k of [...DOA, ...DZIKIR]) {
    const v = publicKategori(k);
    assert.equal(v.items.length + v.hidden, k.items.length);
    assert.equal(v.total, k.items.length);
    // Data untuk browser tidak memuat teks/klaim yang belum terverifikasi.
    for (const b of v.items) {
      assert.equal(b.display, "quran-only");
      assert.deepEqual(Object.keys(b).sort(), ["display", "id", "quran", "title"]);
    }
  }
  const salat = publicKategori(DZIKIR.find((k) => k.id === "setelah-salat")!);
  assert.deepEqual(salat.items.map((b) => b.id), ["ayat-kursi"]);
  assert.equal(salat.hidden, 6);
});

test("mengubah status menjadi verified saja tidak cukup untuk terbit", () => {
  const b = structuredClone(records().find((x) => x.id === "sebelum-tidur")!);
  b.verification.status = "verified";
  b.verification.issues = [];
  assert.equal(displayOf(b), "hidden");
  assert.ok(publishBlockers(b).some((r) => r.includes("peninjau")));
  // Verifikasi oleh "audit-sistem" (otomatis) juga ditolak.
  b.verification.reviewer = "audit-sistem";
  b.verification.reviewedAt = "2026-12-18";
  b.verification.history.push({ date: "2026-12-18", by: "audit-sistem", action: "verified", note: "otomatis" });
  assert.equal(displayOf(b), "hidden");
});

test("bacaan hadis tampil penuh hanya setelah semua metadata dan izin lengkap", () => {
  const b = structuredClone(records().find((x) => x.id === "sebelum-tidur")!);
  Object.assign(b, { sourceEdition: "Edisi uji", hadithGrading: "uji", gradingScholar: "uji" });
  b.license = { status: "licensed", holder: "uji" };
  b.verification = { status: "verified", reviewer: "Peninjau Uji", reviewedAt: "2026-12-18", issues: [], history: [...b.verification.history, { date: "2026-12-18", by: "Peninjau Uji", action: "verified", note: "uji" }] };
  assert.deepEqual(publishBlockers(b), []);
  assert.equal(displayOf(b), "full");
  b.license = { status: "unknown" };
  assert.equal(displayOf(b), "hidden");
});

test("pesan empty state sesuai kebijakan", () => {
  assert.equal(PENDING_MESSAGE, "Konten sedang melalui proses pemeriksaan sumber dan referensi. Kami akan menampilkannya setelah proses verifikasi selesai.");
});
