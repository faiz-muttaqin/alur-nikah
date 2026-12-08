# Audit aset dan referensi infografis

## Status aset yang dikirim dalam repository

| Aset | Bentuk | Asal dan lisensi | Hasil audit |
|---|---|---|---|
| `assets/icon.svg` | Ikon identitas aplikasi | Digambar baru untuk proyek; MIT | ✅ Dibundel, tidak ada logo pemerintah |
| `index.html` simbol `i-*` | 20 ikon UI vektor | Path SVG orisinal, digambar untuk proyek | ✅ Dibundel, skalabel, tidak mengunduh aset eksternal |
| Ilustrasi hero kantor-dokumen | Inline SVG | Orisinal, bukan salinan poster | ✅ Dibundel, rendah bandwidth |
| Diagram alur/berkas | HTML + CSS | Orisinal | ✅ Responsive, dapat dibaca tanpa gambar raster |
| Poster pemerintah | Tautan saja | Hak pakai tidak diasumsikan | ✅ Tidak hotlink atau menyalin sebagai aset lokal |

## Referensi visual yang ditemukan di internet

1. **PPID Kemenag Kab. Blitar**, `Syarat Administrasi Daftar Nikah — Aturan Terbaru 2025` — <https://ppid.kemenagkabblitar.id/infografis.php>. Menginspirasi kerangka ringkas dan penggunaan simbol dokumen; poster tidak diunduh ke repo.
2. **IndonesiaBaik**, `Mau Nikah Tahun 2025 Ini? Catat Prosedur Terbarunya` — <https://indonesiabaik.id/infografis/mau-nikah-tahun-2025-ini-catat-prosedur-terbarunya>. Menginspirasi pembagian persyaratan dan urutan.
3. **IndonesiaBaik**, `Mau Nikah? Lengkapi Dulu Syaratnya` — <https://indonesiabaik.id/infografis/mau-nikah-lengkapi-dulu-syaratnya>.
4. **Kemenag Bimas Islam**, standar pelayanan termasuk gambar flowchart resmi — <https://bimasislam.kemenag.go.id/storage/artikel/2026/10/1793441797-7d2e52fece6d.pdf>. Dipakai sebagai acuan substansi, diagram UI dibuat ulang dari nol dan disederhanakan.

**Branding:** jangan mengambil logo Kemenag, Dukcapil, SIMKAH, atau lambang negara dari situs lain tanpa memeriksa pedoman/lisensi. Saat menghubungkan ke portal pemerintah, gunakan teks nama resmi dan hyperlink. Jika logo resmi dipakai pada rilis berikutnya, tambahkan sumber berkas, copyright/license, atribusi, dan bukti hak pakai. Hindari desain seolah aplikasi ini dikelola pemerintah.

## Riset lanjutan aset

- SVG ilustrasi faskes, KUA, desa, kantor kecamatan, dan smartphone (orisinal atau aset berlisensi eksplisit).
- Template vektor contoh N1/N2/N4/N5/N10 yang menggambarkan **bentuk kosong**, dengan watermark `CONTOH / BUKAN FORMULIR SAH`; jangan menyalin cap atau tanda tangan pejabat.
- Periksa ikon aksesibilitas (kontras dan teks alternatif); semua informasi penting tersedia pula dalam teks.
