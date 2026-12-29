# Personal Website — Raffi Akbar Suleman

Website personal sederhana bernuansa **hitam arang & merah maroon** yang dirancang agar santai, tidak mencolok, dan **mudah diubah-ubah langsung lewat GitHub** (tanpa perlu install Node.js atau proses build).

## Struktur Folder

```text
raffi-personal-website/
├── index.html          # Halaman utama (Beranda, Tentang, Preview Learning, Perjalanan, Kontak)
├── learning.html       # Halaman khusus Learning Subject (8 topik + pencarian + catatan)
├── css/
│   └── style.css       # Tema warna hitam & merah maroon serta layout responsif
├── js/
│   ├── main.js         # Logika navigasi & render halaman utama
│   └── learning.js     # Logika filter, pencarian, panel baca, & ekspor catatan
├── data/
│   ├── profile.js      # ← EDIT DI SINI untuk ubah profil, pengalaman, pendidikan & kontak
│   └── subjects.js     # ← EDIT DI SINI untuk ubah 8 topik Learning Subject & catatan
├── assets/
│   ├── editorial-desk.jpg
│   └── maroon-texture.jpg
└── .nojekyll           # Agar GitHub Pages menyajikan file statis apa adanya
```

## 8 Topik pada Halaman Learning Subject

1. Perilaku Konsumen
2. Manajemen Strategik
3. Manajemen Keuangan
4. Statistik Bisnis dan Analitika Data
5. Analitika Bisnis, Artificial Intelligence dan Visualisasi Data
6. Manajemen Perubahan
7. Sistem Informasi Manajemen
8. Manajemen Rantai Pasok

## Cara Mengubah Isi Website

### 1. Mengubah Profil (LinkedIn, Bio, Pengalaman, Pendidikan, Skill)
Buka file [`data/profile.js`](data/profile.js) langsung di GitHub (klik ikon pensil **Edit this file**), ubah teks di dalam tanda kutip, lalu klik **Commit changes**.

### 2. Mengubah Catatan Learning Subject
Ada dua cara mudah:
- **Langsung di GitHub:** edit file [`data/subjects.js`](data/subjects.js).
- **Lewat halaman website:** buka `learning.html`, klik salah satu subjek, tulis catatan atau ubah status (*Sedang Dipelajari* / *Dipahami* / *Arsip Catatan*), klik **Simpan Catatan** (tersimpan di browser kamu), lalu klik **Ekspor subjects.js ↓** untuk mengunduh file terbaru dan mengganti `data/subjects.js` di repositori GitHub.

### 3. Mengubah Nuansa Warna
Semua variabel warna ada di bagian atas [`css/style.css`](css/style.css) di dalam `:root`:
- `--bg`: warna dasar hitam arang (`#0f0e0f`)
- `--maroon`: aksen utama merah maroon (`#7d2633`)
- `--maroon-text`: aksen teks maroon lembut (`#c26d7a`)

## Cara Publikasi ke GitHub Pages

1. Buat repositori baru di GitHub (contoh: `raffi-personal-website`, atau `USERNAME.github.io` jika ingin tanpa path tambahan).
2. Upload seluruh isi folder ini ke repositori tersebut, atau push lewat terminal:
   ```bash
   git add .
   git commit -m "Initial personal website"
   git branch -M main
   git remote add origin https://github.com/raffiakbr4-boop/raffiakbr4-boop.github.io.git
   git push -u origin main
   ```
3. Di GitHub, buka **Settings → Pages**.
4. Pada bagian **Source**, pilih **Deploy from a branch**, lalu pilih branch `main` dan folder `/ (root)`, kemudian klik **Save**.
5. Tunggu 1–2 menit, dan website kamu langsung aktif secara gratis di `https://raffiakbr4-boop.github.io/`!
