// Algo DIP 60/200 tidak memakai indikator harga: keputusannya hanya memakai
// nomor bar, cash, qty posisi, close bar ini, dan high 240 bar terakhir
// (dihitung engine dari riwayat close di highOfLast, bukan di sini).
// File ini sengaja hanya berisi helper closeAt agar struktur repo tetap
// lengkap; tidak ada EMA / z-score / filter.
export function closeAt(closes: number[], idx: number): number {
  return closes[idx];
}
