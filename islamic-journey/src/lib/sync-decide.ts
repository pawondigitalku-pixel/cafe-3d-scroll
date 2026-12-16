export type SyncAction = "pull" | "push" | "same";

/**
 * Menentukan arah sinkronisasi dari stempel waktu `updatedAt`.
 * - Perangkat yang belum pernah sinkron mengambil data cloud bila ada, agar cadangan tidak tertimpa data kosong.
 * - Hanya satu sisi berubah sejak sinkron terakhir: sisi itu yang dipakai.
 * - Keduanya berubah: yang terakhir diubah menang.
 */
export function decideSync(localUpdatedAt: number, remoteUpdatedAt: number | null, lastSyncedAt: number | null): SyncAction {
  if (remoteUpdatedAt === null) return "push";
  if (lastSyncedAt === null) return "pull";
  const localChanged = localUpdatedAt > lastSyncedAt;
  const remoteChanged = remoteUpdatedAt > lastSyncedAt;
  if (!localChanged && !remoteChanged) return "same";
  if (remoteChanged && (!localChanged || remoteUpdatedAt > localUpdatedAt)) return "pull";
  return "push";
}
