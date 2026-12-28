# Materi Kebutuhan HRIS (NusaHR)

Sumber: `prototipe/index.html` (antarmuka acuan). Dokumen ini dikirim ke klien untuk dikonfirmasi.

**Status konfirmasi klien: BELUM DIKONFIRMASI.** Draf ini disusun dari prototipe. Pengiriman dan persetujuan klien dilakukan manusia (lihat bagian "Konfirmasi Klien").

## 1. Ringkasan

NusaHR adalah aplikasi web HRIS satu halaman (SPA) untuk Admin HR (peran di prototipe: HR Manager) di perusahaan Indonesia (contoh: PT Nusantara Digital). Antarmuka berbahasa Indonesia, responsif (sidebar menjadi menu geser di layar kecil), dan mendukung tema terang/gelap yang tersimpan di peramban.

## 2. Layar dan Fitur

Navigasi utama di sidebar: Dashboard, Karyawan, Absensi, Cuti & Izin (dengan lencana jumlah pengajuan menunggu), Payroll.

### 2.1 Dashboard (Ringkasan HRIS)
- Empat kartu KPI: Total Karyawan (dan jumlah berstatus aktif), Hadir Hari Ini, Cuti Pending, Total Payroll periode berjalan.
- Grafik batang Kehadiran Mingguan (Senin–Jumat) dengan tooltip persentase hadir dan terlambat.
- Distribusi Departemen: jumlah dan persentase karyawan per divisi.
- Pengajuan Cuti Terbaru dengan aksi Setujui / Tolak langsung, dan tautan "Lihat semua".
- Aktivitas Absensi Hari Ini dengan tautan "Kelola absensi".
- Tombol pintas Tambah Karyawan.

### 2.2 Direktori Karyawan
- Tabel: Karyawan, Departemen, Jabatan, Status, Bergabung, Aksi.
- Pencarian (nama, jabatan, departemen, ID), filter Departemen dan filter Status (Aktif, Cuti, Probation).
- Tambah karyawan: nama lengkap, email perusahaan, departemen, jabatan, status, gaji pokok.
- Lihat detail, ubah data, dan hapus karyawan (dengan dialog konfirmasi hapus).

### 2.3 Absensi dan Kehadiran
- Check-In / Check-Out untuk pengguna yang sedang masuk, dengan jam langsung.
- Tabel absensi: Karyawan, Tanggal, Check-In, Check-Out, Status (Hadir, Terlambat, Cuti, Izin), Catatan (mis. WFO/WFH).
- Filter berdasarkan status.

### 2.4 Cuti dan Izin
- Daftar pengajuan: jenis (Cuti Tahunan, Izin Sakit, Izin Khusus), rentang tanggal, jumlah hari, alasan, status (Menunggu, Disetujui, Ditolak).
- Setujui / Tolak pengajuan berstatus Menunggu; filter berdasarkan status.
- Buat pengajuan baru: pilih karyawan, jenis, jumlah hari, tanggal mulai/selesai, alasan.

### 2.5 Payroll (Penggajian)
- Tabel per karyawan: Gaji Pokok, Tunjangan, Potongan, Total Bersih (gaji pokok + tunjangan − potongan), Status (Proses / Lunas).
- Tandai Lunas per karyawan.
- Slip Gaji dalam modal, dapat dicetak (`window.print`, dengan aturan cetak khusus).

### 2.6 Elemen Lintas Layar
- Pencarian global di topbar.
- Notifikasi (titik penanda belum dibaca, "Tandai dibaca").
- Toast umpan balik untuk setiap aksi (tambah, ubah, hapus, check-in/out, cuti, payroll).
- Mata uang Rupiah (format `id-ID`), tanggal format Indonesia.

## 3. Kebutuhan Non-Fungsional (dari prototipe)
- Bahasa antarmuka: Indonesia.
- Responsif desktop dan seluler; tema terang/gelap.
- Frontend memanggil backend lewat jalur relatif `/api/...` (tanpa alamat server tertanam).
- Prototipe memakai data contoh di memori; belum ada penyimpanan permanen.

## 4. Di Luar Cakupan Prototipe (perlu keputusan klien)
Prototipe tidak mencakup hal berikut. Mohon klien menegaskan masuk atau tidak masuk cakupan:
1. Login, peran dan hak akses (Admin HR, atasan, karyawan).
2. Portal mandiri karyawan (check-in sendiri, ajukan cuti sendiri). Prototipe hanya menampilkan sisi Admin HR.
3. Saldo dan kuota cuti, kalender libur nasional, validasi tumpang tindih cuti.
4. Aturan perhitungan payroll: PPh 21, BPJS Kesehatan/Ketenagakerjaan, lembur, THR. Prototipe hanya gaji pokok + tunjangan − potongan.
5. Aturan keterlambatan (jam kerja, toleransi) dan lokasi/validasi check-in (GPS, IP).
6. Ekspor laporan (Excel/PDF) dan impor data karyawan.
7. Notifikasi nyata (email/push) dan riwayat audit perubahan.
8. Data pribadi karyawan (kontrak, dokumen, rekening bank) dan kepatuhan perlindungan data pribadi.

## 5. Konfirmasi Klien

| # | Pertanyaan | Jawaban klien | Status |
|---|------------|---------------|--------|
| 1 | Lima layar (bagian 2) sudah sesuai kebutuhan? | - | Belum dikonfirmasi |
| 2 | Status karyawan: Aktif, Cuti, Probation sudah lengkap? (mis. Resign/Nonaktif) | - | Belum dikonfirmasi |
| 3 | Jenis cuti: Tahunan, Sakit, Khusus sudah lengkap? (mis. Melahirkan, Menikah) | - | Belum dikonfirmasi |
| 4 | Daftar departemen (Engineering, Product, Design, Marketing, Finance, Operations, HR) sudah sesuai? | - | Belum dikonfirmasi |
| 5 | Keputusan butir bagian 4 (masuk/tidak masuk cakupan) | - | Belum dikonfirmasi |
