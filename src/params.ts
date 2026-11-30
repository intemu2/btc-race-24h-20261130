// Konstanta Algo DIP 60/200 (dip-entry, tanpa re-entry).
// Beli $1.000 dalam 5 slice $200 begitu close turun 0,60% dari high 240 bar
// terakhir (atau paksa di bar 1200 bila belum pernah trigger), lalu pegang
// sampai close naik 2,00% dari harga beli rata-rata, keluar dalam 5 slice.
// Dipilih dari grid 29 kombinasi + putaran 2 (sensitivitas 20 kombinasi,
// rolling window 720 bar, stress kit race 4h): dev +$20,65, 10 trade,
// DD 1,00%, rolling 6/7 positif, stress 4h +$9,42. Dipilih atas D=0,50%/
// T=1,50% (dev +$17,77, rolling 5/7) karena menang di dev DAN robustness.
// Re-entry DITOLAK — entry ulang membeli dip dari high baru pasca-TP
// (= puncak lokal) dan merugi -$22,25 di dev.
// Semua nilai uang dalam quote units protokol (1 USDC = 1_000_000 units);
// harga close dalam skala 1e5; qty dalam 1e-8 BTC.
export const SYMBOL = 'CBBTC';
export const LOOKBACK = 240; // bar untuk high dip
export const DIP_BPS = 60; // trigger: close <= high * (1 - 60bps)
export const TP_BPS = 200; // keluar: close >= avgBuy * (1 + 200bps)
export const ENTRY_SLICES = 5; // jumlah slice entry
export const PIECE_UNITS = 200_000_000n; // $200 per slice
export const EXIT_SLICES = 5; // jumlah slice keluar
export const FALLBACK_BAR = 1200; // beli paksa bila belum trigger
export const WINDOW_BARS = 1440; // panjang window dev maupun race
export const MAX_SLIP = 100; // max_slippage_bps tiap order (sama seperti sim)
export const MIN_NOTIONAL = 100_000_000n; // buy minimum $100 (aturan kompetisi)
export const VALUE_DIV = 10_000_000n; // value(qty, price) = qty * price / VALUE_DIV
