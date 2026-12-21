ESWADA WEBSITE - VERSI PENGEMBANGAN

Isi:
- index.html: halaman publik dan struktur portal
- style.css: tampilan responsif
- app.js: pembacaan konten TERBIT dari Firestore dan login Firebase Authentication
- firebase-config.js: konfigurasi Firebase Web
- assets/foto-sekolah.webp: foto banner sekolah

CARA MEMASANG
1. Cadangkan folder website lama terlebih dahulu.
2. Ekstrak ZIP ini.
3. Salin file/folder di dalam ESWADA-WEBSITE ke folder proyek ESWADA-WEBSITE lama dan izinkan Replace.
4. Buka index.html dengan Live Server.
5. Periksa Console browser (F12) jika ada pesan error.

CATATAN FIREBASE
- Website menggunakan projectId aplikasisekolah-wadangii yang sama.
- Tidak ada perubahan Firestore Rules di paket ini.
- Konten publik dibaca dengan filter status == TERBIT agar sesuai dengan rules.
- Login memakai Firebase Authentication Email/Password dan memeriksa dokumen pengguna/{uid}.
- Aktifkan Email/Password di Firebase Console > Authentication > Sign-in method jika belum aktif.
- Akun harus memiliki dokumen pengguna/{uid} dengan role admin/guru/orangtua dan status aktif.
- Login saat ini memverifikasi akun dan menampilkan identitas/peran. Dashboard pengelolaan dan data pribadi belum dibuka pada rilis ini; perlu disesuaikan lagi dengan struktur data dan alur kerja Android agar aman.
- Data siswa dan catatan perkembangan tidak ditampilkan ke publik.
- Jangan pernah menaruh password, private key, atau service account di website.
