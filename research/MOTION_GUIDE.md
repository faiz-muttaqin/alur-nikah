# Pedoman Micro-Interaction — Alur Nikah

## Tujuan
Animasi menjelaskan perubahan status UI: **tahap dibuka**, **dokumen dicentang**, dan **rincian ditampilkan**. Tidak menggunakan dekorasi bergerak tanpa henti, efek bouncy berlebihan, atau library animasi.

## Motion tokens
- `--motion-fast: 150ms` untuk hover, border, dan checklist.
- `--motion-normal: 220ms` untuk ikon pembuka dan transisi panel.
- `--motion-ease: cubic-bezier(.22,.8,.27,1)` untuk gerakan berhenti lembut.
- Gerakan maksimal pada ikon: rotasi **6°** dan pembesaran **7,5%**, satu kali saat tahap dibuka.
- Chevron: **90°**, mengikuti status native `<details open>`.
- Panel accordion: opacity + translateY **5px** saat muncul. Fitur CSS `::details-content` dan `interpolate-size` untuk tutup-buka berbasis tinggi adalah progressive enhancement (ketergantungan dukungan browser).
- Checkbox: scale ke **1.16** lalu kembali ke 1, sekali saat dicentang.

## Aksesibilitas dan performa
1. Prefer animasi `transform` dan `opacity` karena biasanya bisa dikomposisi browser. Hindari animasi posisi/layout kecuali progressive enhancement `<details>` singkat, karena perubahan tinggi accordion memang memerlukan layout.
2. Sistem `prefers-reduced-motion: reduce` menonaktifkan semua gerakan tambahan; konten tetap dapat dibaca dan interaksi tetap bekerja.
3. Tidak ada animasi yang berulang/idle. Animasi hanya setelah hover/focus/tap/check.
4. Checklist **tidak merender ulang semua tahapan** tiap kali berubah. Dengan perubahan ini, focus, status expanded, dan transisi tidak terputus; data masih disimpan pada key `alur-nikah:progress:v1`.
5. Seluruh kontrol utama menggunakan HTML semantik dan tetap dapat dikendalikan melalui keyboard, termasuk `<summary>`.

## Rujukan yang diperiksa (13 Desember 2026)
- Google web.dev — high-performance animations: https://web.dev/articles/animations-guide
- W3C WCAG 2.2 (2.3.3) — animation from interactions: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions
- W3C technique C39 — prefers-reduced-motion: https://www.w3.org/WAI/WCAG22/Techniques/css/C39
- MDN — `<details>` and `::details-content`: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details
- MDN — `interpolate-size`: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interpolate-size

## QA
- Aksi buka → ikon bergerak sekali, panel tampil, tidak auto-scrolling.
- Tutup → chevron kembali, tidak ada elemen yang melenceng.
- Centang checklist dalam panel → status pada tracker umum sinkron; panel **tetap terbuka** dan fokus tidak hilang.
- Centang melalui modal/tracker → badge jumlah dan nomor tahapan konsisten.
- Atur reduced-motion pada OS/browser → tidak ada gerakan atau looping.
- Check viewport HP dan browser Safari/Firefox: jika native accordion tidak mendukung slide, disclosure tetap berfungsi.
- Simpan perubahan source ke root dan `/docs`, naikkan versi Service Worker.

## Perbaikan 13 Desember 2026: animasi hero dipulihkan
- CSS v4 secara tidak sengaja menimpa `route-walk` dengan `animation:none`; aturan tersebut dihapus.
- Animasi garis titik SVG berjalan perlahan selama 14 detik dalam loop yang mulus; empat kartu ilustrasi naik turun maksimal 3px dalam siklus 6,5 detik dengan delay berbeda.
- Gerakan konstan hanya diterapkan pada ilustrasi dekoratif. Interaksi accordion dan checklist tetap singkat dan fokus pada umpan balik.
- Jika OS mengaktifkan `prefers-reduced-motion:reduce`, semua animasi hero dimatikan.
- Cache PWA diperbarui untuk memastikan perubahan CSS tidak tertahan oleh Service Worker lama.
