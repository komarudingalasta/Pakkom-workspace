# PakKom Workspace 1.4.1 Fusion
Upload seluruh file ke repository GitHub Pages yang sama. Backup terenkripsi dahulu. Data lokal dan Vault memakai key lama; proyek dan kode tetap dalam backup, tidak tampil di navigasi. Beranda: dropdown workspace, swipe area kosong, titik navigasi, pencarian, dock tambah. Ikon memakai layanan favicon Google (hostname dikirim ke Google); fallback lokal. Sinkronisasi cloud belum tersedia. Tools masih catatan dan riwayat. Update melalui Setelan atau recovery.html. Uji perangkat nyata diperlukan.

Fusion Refined: ikon SVG outline, shortcut rata tengah, logo manual PNG/JPEG/WebP diperkecil ke 96 px, favicon langsung dari origin HTTPS dengan fallback Google dan inisial. Permintaan ikon dapat menghubungi situs eksternal; tidak membaca halaman atau manifest lintas origin. Cadangan/Vault mempertahankan logo manual. Sinkronisasi cloud belum tersedia.

## V1.4.2 Lightweight Sync
1. Firebase Console: buat project khusus PakKom Workspace, tambahkan Web App. Salin apiKey dan projectId ke sync-config.js (bukan service account/private key).
2. Authentication > Sign-in method > Email/Password: Enable. Firestore Database: Create database, production mode. Salin firestore.rules ke Rules dan Publish. Jangan mengganti rules project lain.
3. Setelah edit sync-config.js, jalankan `python refresh-manifest.py` dari folder source (Python 3), agar checksum update valid. Upload semua file runtime dan version.json ke repo lama. Jangan upload kredensial pribadi. 
4. Setelan > Lightweight Sync > Masuk / daftar. Gunakan akun yang sama di setiap perangkat. Sesi login hanya di memori; setelah reload perlu masuk lagi. Sync otomatis saat perubahan, fokus dan kembali online selama sesi aktif. Tombol manual tersedia.
5. Cadangkan data sebelum login pertama. Merge pertama menggabungkan shortcut berdasarkan ID; jika ID berbeda, shortcut dengan URL sama bisa muncul dua kali. Konflik perubahan shortcut yang sama memilih lokal; penghapusan terdeteksi menggunakan baseline terakhir. Batas payload 700 KB. Data cloud tidak dienkripsi end-to-end; jangan menyimpan URL rahasia. Secure Vault dan sync tidak berjalan bersamaan. Keluar akun tidak menghapus data lokal/cloud. Reset lokal dan impor memutus sesi sync. Baseline lokal dihapus saat Vault aktif/reset/impor.
6. Tanpa konfigurasi, aplikasi tetap lokal. Firebase kuota gratis berlaku sesuai batas layanan. Uji pada dua perangkat sebelum pemakaian utama.

## V1.4.4 Google Account Edition
- Aktifkan Google di Firebase Authentication > Sign-in method. Di Google Cloud Console pilih OAuth 2.0 Web client milik project, tambahkan origin GitHub Pages (misalnya https://ingalasta.github.io, tanpa path). Tambahkan domain hosting di Firebase Authorized domains. Isi googleClientId (akhiran apps.googleusercontent.com), apiKey dan projectId di sync-config.js. Jangan masukkan client secret. Atur OAuth consent screen dan status publik jika ingin pengguna umum.
- Jalankan python refresh-manifest.py lalu upload semua file runtime. Rules tetap sama. Google Identity Services menggunakan popup dan Firebase REST signInWithIdp. Email/password tetap tersedia. Login pertama menawarkan penyalinan shortcut tamu; akun berbeda memiliki penyimpanan lokal terpisah. Logout kembali ke data tamu. Catatan/riwayat tetap lokal per akun. Token sesi disimpan di localStorage agar dapat dipulihkan; jangan gunakan pada perangkat bersama tanpa logout. Vault tidak tersedia saat login.
- Penghapusan akun menghapus dokumen cloud kemudian akun Auth; jika tahap kedua gagal, masuk ulang dan coba lagi. Cadangkan dahulu. Pengujian Google OAuth, Firestore dan PWA iOS belum dilakukan. Jika popup gagal, gunakan email/password; login Safari tidak otomatis memindahkan sesi ke PWA.

## 1.4.4 Smart Sync Optimization
- Automatic refresh of unchanged data at most once per five minutes on focus/resume; manual sync and reconnect bypass freshness, not backoff.
- Local edits batch for 5 seconds, maximum scheduling delay 30 seconds. Conflict/429/503 retries use exponential backoff; 403 pauses for five minutes.
- New manual logos choose smaller PNG/WebP; existing logos unchanged. Automatic favicon URLs remain derived from shortcut URLs.
- Session counters estimate attempted Firestore reads/writes and payload bytes, not project billing. Check Firebase Console Usage for actual project totals.
- Existing one-document schema and rules unchanged; no network delta sync (full document payload on change). No live Firebase or device load test performed.

## 1.4.8 Firebase Connected Edition
Public Firebase Web API key, project ID and Google OAuth client ID configured for pakkom-workspace. No client secret included. Upload runtime files and version.json to the existing GitHub Pages repository. Existing Firestore rules remain unchanged. Verify Google OAuth audience/publishing status for public users. Test sign-in in Safari/Chrome and standalone PWA separately, and test sync with two devices. Live authentication and database tests have not been performed.

## 1.4.8 Ultra Smart Sync
Interval lokal 5/15/60 menit atau manual. Pemeriksaan saat fokus/online, bukan polling. Perubahan dibatch 5 detik kecuali mode manual. Timestamp pemeriksaan disimpan per akun. Tidak ada retry otomatis tanpa batas; kegagalan tetap menyimpan perubahan lokal. Google GIS membutuhkan inline style; script CSP tetap dibatasi. Rules dan konfigurasi Firebase tidak berubah. Uji perangkat langsung masih diperlukan.

## 1.5.1 Smart & Stable
- Merge per field, deletion wins against concurrent edit, conditional write retry on conflict. Same-field conflict prefers local change; no polling.
- Account transition resets workspace selection and blocks login during active sync. Existing per-account local storage retained.
- Long press (550 ms), context menu, reorder dialog with pointer drag and arrow fallback, 8-second undo for individual shortcut deletion.
- GitHub Pages avoids generic host favicon; icon memory bounded. No Firestore rules changes.
- Back up before deployment. Test real Android/iOS and simultaneous account sync before public release.

## 1.5.1 Workspace Refined
Folder detail, global shortcut search, list/grid, category fallback, dock spacing. Layout preference lasts for current session. Sync and rules unchanged.
