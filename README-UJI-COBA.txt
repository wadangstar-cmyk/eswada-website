ESWADA WEBSITE - PAKET UJI COBA TERINTEGRASI FIREBASE

ISI PAKET
- index.html: halaman utama dan struktur layanan
- style.css: tampilan responsif, profil lengkap, dashboard
- app.js: pembacaan koleksi publik dan dashboard berdasarkan peran
- firebase-config.js: konfigurasi Web App Firebase ESWADA
- assets/foto-sekolah.webp: foto sekolah pada banner

CARA MEMASANG
1. Tutup Live Server.
2. Cadangkan folder proyek ESWADA-WEBSITE yang saat ini dipakai.
3. Ekstrak ZIP ini.
4. Salin isi folder eswada_work ke folder proyek ESWADA-WEBSITE (bukan folder bertingkat eswada_work).
5. Buka index.html dengan Live Server.
6. Tekan Ctrl+Shift+R pada browser.

FITUR DALAM PAKET
- Beranda dengan foto sekolah.
- Profil sekolah dari profil_sekolah/utama, termasuk visi, misi, NPSN, email, telepon, alamat, dan kepala sekolah bila field tersedia.
- Pengumuman, agenda, berita, direktori guru, prestasi, program unggulan, ekstrakurikuler, jadwal, galeri, dan media sosial (hanya dokumen berstatus TERBIT).
- Login Firebase Authentication Email/Password dan pemeriksaan pengguna/{uid}.
- Dashboard Admin: ringkasan jumlah dokumen koleksi utama.
- Dashboard Guru: kelas yang diampu, jadwal, dan catatan perkembangan untuk kelas tersebut.
- Dashboard Orang Tua: data anak yang tertaut, catatan perkembangan TERBIT, dan hasil kuis.
- Logout dan pemulihan sesi login.

KEAMANAN DAN BATASAN
- Firestore Rules yang ada tidak diubah oleh paket ini.
- Data siswa dan catatan perkembangan tidak ditampilkan ke pengunjung umum.
- Orang tua hanya diminta membaca dokumen data_anak yang NISN-nya tertaut pada profilnya.
- Guru hanya diminta membaca catatan dan jadwal pada kelas yang tercatat di kelasDiampu.
- Dashboard Admin saat ini berupa ringkasan baca-saja. Form tambah/ubah/hapus konten belum diaktifkan karena skema tulis setiap koleksi harus disamakan dahulu dengan aplikasi Android agar tidak menimpa field yang sudah ada.
- Website belum menggantikan aplikasi Android. Keduanya menggunakan project Firebase yang sama.
- Jangan mengunggah password, private key, service-account JSON, atau token rahasia ke website.

PENGATURAN FIREBASE
- Pastikan Authentication > Sign-in method > Email/Password aktif.
- Akun harus memiliki dokumen pengguna/{uid} dengan role admin/guru/orangtua dan status aktif.
- Profil guru perlu memiliki kelasDiampu sebagai array kelas, misalnya ["VI"].
- Profil orang tua perlu memiliki anakNisn sebagai array NISN 10 digit yang telah ditautkan admin.
- Isi koleksi konten publik dengan status persis "TERBIT" agar tampil di website.

CHECKLIST UJI COBA
[ ] Beranda dan foto sekolah tampil.
[ ] Profil sekolah memuat alamat, visi, misi, kepala sekolah, email, dan telepon.
[ ] Pengumuman dan agenda tampil.
[ ] Direktori guru tampil beserta foto jika URL foto https tersedia.
[ ] Jadwal dan konten publik lain tampil sesuai status TERBIT.
[ ] Login admin menampilkan ringkasan.
[ ] Login guru hanya menampilkan data kelas yang diampu.
[ ] Login orang tua hanya menampilkan data anak yang tertaut.
[ ] Logout mengakhiri sesi.
[ ] Tidak ada data siswa yang terlihat saat belum login.

Jika satu koleksi tidak tampil, cek Console browser (F12) dan Rules Firestore. Jangan melonggarkan Rules secara umum untuk mengatasi error.
