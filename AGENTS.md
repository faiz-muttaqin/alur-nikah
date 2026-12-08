# Petunjuk untuk agen pengembang / reviewer

Tujuan repositori adalah mempermudah pemahaman prosedur pencatatan nikah Muslim melalui KUA di Indonesia. Jangan jadikan proyek ini layanan pengajuan resmi atau tempat penyimpanan data identitas.

1. **Fakta dulu, visual kemudian.** Perubahan persyaratan harus didukung sumber resmi Kemenag/Kemenkes/Dukcapil yang dapat diakses dan tanggal verifikasi. Telusuri PMA 30/2024 serta Kepdirjen Bimas Islam 888/2026. Simpan tautan dan klausul/halaman pada `research/SOURCES.md` dan `research/FACT_CHECK.md`. Jangan mengasumsikan prosedur RT/RW atau kecamatan universal.
2. **Jangan mencampur skenario.** KUA tujuan ditetapkan dari kecamatan lokasi akad; N10 hanya bagi calon dengan kecamatan asal berbeda. Formulir N1/N2/N4/N5/N10 ditangani sesuai kewenangan; jangan membuat dokumen seolah sudah diterbitkan pejabat.
3. **Privasi.** Dilarang mengirim NIK, alamat pribadi, nama pasangan dari planner pribadi, hasil medis, dokumen asli, atau Drive privat ke repo/issue/telemetri. Checkbox adalah status, bukan dokumen. Jika ada akun/SQLite kelak, rancang threat model dan otorisasi per pengguna sebelum implementasi.
4. **Skenario khusus.** Bila belum ada sumber terverifikasi untuk pernikahan di luar negeri atau pencatatan sipil non-Muslim, tampilkan status "belum didukung" dan petunjuk instansi berwenang, bukan mengarang langkah.
5. **Aset.** Utamakan SVG hasil desain sendiri atau aset terbuka berlisensi eksplisit. Aset pemerintah dapat ditautkan sebagai sumber; jangan menyalin tanpa memeriksa izin penggunaan logo/lisensi. Catat provenance pada `research/ASSETS.md`.
6. **UX.** Dua tab: tab pertama peta umum dengan pilihan kondisi; tab kedua contoh praktis. Semua ikon harus punya label tekstual yang dapat dibaca pembaca layar. Cek tampilan 360–430 px, gunakan semantik HTML, tombol keyboard, dan pengecekan kontras.
7. **Quality gates.** Jalankan `npm test`; tambahkan regresi pada percabangan baru. Periksa bahwa aplikasi tanpa dependensi JS pihak ketiga tetap berjalan statis di GitHub Pages.

Rencana iteratif ada pada `research/ROADMAP.md`. Pertanyaan untuk reviewer KUA/kelurahan dan warga ada pada `research/FIELD_REVIEW.md`.

8. **GitHub Pages.** Folder `docs/` hanya untuk berkas website yang dipublikasikan; jangan masukkan dokumen identitas/rahasia ke sana. Catatan dan riset asli ada di `research/`. Setiap modifikasi file situs di root harus disalin ke path ekuivalen di `docs/` sampai ada otomatisasi sinkronisasi yang aman.
