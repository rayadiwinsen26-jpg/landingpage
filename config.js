/**
 * ============================================================================
 * PUSAT PENGATURAN LANDING PAGE (config.js)
 * ============================================================================
 * Ubah teks, warna, gambar, video, dan tujuan penyimpanan form cukup di file ini!
 * Tips:
 * - Ubah hanya teks di dalam tanda kutip "..." atau '...'
 * - Simpan file (Ctrl + S), lalu refresh browser untuk melihat hasilnya.
 * - Untuk mengganti gambar, taruh gambar di folder "assets/", lalu tulis
 *   lokasinya, contoh: "assets/foto-saya.jpg". Jika dikosongkan (""),
 *   halaman akan menampilkan ilustrasi/placeholder otomatis yang rapi.
 * ============================================================================
 */

window.LANDING_CONFIG = {
  // 1. PENGATURAN UMUM & WARNA BRAND
  brand: {
    pageTitle: "Program Public Speaking Terbaik | Daftar Sekarang",
    name: "Akademi Bicara Hebat",
    shortName: "ABH Learning Centre",
    tagline: "THE NO.1 PUBLIC SPEAKING PROGRAM FOR KIDS & TEENS",
    ageBadge: "USIA 8-19 TAHUN",
    whatsappNumber: "6281234567890", // Format internasional tanpa + dan tanpa spasi (contoh: 6281234567890)
    whatsappDisplay: "0812 3456 7890",
    whatsappGreeting: "Halo Admin, saya ingin bertanya tentang program Public Speaking.",
    phoneDisplay: "(021) 555-0199",
    copyrightText: "Copyright © 2026 Akademi Bicara Hebat. All Rights Reserved.",
    privacyNote: "We respect your email privacy.",
    logoUrl: "", // Contoh: "assets/logo.png" (kosongkan untuk memakai badge logo bawaan)
  },

  // Pengaturan warna tema (gunakan kode warna HEX)
  theme: {
    primaryRed: "#ae0001",      // Merah gelap tombol form LANJUTKAN & aksen utama
    ctaRed: "#e63946",          // Merah cerah tombol CTA
    ctaYellow: "#FFCB04",       // Kuning tombol CTA
    ctaGreen: "#629A41",        // Hijau tombol CTA
    ctaCyan: "#0099CC",         // Biru/Cyan tombol CTA bonus
    heroBannerStart: "#ff512f", // Gradasi awal banner hero
    heroBannerEnd: "#dd2476",   // Gradasi akhir banner hero (atau ubah ke "#e63946" agar oranye-merah)
    formBgGray: "#EEEEEE",      // Warna latar section #form-abu
  },

  // 2. BAGIAN HERO (ATAS) & MASALAH AUDIENS
  hero: {
    headline: "PERNAHKAH ANDA KHAWATIR ANAK KURANG PERCAYA DIRI SAAT BERBICARA?",
    // Jika Anda sudah punya gambar banner sendiri, isi path-nya di bannerImageUrl (contoh: "assets/banner-hero.jpg").
    // Jika dikosongkan (""), banner promosi modern akan dibuat otomatis dari teks di bawah ini!
    bannerImageUrl: "",
    bannerSubLabel: "PROGRAM UNGGULAN",
    bannerTitle: "SCHOOL OF PUBLIC SPEAKING",
    bannerCities: [
      "Jakarta", "Tangerang", "Bekasi", "Bandung", "Semarang",
      "Yogyakarta", "Surabaya", "Medan", "Palembang", "Makassar", "Bali", "Online Class"
    ],

    introHeading: "Mari Tumbuhkan Rasa Percaya Diri Anak, Dengan Satu Langkah Kecil Hari Ini!",
    introParagraphs: [
      "Anak sebenarnya punya banyak cerita, ide, dan pendapat yang luar biasa.",
      "Namun terkadang, mereka masih ragu untuk mengungkapkannya di depan banyak orang:",
      "• Malu saat diminta maju ke depan kelas",
      "• Gugup ketika harus presentasi di sekolah",
      "• Takut salah bicara atau takut ditertawakan teman",
      "• Lebih memilih diam padahal tahu jawabannya",
      "Jika kondisi ini dibiarkan, anak bisa terbiasa menahan diri dan melewatkan banyak kesempatan emas.",
      "Kabar baiknya, kemampuan berbicara di depan umum bisa dilatih dengan metode yang menyenangkan!"
    ],
    sessionInfoTitle: "Sesi Perkenalan & Trial Class :",
    sessionInfoDetail: "Sabtu, 10.00 - 12.00 WIB (Dibimbing langsung oleh Trainer Berpengalaman)",
    ctaText: "DAFTAR DISINI", // Klik tombol ini akan langsung meluncur ke #form-abu
  },

  // 3. BAGIAN VIDEO PROFIL & ALASAN MENGAPA PENTING
  videoSection: {
    youtubeUrlOrId: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", // Ganti dengan link YouTube Anda, atau kosongkan "" untuk menyembunyikan video
    showVideo: true,
    heading: "Mengapa Kemampuan Public Speaking Perlu Dilatih Sejak Dini?",
    paragraphs: [
      "Kepercayaan diri dan kemampuan berkomunikasi bukan sekadar nilai tambah, melainkan bekal utama masa depan anak.",
      "Saat anak terbiasa menyusun gagasan dan berbicara dengan jelas, mereka akan lebih siap menghadapi presentasi sekolah, aktif berorganisasi, lolos wawancara beasiswa, hingga menjadi pemimpin di masa depan.",
      "Di kelas ini, anak belajar melalui praktik langsung di suasana yang suportif sehingga rasa gugup perlahan berubah menjadi keberanian."
    ],
    posterImageUrl: "", // Opsional: "assets/poster-program.jpg"
    posterCaptionTitle: "BUKAN SEKADAR TEORI, TAPI PRAKTIK LANGSUNG!",
    posterCaptionSubtitle: "Membantu ratusan peserta tampil lebih berani, terstruktur, dan ekspresif.",
    ctaText: "DAFTAR DISINI",
  },

  // 4. BAGIAN KURIKULUM / 6 SKILL YANG DIPELAJARI
  skillsSection: {
    heading: "6 SKILL YANG AKAN DIPELAJARI DI PROGRAM PUBLIC SPEAKING KAMI",
    galleryImages: [
      // Taruh maksimal 2 foto kegiatan kelas di sini, atau kosongkan "" untuk tampilkan ilustrasi bawaan
      "",
      ""
    ],
    items: [
      {
        title: "The Art of Public Speaking",
        description: "Melatih postur, kontak mata, ekspresi wajah, dan gestur tubuh yang meyakinkan saat tampil.",
        color: "#e62129"
      },
      {
        title: "Speaking with Impact",
        description: "Menyusun pembukaan yang memikat dan membawakan presentasi dengan vokal yang bertenaga.",
        color: "#0e86d4"
      },
      {
        title: "Stage Time & Confidence",
        description: "Mengatasi demam panggung serta mempelajari gaya pembicara yang memotivasi.",
        color: "#f5a623"
      },
      {
        title: "Captive Your Audience",
        description: "Teknik berinteraksi agar audiens tetap fokus, antusias, dan mendengarkan hingga akhir.",
        color: "#629A41"
      },
      {
        title: "Inspiring Story Telling",
        description: "Merangkai cerita yang hidup, runtut, dan menyentuh emosi pendengar.",
        color: "#f2711c"
      },
      {
        title: "Educating Through Stories",
        description: "Menyampaikan pesan edukatif dan ide kompleks secara sederhana lewat kisah.",
        color: "#00a8cc"
      }
    ],
    ctaText: "DAFTAR DISINI",
  },

  // 5. BAGIAN MANFAAT PROGRAM
  benefitsSection: {
    heading: "APA YANG PESERTA DAPATKAN DI PROGRAM INI?",
    bannerTagline: "BELAJAR SERU, PERCAYA DIRI, RAIH PRESTASI!",
    bannerSubtext: "Kelas Interaktif • Praktik Panggung • Feedback Personal",
    items: [
      { title: "Kelas Reguler Interaktif", detail: "Tersedia pilihan kelas tatap muka (Onsite) maupun kelas Live Online." },
      { title: "Kurikulum Berbasis Pengalaman (Experiential Learning)", detail: "80% praktik berbicara dan simulasi panggung, 20% konsep inti." },
      { title: "Metode Belajar Fun & Engaging", detail: "Games komunikasi, role-play, dan tantangan kreatif di setiap pertemuan." },
      { title: "Didampingi Trainer Sabar & Terlatih", detail: "Pembelajaran dalam kelompok kecil agar setiap anak mendapat perhatian." },
      { title: "Progress Report & Feedback", detail: "Orang tua mendapatkan laporan perkembangan komunikasi anak secara berkala." },
      { title: "Graduation Showcase", detail: "Panggung apresiasi di akhir program agar anak tampil di hadapan orang tua." },
      { title: "Parent - Trainer Sharing Session", detail: "Diskusi bersama trainer untuk mendukung kebiasaan komunikasi anak di rumah." },
      { title: "3 Pilar Pembelajaran", detail: "Confidence (Percaya Diri), Champion (Bermental Juara), dan Community (Lingkungan Positif)." }
    ]
  },

  // 6. BAGIAN TESTIMONI
  testimonialsSection: {
    heading: "SIMAK APA KATA MEREKA YANG SUDAH MENGIKUTI KELAS INI!",
    items: [
      {
        name: "RUTH GRACIA (16 th)",
        quote: "Dulu aku sering gemetar tiap ditunjuk presentasi di kelas. Setelah ikut kelas ini dan rutin latihan di panggung kecil bersama trainer, sekarang aku jauh lebih tenang, suaraku lebih jelas, bahkan terpilih menjadi MC acara sekolah!",
        color: "#ae0001",
        avatarUrl: "" // Opsional: "assets/testi-1.jpg"
      },
      {
        name: "RICHEY AUSTIN (13 th)",
        quote: "Suasana belajarnya seru banget dan trainer-nya suportif. Teman-teman di kelas juga saling menyemangati. Sekarang aku jadi lebih berani berpendapat dan nggak takut lagi kalau harus berbicara di depan banyak orang.",
        color: "#0e86d4",
        avatarUrl: ""
      },
      {
        name: "MALIKA AINA (15 th)",
        quote: "Sebelumnya aku benar-benar demam panggung. Setelah ikut program ini terasa banget perubahannya. Aku jadi paham cara menyusun materi presentasi dan teknik storytelling yang bikin orang betah mendengarkan.",
        color: "#f5a623",
        avatarUrl: ""
      },
      {
        name: "MICHELLE ELLAINE (17 th)",
        quote: "Menurutku skill public speaking itu kepake banget buat sekolah maupun lomba. Di sini aku nggak cuma belajar ngomong, tapi juga belajar percaya sama diri sendiri dan mengolah rasa gugup jadi energi positif.",
        color: "#629A41",
        avatarUrl: ""
      }
    ],
    closingPrompt: "Sudah siap melihat perubahan positif seperti mereka?",
    ctaText: "DAFTAR DISINI",
  },

  // 7. BAGIAN BONUS SPESIAL
  bonusSection: {
    heading: "BONUS SPESIAL UNTUK ANDA YANG MENDAFTAR HARI INI!",
    items: [
      {
        title: "E-Book Panduan Percaya Diri",
        valueText: "Senilai Rp 200.000",
        description: "Berisi latihan praktis 5 menit sehari untuk melatih intonasi dan keberanian berbicara.",
        imageUrl: "", // Opsional: "assets/bonus-1.png"
        iconType: "book"
      },
      {
        title: "Tes Gaya Komunikasi & Kepribadian",
        valueText: "Senilai Rp 350.000",
        description: "Analisa karakter komunikasi peserta agar metode latihan lebih tepat sasaran.",
        imageUrl: "", // Opsional: "assets/bonus-2.png"
        iconType: "bulb"
      }
    ],
    ctaText: "DAFTAR DISINI & DAPATKAN SEMUA BONUS INI SEKARANG JUGA!",
  },

  // 8. BAGIAN FORM PENDAFTARAN (#form-abu)
  formSection: {
    heading: "Tempat Terbatas!",
    subheading: "Silakan isi data diri Anda, sebelum melanjutkan",
    preSubmitQuestion: "Apakah Anda siap membantu anak tampil lebih percaya diri?",
    submitButtonText: "LANJUTKAN",
    securityNote: "Informasi Anda terjamin 100% aman.",
    programName: "Public Speaking Program", // Nilai tersembunyi untuk mencatat asal landing page di Google Sheets

    fields: {
      fullNameLabel: "Nama Lengkap (wajib diisi)",
      fullNamePlaceholder: "Contoh: Budi Setiawan",
      whatsappLabel: "No. WhatsApp Aktif (wajib diisi)",
      whatsappPlaceholder: "+6281234567890",
      whatsappHelper: "contoh: +628123456789 (ganti angka 0 di depan dengan +62, wajib terhubung ke WhatsApp)",
      emailLabel: "Email (wajib diisi)",
      emailPlaceholder: "budi@gmail.com",
      sourceLabel: "Tahu info ini dari mana?",
      sourceOptions: [
        "Instagram",
        "TikTok",
        "Facebook / Iklan",
        "Google",
        "WhatsApp",
        "Teman / Keluarga",
        "Lainnya"
      ],
      notesLabel: "Usia Anak / Catatan Tambahan (opsional)",
      notesPlaceholder: "Contoh: Usia 12 tahun, ingin ikut kelas Sabtu"
    },

    successTitle: "Pendaftaran Berhasil Dikirim!",
    successMessage: "Terima kasih! Data Anda telah kami terima. Tim kami akan segera menghubungi Anda melalui WhatsApp untuk informasi jadwal sesi perkenalan.",
  },

  // 9. PENGATURAN PENYIMPANAN DATA FORM (DATABASE)
  formBackend: {
    /**
     * PILIH MODE PENYIMPANAN:
     * - "demo"          : Menyimpan sementara di browser (untuk tes sebelum online).
     * - "google_sheets" : Menyimpan permanen ke Google Sheets Anda (GRATIS & direkomendasikan!).
     * - "formspree"     : Mengirim ke dashboard Formspree & email Anda.
     * - "web3forms"     : Mengirim langsung ke email Anda via Web3Forms.
     */
    mode: "demo",

    // Isi URL Web App dari Google Apps Script jika mode = "google_sheets"
    // Contoh: "https://script.google.com/macros/s/AKfycbx.../exec"
    googleScriptUrl: "",

    // Isi URL Formspree jika mode = "formspree"
    // Contoh: "https://formspree.io/f/xabcdefg"
    formspreeUrl: "",

    // Isi Access Key Web3Forms jika mode = "web3forms"
    web3formsAccessKey: "",

    // Opsional: Setelah submit berhasil, munculkan tombol / otomatis arahkan ke WhatsApp admin
    showWhatsAppButtonAfterSubmit: true,
    autoRedirectToWhatsApp: false,
  }
};
