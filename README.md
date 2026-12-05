# PakKom Workspace 1.2.0 — Smart Workspace
Update seluruh 9 file ke repository lama. Backup terenkripsi dahulu.
Fitur: dashboard ringkas, ikon SVG kategori, monogram layanan lokal, pencarian bookmark/workspace/catatan/menu, Module Center (Studio dan Tools), Quick Tools, pengaturan kartu. Modul nonaktif tidak menghapus data. Pencarian web memerlukan pilihan eksplisit.
Vault dan backup AES-GCM dipertahankan; preferensi baru ikut validasi backup. Preview tetap statis. Tidak ada audit keamanan atau uji perangkat pada rilis ini.

## 1.3.0 Project Manager
Upload semua 10 file. Backup terenkripsi sebelum update. Proyek menyimpan snapshot HTML Studio, bukan folder source multi-file. Maksimal 40 proyek, 20 versi/proyek, 100 tugas/proyek, total JSON proyek 700.000 karakter. Data ikut Vault dan backup. Repository hanya tautan HTTPS, tanpa token/API. Jangan menyimpan rahasia. Pengujian perangkat dan migrasi nyata masih diperlukan.

## 1.3.1 Smart Update Hotfix
Upload semua 11 file. Backup terenkripsi dahulu. Dari versi lama, Setelan > Periksa update, tunggu lalu ulangi dan tutup/buka aplikasi. Jangan hapus data situs. Versi baru memeriksa saat dibuka/kembali aktif/online (jeda 60 detik), menampilkan notifikasi dan meminta persetujuan sebelum aktivasi. Menunggu antrean penyimpanan Vault. Navigasi network-first hanya menerima HTML dengan versi worker yang sama; aset menggunakan cache rilis agar tidak tercampur. Offline tetap tersedia. Untuk rilis berikutnya ubah VERSION di sw.js, marker pakkom-version di index.html dan label versi app.js, serta daftar aset jika berubah. Tidak ada pengujian perangkat nyata atau audit keamanan baru. Gunakan satu jendela aplikasi saat update.

## 1.3.2 Update Recovery
Upload all files together. Verify deployment at recovery.html?fresh=132 (append to existing project URL, not origin root). Save and export backup first. Recovery checks SHA-256 consistency, unregisters only the exact scope, removes only matching cache entries, never user storage. On iOS Safari and installed PWA may have separate storage; Safari repair may not repair installed PWA. If old installed version persists, close all clients after backup and reopen, use its update menu. No guarantee of forced update on older workers. For future releases regenerate version.json hashes and bump worker/version labels. Hashes check consistency, not authenticity. Normal navigation uses a coherent cached release; update is explicit.
