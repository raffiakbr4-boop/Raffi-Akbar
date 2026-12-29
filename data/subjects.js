/**
 * ============================================================
 * DATA LEARNING SUBJECT — 8 TOPIK PEMBELAJARAN
 * ============================================================
 * Ubah isi deskripsi, topik kunci, kerangka kerja, catatan,
 * status, atau referensi langsung di file ini.
 *
 * Tips: Kamu juga bisa menulis catatan langsung di browser pada
 * halaman learning.html, lalu klik tombol "Ekspor subjects.js"
 * untuk mengunduh file terbaru dan menimpanya di GitHub!
 *
 * Pilihan status yang direkomendasikan:
 * - "Dipahami"
 * - "Sedang Dipelajari"
 * - "Arsip Catatan"
 */

window.LEARNING_SUBJECTS = [
  {
    id: "perilaku-konsumen",
    number: "01",
    title: "Perilaku Konsumen",
    englishSubtitle: "Consumer Behavior",
    category: "Pasar & Keuangan",
    status: "Sedang Dipelajari",
    summary: "Memahami bagaimana individu dan kelompok memilih, membeli, menggunakan, serta mengevaluasi produk atau jasa untuk memenuhi kebutuhan maupun keinginannya.",
    keyTopics: [
      "Proses pengambilan keputusan pembelian (dari pengenalan kebutuhan hingga evaluasi pasca-beli)",
      "Faktor psikologis: motivasi, persepsi, pembelajaran, sikap, dan memori",
      "Faktor sosial & budaya: kelompok referensi, keluarga, kelas sosial, dan norma lokal",
      "Bias kognitif dan perilaku konsumen di era digital serta media sosial",
      "Loyalitas merek, kepuasan pelanggan, dan pembentukan kebiasaan konsumen"
    ],
    frameworks: [
      "Hierarki Kebutuhan Maslow",
      "Theory of Planned Behavior (TPB)",
      "Model AIDA & Customer Journey Map",
      "Stimulus-Organism-Response (S-O-R)"
    ],
    casePrompt: "Mengamati mengapa sebuah merek kopi lokal mampu menjaga pembelian berulang meskipun harganya lebih tinggi dibanding kompetitor di sekitar.",
    notes: "Tambahkan rangkuman kuliah, hasil observasi lapangan, atau studi kasus favorit kamu di sini.",
    references: [
      "Solomon, M. R. — Consumer Behavior: Buying, Having, and Being",
      "Kotler, P. & Keller, K. L. — Marketing Management",
      "Schiffman, L. G. & Wisenblit, J. — Consumer Behavior"
    ]
  },
  {
    id: "manajemen-strategik",
    number: "02",
    title: "Manajemen Strategik",
    englishSubtitle: "Strategic Management",
    category: "Strategi & Organisasi",
    status: "Sedang Dipelajari",
    summary: "Merumuskan, mengeksekusi, dan mengevaluasi keputusan jangka panjang yang membantu organisasi membangun keunggulan bersaing secara berkelanjutan.",
    keyTopics: [
      "Visi, misi, nilai inti, dan penentuan arah strategis organisasi",
      "Analisis lingkungan eksternal (makro & industri) serta kapabilitas internal",
      "Strategi tingkat korporat, unit bisnis, dan fungsional",
      "Implementasi strategi, alokasi sumber daya, dan penyelarasan budaya kerja",
      "Evaluasi kinerja strategis dan adaptasi menghadapi disrupsi pasar"
    ],
    frameworks: [
      "Porter's Five Forces & Generic Strategies",
      "SWOT & TOWS Matrix",
      "Analisis VRIO (Resource-Based View)",
      "Balanced Scorecard (BSC) & Blue Ocean Strategy"
    ],
    casePrompt: "Memetakan bagaimana perusahaan ritel tradisional dapat menyeimbangkan efisiensi toko fisik dengan investasi kanal digital tanpa kehilangan profitabilitas.",
    notes: "Ruang catatan untuk merangkum analisis industri, bedah kasus perusahaan, atau refleksi strategi.",
    references: [
      "David, F. R. & David, F. R. — Strategic Management: A Competitive Advantage Approach",
      "Porter, M. E. — Competitive Strategy",
      "Thompson, A. A. et al. — Crafting and Executing Strategy"
    ]
  },
  {
    id: "manajemen-keuangan",
    number: "03",
    title: "Manajemen Keuangan",
    englishSubtitle: "Financial Management",
    category: "Pasar & Keuangan",
    status: "Sedang Dipelajari",
    summary: "Mengelola perencanaan, perolehan, pengalokasian, dan pengendalian dana agar nilai perusahaan serta kesehatan arus kas terjaga dalam jangka pendek maupun panjang.",
    keyTopics: [
      "Konsep nilai waktu uang (Time Value of Money) dan valuasi dasar",
      "Pembacaan laporan keuangan serta analisis rasio likuiditas, solvabilitas, dan profitabilitas",
      "Keputusan penganggaran modal (Capital Budgeting) untuk proyek investasi",
      "Struktur modal, biaya modal (WACC), dan keseimbangan risiko terhadap imbal hasil",
      "Manajemen modal kerja (kas, piutang, persediaan, dan utang usaha)"
    ],
    frameworks: [
      "Net Present Value (NPV) & Internal Rate of Return (IRR)",
      "Payback Period & Profitability Index",
      "Capital Asset Pricing Model (CAPM)",
      "Analisis DuPont & Rasio Keuangan"
    ],
    casePrompt: "Mengevaluasi kelayakan ekspansi cabang baru dengan membandingkan arus kas terdiskonto (NPV) terhadap risiko keterlambatan balik modal.",
    notes: "Catat rumus penting, asumsi perhitungan, atau interpretasi rasio keuangan yang sering dipakai.",
    references: [
      "Brigham, E. F. & Houston, J. F. — Fundamentals of Financial Management",
      "Ross, S. A., Westerfield, R. W. & Jaffe, J. — Corporate Finance",
      "Brealey, R. A., Myers, S. C. & Allen, F. — Principles of Corporate Finance"
    ]
  },
  {
    id: "statistik-bisnis-analitika-data",
    number: "04",
    title: "Statistik Bisnis dan Analitika Data",
    englishSubtitle: "Business Statistics & Data Analytics",
    category: "Data & Teknologi",
    status: "Sedang Dipelajari",
    summary: "Menggunakan metode statistik untuk meringkas ketidakpastian, menguji asumsi bisnis, dan mengubah data mentah menjadi dasar pengambilan keputusan yang terukur.",
    keyTopics: [
      "Statistik deskriptif, ukuran pemusatan, penyebaran, dan deteksi pencilan (outlier)",
      "Probabilitas, distribusi normal, dan teknik sampling yang representatif",
      "Statistik inferensial: interval kepercayaan dan pengujian hipotesis (t-test, ANOVA, chi-square)",
      "Analisis korelasi, regresi linear sederhana dan berganda",
      "Interpretasi p-value, signifikansi statistik vs. relevansi praktis bisnis"
    ],
    frameworks: [
      "CRISP-DM (Cross-Industry Standard Process for Data Mining)",
      "Alur Hypothesis Testing (H0 vs H1)",
      "Model Regresi & Evaluasi R-squared / Residual",
      "Eksplorasi Data (EDA)"
    ],
    casePrompt: "Menguji apakah perbedaan strategi diskon akhir pekan menghasilkan peningkatan nilai transaksi rata-rata yang signifikan secara statistik.",
    notes: "Simpan catatan tentang asumsi uji statistik, potongan sintaks Excel/Python/R, atau kesalahan umum dalam membaca data.",
    references: [
      "Anderson, D. R. et al. — Statistics for Business & Economics",
      "Lind, D. A., Marchal, W. G. & Wathen, S. A. — Statistical Techniques in Business and Economics",
      "Wheelan, C. — Naked Statistics"
    ]
  },
  {
    id: "analitika-bisnis-ai-visualisasi-data",
    number: "05",
    title: "Analitika Bisnis, Artificial Intelligence dan Visualisasi Data",
    englishSubtitle: "Business Analytics, AI & Data Visualization",
    category: "Data & Teknologi",
    status: "Sedang Dipelajari",
    summary: "Menggabungkan analitika deskriptif hingga preskriptif, pemanfaatan kecerdasan buatan yang tepat guna, dan penyajian visual yang jernih agar wawasan mudah dipahami pemangku kepentingan.",
    keyTopics: [
      "Spektrum analitika: deskriptif, diagnostik, prediktif, dan preskriptif",
      "Konsep dasar machine learning untuk bisnis: klasifikasi, regresi, klasterisasi, dan peramalan",
      "Pemanfaatan AI generatif, otomasi alur kerja, serta kesadaran etika dan bias model",
      "Prinsip visualisasi data yang bersih, jujur, dan minim gangguan visual",
      "Data storytelling: merangkai metrik menjadi narasi dan rekomendasi aksi"
    ],
    frameworks: [
      "Gartner Analytics Ascendancy Model",
      "Framework Storytelling with Data (Context → Visual → Insight → Action)",
      "Human-in-the-Loop AI Governance",
      "Evaluasi Model Dasar (Precision, Recall, RMSE)"
    ],
    casePrompt: "Merancang ringkasan dashboard eksekutif satu halaman yang memadukan prediksi churn pelanggan dengan rekomendasi retensi yang dapat dieksekusi tim layanan.",
    notes: "Dokumentasikan eksperimen prompt, ide dashboard, prinsip pemilihan grafik, atau pelajaran etika AI di sini.",
    references: [
      "Knaflic, C. N. — Storytelling with Data",
      "Provost, F. & Fawcett, T. — Data Science for Business",
      "Sharda, R., Delen, D. & Turban, E. — Analytics, Data Science, & Artificial Intelligence"
    ]
  },
  {
    id: "manajemen-perubahan",
    number: "06",
    title: "Manajemen Perubahan",
    englishSubtitle: "Change Management",
    category: "Strategi & Organisasi",
    status: "Sedang Dipelajari",
    summary: "Membantu individu, tim, dan organisasi bertransisi dari kondisi saat ini menuju cara kerja baru dengan mengelola resistensi, komunikasi, dan kesiapan budaya secara manusiawi.",
    keyTopics: [
      "Pendorong perubahan internal dan eksternal (teknologi, regulasi, pasar)",
      "Psikologi resistensi terhadap perubahan dan cara mendengarkan kekhawatiran tim",
      "Peran kepemimpinan, sponsorship eksekutif, dan komunikasi transparan",
      "Desain pelatihan, dukungan adaptasi, serta penguatan kebiasaan baru",
      "Pengukuran adopsi perubahan agar transformasi tidak berhenti di tahap peluncuran"
    ],
    frameworks: [
      "Model 3 Tahap Kurt Lewin (Unfreeze – Change – Refreeze)",
      "Kotter's 8-Step Process for Leading Change",
      "Model ADKAR (Prosci)",
      "McKinsey 7-S Framework"
    ],
    casePrompt: "Menyusun rencana komunikasi dan pendampingan bertahap saat tim operasional beralih dari pencatatan manual menuju sistem digital terpadu.",
    notes: "Tulis pelajaran dari pengalaman tim, pola komunikasi yang berhasil, atau tantangan adopsi teknologi.",
    references: [
      "Kotter, J. P. — Leading Change",
      "Hiatt, J. — ADKAR: A Model for Change in Business, Government, and Our Community",
      "Cawsey, T. F., Deszca, G. & Ingols, C. — Organizational Change"
    ]
  },
  {
    id: "sistem-informasi-manajemen",
    number: "07",
    title: "Sistem Informasi Manajemen",
    englishSubtitle: "Management Information Systems",
    category: "Data & Teknologi",
    status: "Sedang Dipelajari",
    summary: "Menyelaraskan teknologi informasi, proses bisnis, data, dan manusia agar organisasi memiliki informasi yang akurat, tepat waktu, dan aman untuk mendukung operasional maupun strategi.",
    keyTopics: [
      "Komponen sistem informasi: manusia, proses, perangkat keras, perangkat lunak, dan data",
      "Integrasi sistem perusahaan: ERP, CRM, SCM, dan Business Intelligence (BI)",
      "Tata kelola TI, manajemen basis data, dan kualitas informasi",
      "Keamanan informasi, privasi data, serta manajemen risiko siber dasar",
      "Perencanaan investasi TI dan pengukuran nilai bisnis sistem informasi"
    ],
    frameworks: [
      "Piramida Sistem Informasi (TPS → MIS → DSS → ESS)",
      "IT Alignment & COBIT (Konsep Dasar)",
      "SDLC (System Development Life Cycle) & Agile",
      "CIA Triad (Confidentiality, Integrity, Availability)"
    ],
    casePrompt: "Menganalisis hambatan silo data antar divisi penjualan, gudang, dan keuangan, lalu memetakan prioritas integrasi sistem secara bertahap.",
    notes: "Catat alur arsitektur proses bisnis, istilah database/API yang sering muncul, atau rangkuman keamanan informasi.",
    references: [
      "Laudon, K. C. & Laudon, J. P. — Management Information Systems: Managing the Digital Firm",
      "O'Brien, J. A. & Marakas, G. M. — Management Information Systems",
      "Baltzan, P. — Business Driven Information Systems"
    ]
  },
  {
    id: "manajemen-rantai-pasok",
    number: "08",
    title: "Manajemen Rantai Pasok",
    englishSubtitle: "Supply Chain Management",
    category: "Operasional",
    status: "Sedang Dipelajari",
    summary: "Mengkoordinasikan aliran barang, informasi, dan dana dari pemasok bahan baku hingga ke tangan pelanggan akhir dengan menyeimbangkan biaya, kecepatan, kualitas, dan ketangguhan.",
    keyTopics: [
      "Struktur jaringan rantai pasok, pengadaan (sourcing), dan seleksi pemasok",
      "Peramalan permintaan dan perencanaan persediaan (safety stock, reorder point)",
      "Logistik, pergudangan, distribusi, serta pengelolaan lead time",
      "Fenomena Bullwhip Effect dan pentingnya berbagi informasi antar mitra",
      "Ketahanan (resilience) dan keberlanjutan (green supply chain)"
    ],
    frameworks: [
      "Model SCOR (Plan, Source, Make, Deliver, Return, Enable)",
      "Economic Order Quantity (EOQ) & Analisis ABC",
      "Push vs. Pull Strategy & Just-in-Time (JIT)",
      "Bullwhip Effect Mitigation"
    ],
    casePrompt: "Merancang strategi penyangga persediaan untuk produk musiman agar risiko kehabisan stok turun tanpa membengkakkan biaya simpan gudang.",
    notes: "Simpan catatan tentang perhitungan EOQ/ROP, studi gangguan logistik, atau prinsip negosiasi pemasok.",
    references: [
      "Chopra, S. & Meindl, P. — Supply Chain Management: Strategy, Planning, and Operation",
      "Heizer, J., Render, B. & Munson, C. — Operations Management",
      "Christopher, M. — Logistics & Supply Chain Management"
    ]
  }
];
