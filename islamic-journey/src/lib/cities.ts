/**
 * Koordinat pusat kota untuk dipilih bila izin lokasi tidak diberikan.
 * `tz` adalah zona IANA resmi kota itu (WIB = Asia/Jakarta & Asia/Pontianak,
 * WITA = Asia/Makassar, WIT = Asia/Jayapura) dan menentukan tanggal serta jam jadwal.
 */
export interface City {
  label: string;
  lat: number;
  lng: number;
  tz: string;
}

export const CITIES: City[] = [
  { label: "Jakarta", lat: -6.2088, lng: 106.8456, tz: "Asia/Jakarta" },
  { label: "Bandung", lat: -6.9175, lng: 107.6191, tz: "Asia/Jakarta" },
  { label: "Semarang", lat: -6.9667, lng: 110.4167, tz: "Asia/Jakarta" },
  { label: "Yogyakarta", lat: -7.7956, lng: 110.3695, tz: "Asia/Jakarta" },
  { label: "Surabaya", lat: -7.2575, lng: 112.7521, tz: "Asia/Jakarta" },
  { label: "Malang", lat: -7.9666, lng: 112.6326, tz: "Asia/Jakarta" },
  { label: "Denpasar", lat: -8.6705, lng: 115.2126, tz: "Asia/Makassar" },
  { label: "Mataram", lat: -8.5833, lng: 116.1167, tz: "Asia/Makassar" },
  { label: "Banda Aceh", lat: 5.5483, lng: 95.3238, tz: "Asia/Jakarta" },
  { label: "Medan", lat: 3.5952, lng: 98.6722, tz: "Asia/Jakarta" },
  { label: "Padang", lat: -0.9471, lng: 100.4172, tz: "Asia/Jakarta" },
  { label: "Pekanbaru", lat: 0.5071, lng: 101.4478, tz: "Asia/Jakarta" },
  { label: "Palembang", lat: -2.9761, lng: 104.7754, tz: "Asia/Jakarta" },
  { label: "Bandar Lampung", lat: -5.3971, lng: 105.2668, tz: "Asia/Jakarta" },
  { label: "Pontianak", lat: -0.0263, lng: 109.3425, tz: "Asia/Pontianak" },
  { label: "Banjarmasin", lat: -3.3194, lng: 114.5908, tz: "Asia/Makassar" },
  { label: "Balikpapan", lat: -1.2379, lng: 116.8529, tz: "Asia/Makassar" },
  { label: "Samarinda", lat: -0.5022, lng: 117.1536, tz: "Asia/Makassar" },
  { label: "Makassar", lat: -5.1477, lng: 119.4327, tz: "Asia/Makassar" },
  { label: "Manado", lat: 1.4748, lng: 124.8421, tz: "Asia/Makassar" },
  { label: "Ambon", lat: -3.6954, lng: 128.1814, tz: "Asia/Jayapura" },
  { label: "Jayapura", lat: -2.5337, lng: 140.7181, tz: "Asia/Jayapura" },
  { label: "Kuala Lumpur", lat: 3.139, lng: 101.6869, tz: "Asia/Kuala_Lumpur" },
  { label: "Singapura", lat: 1.3521, lng: 103.8198, tz: "Asia/Singapore" },
  { label: "Makkah", lat: 21.4225, lng: 39.8262, tz: "Asia/Riyadh" },
  { label: "Madinah", lat: 24.4672, lng: 39.6111, tz: "Asia/Riyadh" },
];
