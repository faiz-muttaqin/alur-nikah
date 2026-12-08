# Privasi dan keselamatan data

## Data yang disimpan lokal

- `alur-nikah:progress:v1`: JSON berisi pilihan kondisi umum (`boolean` atau enum status perkawinan) dan ID checkbox yang dicentang.
- Tidak menyimpan **NIK, nomor KK, nama, alamat, tanggal lahir, akta, foto, hasil tes kesehatan, atau dokumen scan**.
- JSON bisa diekspor/diimpor secara manual. Data dalam `localStorage` tidak dienkripsi otomatis, bisa dibaca orang lain yang memakai profil browser/perangkat yang sama, dan dapat hilang saat cache/browser dibersihkan.
- Tidak ada tracker, cookie analitik, koneksi font eksternal, atau API backend. Tautan pemerintah baru dibuka jika pengguna memilihnya (browser akan mengirim permintaan biasa ke situs tersebut).

## Jika menambah akun dan SQLite

Jangan menambahkan formulir NIK, upload scan, atau status kesehatan hanya demi kemudahan. Terapkan otentikasi, otorisasi per pemilik data, CSRF protection, cookie aman, HTTPS, penghapusan akun, backup terenkripsi, kebijakan retensi, dan audit akses. SQLite hanya **pilihan storage**, bukan sistem autentikasi atau sinkronisasi otomatis.

## Risiko dan batas aplikasi

- **Bukan layanan pendaftaran resmi**; jangan memasukkan informasi yang terkesan telah divalidasi pemerintah.
- Syarat setempat dan perubahan peraturan tidak disinkron otomatis.
- Mode WNI nikah di luar negeri dan pernikahan non-Muslim belum memiliki flow lengkap, dan tidak boleh memakai prosedur KUA domestik tanpa penyesuaian.
- SVG aplikasi merupakan karya orisinal. Lambang instansi pihak ketiga hanya ditautkan, tidak diunggah.
