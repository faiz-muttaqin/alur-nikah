# Alur Nikah — Visual Journey Design System (Desember 2026)

## Tujuan
Ubah pengalaman dari grid kartu homogen menjadi **alur berurutan yang mudah dipindai**. Empat fase menjelaskan gambaran besar, sedangkan timeline bernomor menjelaskan semua tahapan dan percabangan.

## Teknologi
- HTML semantik: list tahapan `<ol>/<li>` dengan tombol rincian.
- CSS Grid/Flex untuk responsif, no build, GitHub Pages `main:/docs`.
- Inline SVG original untuk ilustrasi 4 fase dan sprite ikon; tidak mengambil karya pihak ketiga.
- CSS transition hover, focus dan active; route stroke animasi ringan, dimatikan oleh `prefers-reduced-motion`.
- localStorage, checkbox, dan kondisi bercabang tetap seperti versi sebelumnya.

## Warna fungsi
- Rencanakan: blue `#3A7CA5` / `#EAF2FF`
- Persiapan: teal `#0B6E69` / `#E8F4F2`
- Instansi asal: coral `#B4483D` / `#FFF1ED`
- KUA tujuan: violet `#6753B0` / `#F1EEFA`
- Akad: rose `#AA4776` / `#FFEDF5`
- Pascapernikahan: green `#287D58` / `#EAF8EF`
- Teks: `#183B4E`; latar: `#FFFCF8`.

## Prinsip responsivitas
- Hero SVG dengan `viewBox`, `width:100%`, `height:auto`; catatan tidak diposisikan absolut.
- Timeline satu kolom dan connector vertikal pada semua breakpoint; tap target area seluruh kartu.
- Fokus terlihat; warna tidak menjadi satu-satunya indikator fase karena ada angka, teks, dan ikon.
- Perubahan checklist tidak mengubah ID dokumen/progres lokal.

## Catatan deployment
Source edit di root selalu harus dicerminkan ke `/docs` (index.html, style.css, src/app.js, sw.js). GitHub Pages melayani `/docs` dan PWA cache mendapat versi baru.

## Inspirasi konseptual, bukan aset yang diambil
- USWDS process list: https://designsystem.digital.gov/components/process-list/
- GOV.UK step-by-step navigation: https://design-system.service.gov.uk/patterns/step-by-step-navigation/
- MDN inline SVG: https://developer.mozilla.org/en-US/docs/Web/SVG/Guides/SVG_in_HTML
- W3C reduced motion: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions

## QA
Periksa 320, 360, 390, 430, 768, 1024, 1440 px; zoom 200%; tidak ada horizontal overflow; SVG tidak terpotong; semua kartu, tab, checklist, modal, ekspor dan impor berfungsi. Tes keyboard focus dan sistem reduced motion.

## Rincian tahap collapsible (v3)
- Setiap langkah memakai elemen native `<details><summary>` sehingga dapat dibuka dengan tap, Enter, dan Space.
- Ringkasan menonjolkan **URUS DI** beserta instansi; panel yang dibuka memisahkan **Bawa/siapkan**, **Checklist tahap ini**, dan **Hasil yang perlu diperoleh**.
- Checklist di dalam panel menggunakan ID dokumen yang sama dengan tracker global dan modal, disimpan di `localStorage` dengan key v1 supaya progres lama tidak hilang; tidak mengirim data identitas ke server.
- Status panel terbuka hanya memori sesi, tidak perlu disinkronkan antartab atau disimpan permanen.
- Perubahan checkbox me-render ulang dua mode tetapi status panel terbuka dipertahankan melalui `expandedSteps`.
- Source root dan `/docs` selalu disinkronkan; service worker mendapat versi cache baru.
