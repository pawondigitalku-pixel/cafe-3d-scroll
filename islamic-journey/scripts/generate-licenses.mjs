// Membuat kode lisensi manual (mis. untuk dikirim sebagai file produk digital di Lynk.id).
// Pemakaian: node --env-file=.env.local scripts/generate-licenses.mjs 50 > kode.txt
// Hanya hash kode yang disimpan di database. Simpan output dengan aman: kode tidak bisa dipulihkan.
import { createHash, randomInt } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

const n = Math.min(Number(process.argv[2] ?? 10), 1000);
const A = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const block = () => Array.from({ length: 4 }, () => A[randomInt(A.length)]).join("");
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Isi NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY di .env.local");
  process.exit(1);
}
const db = createClient(url, key, { auth: { persistSession: false } });
const codes = Array.from({ length: n }, () => `IJ-${block()}-${block()}-${block()}`);
const rows = codes.map((c) => ({
  code_hash: createHash("sha256").update(`islamic-journey:${c}`).digest("hex"),
  source: "manual",
}));
const { error } = await db.from("licenses").insert(rows);
if (error) {
  console.error(error.message);
  process.exit(1);
}
console.log(codes.join("\n"));
