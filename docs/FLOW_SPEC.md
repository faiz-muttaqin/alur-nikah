# Spesifikasi user flow — v0.1

## Aktor dan sistem

- **Calon A / Calon B:** masing-masing punya KTP, KK, akta, foto, pemeriksaan kesehatan, N1, dan mungkin N10.
- **RT/RW:** kondisional menurut kebijakan pelayanan desa/kelurahan.
- **Desa/kelurahan asal:** menerbitkan N1 setelah berkas yang disyaratkan terpenuhi.
- **KUA asal:** menerbitkan N10 jika domisili dan kecamatan akad berbeda.
- **Puskesmas/faskes:** melakukan pemeriksaan dan menerbitkan surat kesehatan.
- **SIMKAH/KUA tujuan:** pendaftaran, pemeriksaan, Bimwin, billing jika berlaku, pencatatan akad.
- **Camat/pengadilan/kedutaan:** *hanya* untuk kondisi yang sesuai (tenggat kurang, batas usia, WNA, dsb).
- **Dukcapil:** administrasi kependudukan sesudah akad.

## Diagram inti (mermaid)

```mermaid
flowchart TD
 A[Pastikan lokasi akad dan wilayah KUA] --> B[Siapkan identitas + data wali dan saksi]
 B --> C[Pemeriksaan kesehatan calon pengantin]
 C --> D{Kelurahan asal minta pengantar RT/RW?}
 D -->|Ya| E[RT/RW asal]
 D -->|Tidak| F[Desa atau kelurahan terbitkan N1 masing-masing]
 E --> F
 F --> G{Salah satu calon beda kecamatan dari lokasi akad?}
 G -->|Ya| H[KUA asal terbitkan N10 untuk calon tersebut]
 G -->|Tidak| I[Daftar di SIMKAH / KUA tujuan: N2 dan N4]
 H --> I
 I --> J{Berkas dan syarat lengkap?}
 J -->|Tidak lengkap| K[Petugas memberi daftar kekurangan atau penolakan]
 K --> L[Perbaiki pada instansi berwenang]
 L --> J
 J -->|Lengkap| M[Pemeriksaan calon dan wali / N8]
 M --> N[Bimbingan Perkawinan]
 N --> O{Akad luar kantor atau jam kerja?}
 O -->|Ya| P[Konfirmasi kode billing PNBP]
 O -->|Tidak| Q[Konfirmasi layanan Rp0 pada jam kantor]
 P --> R[Akad dan pencatatan]
 Q --> R
 R --> S[Terima buku nikah]
 S --> T[Update administrasi Dukcapil]
```

## Contoh user story umum

> Sebagai calon pengantin berusia 21+, WNI Muslim, belum pernah menikah, dengan satu calon beralamat di kecamatan berbeda dari lokasi akad, saya ingin tahu dokumen yang harus disiapkan per orang, per kantor, agar bisa memproses N1 dan N10 tanpa datang ke instansi yang salah.

- **A:** N1 → N10 di KUA asal → KUA tujuan.
- **B:** N1 → KUA tujuan (bila kecamatan domisili sama dengan kecamatan akad).
- **Bersama:** N2, N4, bukti pendaftaran, verifikasi, Bimwin, billing jika berlaku, akad, buku nikah.

## Kondisi dan penanganan kegagalan

| Keputusan | Jalur tambahan / koreksi | Ketidakpastian |
|---|---|---|
| Kelurahan butuh RT/RW? | Datang RT/RW terlebih dahulu | Layanan kelurahan berbeda-beda |
| Domisili berbeda? | KUA asal → N10 untuk calon terkait | Periksa kecamatan sesuai data kependudukan |
| Pengurusan N10 diwakilkan? | Surat kuasa asli bermeterai Rp10.000 + KTP | Konfirmasi penerimaan KUA asal |
| Pendaftaran <10 hari kerja? | Dispensasi camat / SPTJM sesuai KUA | Jangan artikan sebagai bebas daftar kapan saja |
| Usia <21? | N5 / persyaratan izin keluarga | Jika <19 perlu juga dispensasi pengadilan |
| Sebelumnya cerai hidup/mati? | Akta cerai asli / kematian **pasangan terdahulu** | Jangan disamakan dengan kematian orang tua calon |
| Calon WNA? | CNI/status bebas menikah, paspor, terjemahan dll. | Dokumen negara asal dapat bervariasi |
| Dokumen kurang? | Dapat daftar kekurangan → lengkapi → ajukan ulang | Bila penolakan hukum, ikuti proses resmi, bukan sekadar unggah lagi |
| Situs SIMKAH gagal? | Kontak/datang KUA tujuan; bawa berkas asli | Penanganan jaringan oleh petugas |
| Akad di luar Indonesia? | **Hentikan flow domestik**; riset KBRI/KJRI dan negara tujuan | Belum didukung penuh di v0.1 |

## Prioritas visual

1. Simbol konsisten: kantor, identitas, kesehatan, rekomendasi, web SIMKAH, pemeriksaan, akad.
2. Hubungan input-output terlihat dalam modal detail.
3. Loop kegagalan jelas tanpa menganggap dokumen bisa dihasilkan sendiri.
4. Cabang tanpa syarat tidak muncul dalam jalur praktis, tetapi bisa diaktifkan pada simulator.
5. Seluruh proses dapat diperiksa lewat hyperlink ke sumber pemerintah.
