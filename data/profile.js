/**
 * ============================================================
 * DATA PROFIL PERSONAL — RAFFI AKBAR SULEMAN
 * ============================================================
 * File ini adalah satu-satunya tempat untuk mengubah informasi
 * pribadi yang tampil di halaman utama (index.html).
 *
 * Cara edit di GitHub:
 * 1. Buka file ini di repositori GitHub kamu
 * 2. Klik ikon pensil (Edit this file)
 * 3. Ubah teks di dalam tanda kutip "..."
 * 4. Klik "Commit changes" — GitHub Pages akan otomatis update!
 *
 * Catatan: Karena halaman LinkedIn bersifat privat untuk scraping
 * otomatis, bagian bertanda [Isi di sini] bisa langsung kamu
 * sesuaikan dengan data asli dari profil LinkedIn kamu.
 */

window.PROFILE_DATA = {
  // Identitas Utama
  name: "Raffi Akbar Suleman",
  shortName: "Raffi.",
  initials: "RAS",
  role: "Manajemen, Bisnis & Analitika Data", // Ubah sesuai headline LinkedIn kamu
  location: "Indonesia",                      // Contoh: "Jakarta, Indonesia" atau "Bandung, Indonesia"
  tagline: "Catatan tenang seputar bisnis, strategi, dan cara data membantu kita mengambil keputusan yang lebih jernih.",
  aboutParagraphs: [
    "Halo, saya Raffi Akbar Suleman. Situs ini saya buat sebagai ruang sederhana untuk merangkum perjalanan profesional, minat di bidang manajemen dan bisnis, serta catatan belajar dari berbagai topik yang saya pelajari.",
    "Fokus saya ada pada persimpangan antara pemahaman manusia (perilaku konsumen & perubahan organisasi), ketajaman strategi bisnis, dan pendekatan berbasis data. Semuanya saya dokumentasikan di sini agar mudah diperbarui seiring waktu."
  ],

  // Tautan Sosial & Kontak (ubah '#' atau placeholder dengan link asli kamu)
  links: {
    linkedin: "https://www.linkedin.com/in/raffi-akbar-suleman/",
    github: "https://github.com/USERNAME_KAMU",   // Ganti USERNAME_KAMU
    email: "mailto:email.kamu@domain.com",         // Ganti dengan email kamu
    emailDisplay: "email.kamu@domain.com",
    cvUrl: ""                                      // Opsional: isi URL PDF CV jika ada
  },

  // Highlight singkat di halaman beranda (maks. 3 item agar tetap tenang & ringkas)
  highlights: [
    {
      label: "Fokus Studi",
      value: "Manajemen & Analitika",
      note: "Strategi, Keuangan, Data & Operasi"
    },
    {
      label: "Subjek Belajar",
      value: "8 Topik Utama",
      note: "Terstruktur di halaman Learning"
    },
    {
      label: "Format Situs",
      value: "GitHub Pages",
      note: "Mudah diubah lewat folder data/"
    }
  ],

  // Pengalaman Kerja / Organisasi (salin langsung dari LinkedIn kamu)
  experience: [
    {
      period: "Tahun – Sekarang",
      role: "Posisi / Peran Saat Ini",
      organization: "Nama Perusahaan atau Organisasi",
      location: "Kota, Indonesia",
      description: "Tuliskan ringkasan singkat tanggung jawab, proyek utama, atau kontribusi kamu di posisi ini. Edit langsung melalui file data/profile.js."
    },
    {
      period: "Tahun – Tahun",
      role: "Pengalaman Sebelumnya / Organisasi",
      organization: "Nama Instansi / Komunitas",
      location: "Kota, Indonesia",
      description: "Tambahkan pengalaman magang, organisasi kampus, proyek freelance, atau pencapaian yang relevan."
    }
  ],

  // Riwayat Pendidikan (salin langsung dari LinkedIn kamu)
  education: [
    {
      period: "Tahun – Tahun",
      degree: "Program Studi / Gelar",
      institution: "Nama Universitas / Institusi",
      focus: "Konsentrasi Manajemen, Bisnis, atau bidang terkait."
    }
  ],

  // Keahlian & Minat (kelompok sederhana tanpa berlebihan)
  skills: [
    {
      group: "Bisnis & Strategi",
      items: [
        "Perilaku Konsumen",
        "Perencanaan Strategik",
        "Analisis Keuangan",
        "Manajemen Perubahan"
      ]
    },
    {
      group: "Data & Teknologi",
      items: [
        "Statistik Bisnis",
        "Analitika Data",
        "Visualisasi Data",
        "AI untuk Bisnis",
        "Sistem Informasi Manajemen"
      ]
    },
    {
      group: "Operasional & Tools",
      items: [
        "Manajemen Rantai Pasok",
        "Microsoft Excel",
        "SQL / Python (Dasar)",
        "Dashboard Reporting"
      ]
    }
  ],

  // Catatan footer
  footerNote: "Dibuat dengan tenang menggunakan HTML, CSS, dan JavaScript statis — siap dikelola lewat GitHub."
};
