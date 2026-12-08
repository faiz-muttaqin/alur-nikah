# Roadmap kerja untuk agen pengembang berikutnya

## P0 — Riset dasar dan aplikasi statis (terbangun)

- [x] Riset planner pribadi dan dokumen N1/N10 tanpa menyalin identitas.
- [x] Acuan peraturan PMA 30/2024 + standar KUA 888/2026.
- [x] 2 mode: panduan praktis dan peta kondisi umum.
- [x] Checklist lokal, modal, ikon SVG, tautan resmi, JSON ekspor/impor.
- [x] Cabang kesalahan/verifikasi, pembeda RT/RW dan kecamatan kondisional.
- [x] Tes model data, `npm test`.
- [ ] Review visual end-to-end pada browser Android/iOS dan uji screen reader.

## P1 — Audit lapangan (*paling penting sebelum publikasi sebagai acuan*)

- [ ] Konfirmasi N1/N10 dengan minimal 2 KUA dari kabupaten/kota berbeda.
- [ ] Cocokkan penomoran dan unduhan blangko terbaru dengan petugas.
- [ ] Verifikasi perbedaan FAQ pemeriksaan fisik 15 hari kerja vs pendaftaran 10 hari kerja.
- [ ] Verifikasi formulir penolakan, prosedur revisi data, masa berlaku, dan layanan kelurahan.
- [ ] Validasi dengan 3–5 calon/pasangan yang sudah mengurus dalam 1–2 tahun terakhir. Pakai `FIELD_REVIEW.md`, jangan kumpulkan data pribadi.
- [ ] Audit perubahan terbaru peraturan setiap rilis; tampilkan tanggal pengecekan.

## P2 — Vektor, aksesibilitas, dan usability

- [ ] Diagram SVG bercabang asli (pan/zoom desktop; vertikal di mobile; panah kembali bila gagal).
- [ ] View khusus per instansi dan per calon; ekspor checklist ke PDF tanpa identitas.
- [ ] Contoh blangko bergambar dengan tanda `CONTOH — BUKAN DOKUMEN SAH`.
- [ ] Fokus keyboard, uji screen reader, kontras WCAG AA, cetak satu lembar.
- [ ] Uji PWA installability Android/iOS (icon PNG tambahan jika diperlukan), mode offline dan update SW.

## P3 — Modul non-standar terverifikasi

- [ ] Lintas wilayah, WNA menikah di Indonesia, kuasa N10, wali khusus, dispensasi usia, status perkawinan terdahulu.
- [ ] **WNI nikah di luar negeri**: pisahkan KBRI/KJRI, hukum negara tujuan, pencatatan/pelaporan KUA/Dukcapil setelah kembali; jangan reuse domestic flow.
- [ ] **Pencatatan sipil non-Muslim**: rute tersendiri berdasarkan Dukcapil dan regulasi yang berlaku.
- [ ] Cabang lokal khusus berdasarkan aturan daerah yang didokumentasikan dengan jelas.

## P4 — Cloud sync opsional, bukan fitur default

Tahap ini memerlukan keputusan eksplisit pengguna; **jangan** mengunggah progres lokal otomatis.

Stack bila benar-benar diperlukan: SvelteKit/Hono + SQLite (misalnya Turso/D1) + sesi otentikasi. Skema minimum:

```sql
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE profiles (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  scenario_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE progress (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  doc_id TEXT NOT NULL,
  checked INTEGER NOT NULL CHECK(checked IN (0,1)),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id,profile_id,doc_id)
);
```

Arsitektur konsep: `browser → API terautentikasi → authorizer scope user_id → SQLite`. **Tidak ada kolom NIK, KK, hasil lab atau data scan**. Validasi kepemilikan `profile_id` di semua endpoint; ukuran payload, rate limiting, session revocation, backup, dan penghapusan user wajib dirancang dulu. Jangan menjadikan SQLite file dapat diunduh lewat static host.

## Definition of Done rilis publik

- Semua aturan inti memiliki citation atau status *perlu verifikasi*.
- Tidak ada formulir resmi palsu, lambang negara yang digunakan tanpa hak, atau data pribadi di repo.
- Semua toggle kondisi memiliki jalur yang teruji dan tidak saling bertentangan.
- Situs dapat dibuka di ponsel dan dengan keyboard; semua kontrol memiliki label.
- Audit oleh instansi/pengguna lapangan dan daftar temuan terdokumentasi secara anonim.
