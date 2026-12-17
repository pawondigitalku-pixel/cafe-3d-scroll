"use client";

import { deviceTimeZone, offsetMinutes, zoneLabel } from "@/lib/zoned";

/**
 * Menjelaskan zona jam yang ditampilkan bila berbeda dari jam perangkat,
 * mis. memilih Makassar (WITA) dari ponsel ber-WIB, atau Makkah dari Indonesia.
 */
export function ZoneNote({ tz, now, className }: { tz: string; now: Date; className?: string }) {
  if (offsetMinutes(tz, now) === offsetMinutes(deviceTimeZone(), now)) return null;
  return <span className={className}>Waktu setempat ({zoneLabel(tz, now)})</span>;
}
