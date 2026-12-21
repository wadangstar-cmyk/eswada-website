ESWADA WEBSITE V3 - PANEL ADMIN & GURU TERINTEGRASI FIRESTORE

CARA MEMASANG
1. Cadangkan folder ESWADA-WEBSITE yang saat ini sudah berjalan.
2. Ekstrak seluruh isi ZIP ini ke folder ESWADA-WEBSITE.
3. Ganti file index.html, style.css, app.js, dan firebase-config.js sesuai isi paket.
4. Pertahankan folder assets/foto-sekolah.webp.
5. Buka index.html dengan Live Server.
6. Uji login Admin dan Guru menggunakan akun Firebase yang sudah aktif.

MODUL FIRESTORE YANG SUDAH DIBERI PANEL PENGELOLAAN
- Pengumuman (pengumuman)
- Agenda (agenda)
- Ekstrakurikuler (ekstrakurikuler)
- Prestasi (prestasi)
- Program unggulan (program_unggulan)
- Media sosial (media_sosial)
- Profil sekolah (profil_sekolah/utama)
- Direktori guru (data_guru, Admin saja)
- Jadwal pelajaran (jadwal_pelajaran; guru dibatasi kelasDiampu)
- Catatan perkembangan (catatan_perkembangan; guru membuat catatan untuk kelas yang diampu)

PENTING: FIRESTORE RULES
Paket ini TIDAK mengganti Firestore Rules. Operasi tetap ditolak oleh server jika akun tidak memiliki izin. Jangan menonaktifkan Rules untuk mengatasi permission-denied.

BATASAN AGAR TIDAK MENYESATKAN
Aplikasi Android saat ini masih memiliki fitur yang datanya berada di Room/local device, bukan di Firestore, termasuk Materi & Kuis dan sebagian pengelolaan Data Siswa serta rekap/analisis kuis. Website tidak dapat menyunting data lokal Android secara langsung. Untuk menyamakan fitur tersebut, tahap berikutnya harus memigrasikan sumber data fitur itu ke Firestore dengan skema yang disepakati, tanpa menghapus data lokal.

Pengelolaan akun Firebase Authentication tidak dibuat dari form web biasa karena pembuatan akun pengguna lain memerlukan alur admin tepercaya (misalnya Cloud Functions/Admin SDK atau mekanisme admin aplikasi yang sudah ada). Jangan pernah memasukkan service-account private key ke website.

UJI COBA WAJIB
- Login Admin: tambah/edit/hapus satu pengumuman uji, lalu pastikan tampil di website publik dan aplikasi Android.
- Login Guru: coba kelola konten dan jadwal kelas yang diampu; pastikan kelas lain ditolak.
- Catatan: gunakan NISN, nama, dan kelas yang persis cocok dengan dokumen data_anak di Firestore.
- Jangan gunakan data siswa asli untuk uji coba penghapusan.


PENYESUAIAN HAK AKSES WEBSITE DENGAN ANDROID
- Guru tetap dapat mengelola pengumuman, agenda, ekstrakurikuler, prestasi, program unggulan, media sosial, profil sekolah, jadwal, dan catatan perkembangan sesuai hak akses Firestore yang berlaku.
- Admin memiliki seluruh menu guru ditambah berita, galeri, kontak sekolah, direktori guru, dan menu administrasi.
- Data siswa, dashboard statistik, backup/restore, akun guru, akun orang tua, dan sinkronisasi tetap khusus Admin di aplikasi Android.
- Firestore Rules tidak diubah dalam paket ini.

PENAMBAHAN PORTAL ORANG TUA (TAHAP WEBSITE)
- Setelah login dengan akun Firebase role orangtua dan status aktif, pengguna diarahkan ke Portal Orang Tua.
- Portal hanya mengambil NISN dari array anakNisn pada dokumen pengguna/{uid}.
- Data identitas anak dibaca dari data_anak/{nisn}.
- Riwayat kuis dibaca dari data_anak/{nisn}/hasil_kuis.
- Catatan dibaca dari catatan_perkembangan dengan filter nisn dan status TERBIT.
- Website tidak membuat atau mengubah tautan anak, tidak menulis nilai, dan tidak mengubah Firestore Rules.
- Data hasil kuis hanya akan muncul jika Admin sudah menjalankan Sinkronisasi Orang Tua dari aplikasi Android dan dokumen Firestore tersedia.
- Jika data tidak muncul, periksa status akun, anakNisn pada pengguna/{uid}, data_anak/{nisn}, subkoleksi hasil_kuis, dan izin Rules yang sudah ada.
