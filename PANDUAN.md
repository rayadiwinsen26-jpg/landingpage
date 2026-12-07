# Panduan Lengkap: Custom Landing Page, Simpan Data Form & Upload ke GitHub

Proyek ini dibuat agar Anda bisa **mengubah seluruh isi landing page**, **meng-host gratis di GitHub Pages**, dan **menyimpan data pendaftar ke Google Sheets / Email** tanpa perlu mengerti coding yang rumit.

---

## Daftar Isi
1. [Struktur File Proyek](#1-struktur-file-proyek)
2. [Cara Mengubah / Custom Tampilan & Teks (`config.js`)](#2-cara-mengubah--custom-tampilan--teks-configjs)
3. [Cara Menyimpan & Mengakses Data Form](#3-cara-menyimpan--mengakses-data-form)
4. [Cara Memasukkan ke GitHub & Online-kan (GitHub Pages)](#4-cara-memasukkan-ke-github--online-kan-github-pages)

---

## 1. Struktur File Proyek

- `index.html` — Kerangka halaman website (termasuk bagian form `#form-abu`).
- `styles.css` — Pengaturan desain, tata letak, dan responsif HP/Laptop.
- `config.js` — **File utama untuk Anda edit!** Semua teks, warna, tombol, gambar, video, dan setting database ada di sini.
- `app.js` — Mesin penggerak (smooth scroll saat klik tombol **DAFTAR DISINI** ke `#form-abu`, validasi form, kirim data).
- `google-apps-script.js` — Skrip siap copy-paste untuk menyimpan data form langsung ke **Google Sheets**.
- `assets/` — Folder tempat Anda menaruh foto/logo sendiri.

> **Cara cek tampilan di laptop:** Cukup klik dua kali file `index.html`, maka website akan terbuka di browser (Chrome/Edge).

---

## 2. Cara Mengubah / Custom Tampilan & Teks (`config.js`)

Buka file `config.js` menggunakan Notepad, VS Code, atau langsung editor di GitHub.

### A. Mengubah Nama Brand, Nomor WhatsApp, dan Warna
Cari bagian `brand:` dan `theme:` di `config.js`:
```js
brand: {
  pageTitle: "Nama Kelas Anda | Daftar Sekarang",
  name: "Nama Brand Anda",
  whatsappNumber: "6281234567890", // Wajib diawali 62 tanpa tanda + atau spasi
  whatsappDisplay: "0812 3456 7890",
  ...
},
theme: {
  primaryRed: "#ae0001", // Warna tombol LANJUTKAN di form
  ctaRed: "#e63946",     // Warna tombol DAFTAR DISINI
  ...
}
```
> Tips: Untuk mencari kode warna HEX (seperti `#ae0001`), ketik **"color picker"** di Google lalu copy kode `#xxxxxx`-nya.

### B. Mengubah Teks Tombol & Scroll Otomatis ke Form
Semua tombol `DAFTAR DISINI` di halaman sudah terhubung ke `#form-abu`.
Anda bisa mengganti tulisannya di masing-masing bagian di `config.js`:
- `hero.ctaText`
- `videoSection.ctaText`
- `skillsSection.ctaText`
- `testimonialsSection.ctaText`
- `bonusSection.ctaText`

### C. Mengubah Video YouTube
Di bagian `videoSection:`:
- Copy link video YouTube Anda (misal `https://www.youtube.com/watch?v=...` atau `https://youtu.be/...`), tempel ke `youtubeUrlOrId`.
- Jika tidak ingin ada video, ubah `showVideo: true` menjadi `showVideo: false`.

### D. Mengganti Gambar & Foto
1. Masukkan gambar Anda ke folder `assets/` (misal `assets/banner.jpg` atau `assets/testi-1.jpg`).
2. Tulis nama file-nya di `config.js`, contoh:
   ```js
   bannerImageUrl: "assets/banner.jpg",
   ```
3. Jika dikosongkan (`""`), website otomatis memakai desain/ilustrasi bawaan yang rapi.

### E. Menambah / Mengurangi Skill, Manfaat, Testimoni, atau Bonus
Di `config.js`, bagian `items: [ ... ]` berbentuk daftar objek `{ ... }`.
- Untuk **menghapus**: hapus satu blok `{ ... },`.
- Untuk **menambah**: copy-paste satu blok `{ ... },` dan ubah isinya.

---

## 3. Cara Menyimpan & Mengakses Data Form

Karena GitHub Pages hanya menampung file statis (tanpa server PHP/MySQL), kita membutuhkan layanan penerima data form. Berikut **2 cara terbaik dan gratis**:

### Cara 1 (Paling Direkomendasikan): Simpan ke Google Sheets
Data pendaftar langsung masuk ke Excel online (Google Sheets) milik Anda secara real-time, gratis tanpa batas!

1. Buka **Google Drive** Anda -> klik **New (Baru)** -> **Google Sheets** (beri nama misalnya `Data Pendaftar Landing Page`).
2. Di Google Sheets tersebut, klik menu atas **Extensions (Ekstensi)** -> **Apps Script**.
3. Hapus semua tulisan bawaan di editor Apps Script.
4. Buka file `google-apps-script.js` dari proyek ini, **copy semua isinya**, lalu **paste** ke Apps Script.
5. Klik ikon **Save (Simpan)**.
6. Di kanan atas Apps Script, klik **Deploy** -> **New deployment**.
7. Klik ikon roda gigi di samping *Select type* -> pilih **Web app**.
8. Isi pengaturan:
   - **Description**: `Form Landing Page`
   - **Execute as**: `Me (email Anda)`
   - **Who has access**: `Anyone` *(penting: harus Anyone agar pengunjung website bisa mengirim form!)*
9. Klik **Deploy**. Jika diminta izin (*Authorize access*), klik *Review permissions* -> pilih akun Google Anda -> klik *Advanced* -> *Go to ... (unsafe)* -> *Allow*.
10. Salin **Web app URL** (yang berakhiran `/exec`).
11. Buka file `config.js`, cari bagian `formBackend`, lalu ubah menjadi:
    ```js
    formBackend: {
      mode: "google_sheets",
      googleScriptUrl: "TEMPEL_URL_WEB_APP_ANDA_DI_SINI",
      ...
    }
    ```
12. Selesai! Sekarang setiap orang yang klik **LANJUTKAN** di `#form-abu`, datanya langsung muncul di Google Sheets Anda!

> **Catatan:** Saat masih belajar/tes di laptop sebelum menghubungkan Google Sheets, `mode: "demo"` akan menyimpan data sementara di browser dan ada tombol **"Lihat Data Form Tersimpan"** + **Download CSV** tepat di bawah form!

---

### Cara 2 (Paling Cepat 1 Menit): Pakai Formspree
Jika ingin data langsung masuk ke Email & Dashboard online:
1. Daftar gratis di https://formspree.io
2. Buat form baru -> salin URL Endpoint-nya (contoh: `https://formspree.io/f/xabcdefg`).
3. Di `config.js`, ubah:
   ```js
   formBackend: {
     mode: "formspree",
     formspreeUrl: "https://formspree.io/f/xabcdefg",
   }
   ```

---

## 4. Cara Memasukkan ke GitHub & Online-kan (GitHub Pages)

### Metode A: Upload Langsung via Browser (Paling Mudah Tanpa Terminal)
1. Buat akun gratis di https://github.com lalu login.
2. Klik tombol **+** di kanan atas -> **New repository**.
3. Isi **Repository name** (misalnya: `landing-page-public-speaking`), pilih **Public**, lalu klik **Create repository**.
4. Klik link **"uploading an existing file"**.
5. Drag-and-drop **seluruh isi folder proyek ini** (`index.html`, `styles.css`, `config.js`, `app.js`, `google-apps-script.js`, `README.md`, `PANDUAN.md`, folder `assets`) ke area upload.
6. Klik **Commit changes**.
7. Untuk membuat websitenya online:
   - Masuk ke tab **Settings** di repository Anda.
   - Di menu kiri, klik **Pages**.
   - Pada **Source**, pilih **Deploy from a branch**.
   - Pada **Branch**, pilih `main` dan folder `/ (root)`, lalu klik **Save**.
8. Tunggu 1–2 menit, refresh halaman Pages tersebut. Akan muncul link website Anda, contoh:
   `https://username-anda.github.io/landing-page-public-speaking/`
   (Dan jika dibagikan dengan `#form-abu` di belakangnya, pengunjung langsung diarahkan ke form!)

### Metode B: Menggunakan Git di Terminal (PowerShell / CMD)
Jika Anda sudah menginstal Git di laptop, buka terminal di dalam folder proyek lalu jalankan:
```bash
git init
git add .
git commit -m "Initial commit landing page"
git branch -M main
git remote add origin https://github.com/USERNAME_ANDA/NAMA_REPO_ANDA.git
git push -u origin main
```
Setelah itu aktifkan GitHub Pages lewat **Settings -> Pages** seperti langkah 7 di atas.
