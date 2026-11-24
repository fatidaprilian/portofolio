export const copy = {
  id: {
    skip: 'Lewati ke konten utama',
    issue: 'Portofolio Proyek',
    eyebrow: 'Web & Systems Engineer',
    coverHeadline: ['Farid Eka;', 'Software & Systems Engineer'],
    coverBody:
      'Software engineer yang berfokus membangun sistem web skala produksi, integrasi backend yang kokoh, dan perangkat rekayasa AI.',
    ctaView: 'Lihat Proyek',
    ctaContact: 'Hubungi',
    ctaDownloadCv: 'Unduh CV Lengkap',

    homeLabel: 'Beranda',
    aboutLabel: 'Tentang',
    worksLabel: 'Proyek',
    skillsLabel: 'Keahlian',
    experienceLabel: 'Pengalaman',
    contactLabel: 'Kontak',

    navAriaLabel: 'Navigasi utama',
    navOpenMenu: 'Buka menu navigasi',
    navCloseMenu: 'Tutup menu navigasi',
    openCmdPaletteAria: 'Buka menu cepat',
    switchLangAria: 'Ganti bahasa ke Inggris',
    brandHomeAria: 'Beranda Farid Eka Aprilian',
    themeActiveAnnouncement: 'Tema {theme} aktif',
    chapterRailAria: 'Progres bagian halaman',

    availabilityStatus: 'Terbuka untuk diskusi proyek baru & peluang kerja',
    viewModeList: 'Tampilan Daftar',
    viewModeGrid: 'Tampilan Kisi',
    cmdPrompt: 'Cari proyek, keahlian, atau halaman...',
    cmdBadge: 'Menu Cepat',
    cmdCopyEmail: 'Salin Email',
    cmdMeeting: 'Jadwalkan Panggilan (Google Meet)',
    cmdMeetingSub: 'Diskusi teknis 30 menit',
    cmdDownloadResume: 'Unduh CV (PDF)',
    cmdResumeSub: 'Dokumen PDF',
    cmdToggleTheme: 'Ganti Tema (Terang / Gelap)',
    cmdThemeCurrentPrefix: 'Saat ini:',
    cmdToggleLang: 'Ganti Bahasa (ID / EN)',
    cmdCopied: 'Tersalin!',
    cmdKeyNavigate: 'Navigasi',
    cmdKeySelect: 'Pilih',
    cmdKeyClose: 'Tutup',
    cmdCloseAria: 'Tutup menu cepat',
    cmdGroupNav: 'Navigasi',
    cmdGroupProjects: 'Proyek',
    cmdGroupActions: 'Aksi',
    cmdEmpty: 'Tidak ada hasil yang cocok.',

    quickStatsRole: 'Full-Stack & Systems Engineer',

    aboutTitle: 'Latar Belakang & Prinsip Rekayasa',
    aboutBodyP1:
      'Saya seorang software engineer dari Depok/Jakarta. Keseharian saya banyak berkutat dengan perancangan arsitektur backend, optimasi database, integrasi sistem pihak ketiga (seperti ERP dan webhook), hingga pembuatan antarmuka web yang bersih dan responsif.',
    aboutBodyP2:
      'Saya juga mengembangkan paket open-source @ryuenn3123/agentic-senior-core yang digunakan oleh komunitas pengembang AI coding. Bagi saya, kode yang baik adalah kode yang sederhana, mudah dirawat tim, dan benar-benar menyelesaikan masalah nyata.',
    aboutPullQuote: '“Kode terbaik adalah yang sederhana, mudah dipahami rekan tim, dan tidak berlebihan.”',

    highlightsTitle: 'Sekilas Profil',
    highlights: [
      { label: 'Domisili', value: 'Depok / Jakarta, Indonesia' },
      { label: 'Pendidikan', value: 'S1 Teknologi Informasi — UBSI Depok (IPK 3.98)' },
      { label: 'Fokus Utama', value: 'Full-Stack Web, Distributed Backend & AI Tooling' },
      { label: 'Sumber Terbuka', value: 'Pembuat @ryuenn3123/agentic-senior-core' }
    ],

    worksTitle: 'Proyek Pilihan',
    worksMeta: 'Portofolio Proyek',
    ctaDetails: 'Lihat Detail Proyek',
    worksViewDetailsAria: 'Lihat detail proyek',
    worksMoreReposBadge: '20+ Repositori',
    worksMoreTagGit: 'Repositori Git',
    worksMoreTagOss: 'Sumber Terbuka',
    moreProjectsTitle: 'Lihat Proyek Lainnya di GitHub',
    moreProjectsSubtitle: 'Eksplorasi eksperimen kode, skrip otomasi, pustaka, dan modul sumber terbuka lainnya di profil GitHub saya.',
    moreProjectsCta: 'Buka Repositori GitHub',
    moreProjectsTag: 'Lainnya di GitHub',
    moreProjectsRole: 'Repositori & Eksplorasi Kode',
    moreProjectsListMeta: 'github.com/fatidaprilian • 20+ Repositori Publik & Eksperimen',
    moreProjectsPreviewSub: '20+ Repositori & Riset Terbuka ↗',

    skillsTitle: 'Teknologi & Peralatan yang Biasa Saya Gunakan',
    skillsMeta: 'Stack & Keahlian',
    skillsSub: 'Keahlian & Bidang Utama',
    skillsItems: [
      {
        id: 'ai-agentic',
        category: 'Arsitektur AI & Perkakas Agen',
        title: 'Perkakas AI & Plugin Multi-Host',
        description:
          'Merancang arsitektur plugin multi-host, protokol pemanggilan alat, serta pagar pengaman rekayasa agar LLM tidak membangun berlebih dan menghemat konsumsi token.',
        badge: '@ryuenn3123/agentic-senior-core'
      },
      {
        id: 'backend-distributed',
        category: 'Backend & Sistem Data',
        title: 'Backend Terdistribusi & Integrasi ERP',
        description:
          'Membangun API berskala produksi dengan batasan layanan yang bersih, transaksi basis data atomik, serta integrasi webhook pihak ketiga seperti Accurate ERP.',
        badge: 'Skala Produksi'
      },
      {
        id: 'frontend-craft',
        category: 'Rekayasa Antarmuka & Frontend',
        title: 'Frontend Modern & Desain Responsif',
        description:
          'Membangun antarmuka web yang cepat, mudah digunakan, dan ramah aksesibilitas dengan mikro-interaksi halus serta sistem token warna yang konsisten.',
        badge: 'Standar WCAG AA'
      },
      {
        id: 'systems-kernel',
        category: 'Sistem & Jaringan',
        title: 'Sistem & Daemon Jaringan Tertanam',
        description:
          'Mengembangkan daemon biner ringan menggunakan Go untuk manajemen lebar pita OpenWrt tertanam, mitigasi bufferbloat, dan kendali lalu lintas jaringan.',
        badge: 'Latensi Rendah'
      }
    ],

    experienceTitle: 'Riwayat Pengalaman & Studi',
    experienceMeta: 'Pengalaman Karir',
    experienceSub: 'Perjalanan Karir & Profesional',
    educationTitle: 'Pendidikan Formal',
    certificationsTitle: 'Sertifikasi & Lisensi',

    contactTitle: 'Tertarik Bekerja Sama? Mari Berdiskusi.',
    contactMeta: 'Kontak & Diskusi',
    contactHeading1: 'Mari Mulai Diskusi',
    contactHeading2: 'Untuk Proyek Anda;',
    contactMeetingSub: '30 menit diskusi teknis',
    contactBody:
      'Saya selalu terbuka untuk diskusi proyek baru, kolaborasi teknis, atau peluang kerja penuh waktu. Silakan kirim pesan melalui formulir atau hubungi langsung lewat email dan LinkedIn.',
    contactLocation: 'Jakarta, Indonesia (WIB / UTC+7)',
    contactStatusOnline: 'Aktif',
    contactGithubLabel: 'Profil GitHub (@fatidaprilian)',
    contactLinkedinLabel: 'Profil LinkedIn (farid-aprilian)',
    contactCopyEmailAction: 'Salin Email',
    contactEmailCopied: 'Tersalin!',
    contactValidationError: 'Mohon lengkapi nama, alamat email yang valid, dan pesan Anda.',
    contactFieldRequired: 'Bagian ini wajib diisi.',
    contactEmailInvalid: 'Format alamat email belum valid.',
    sendEmail: 'Kirim Email',

    drawerYear: 'Tahun',
    drawerRole: 'Peran',
    drawerCaseStudyTitle: 'Studi Kasus',
    drawerConstraint: 'Tantangan & Batasan',
    drawerDecision: 'Keputusan Rekayasa',
    drawerOutcome: 'Hasil Akhir',
    drawerLiveSite: 'Buka Situs',
    drawerViewSource: 'Lihat Kode Sumber',
    drawerCloseAria: 'Tutup detail proyek',

    backToTop: 'Kembali ke atas',
    footerBackToTopAria: 'Kembali ke atas halaman',
    footerLeft: 'Farid Eka Aprilian • Portofolio',
    footerBadgeTitle: 'Magang AI FlyRank',
    footerBadgeSub: 'Kredensial terverifikasi',
    footerBadgeVerify: 'Verifikasi',
    footerBadgeAria: 'Verifikasi kredensial Magang AI FlyRank Farid Eka Aprilian nomor FR-D1-FBE8F-0F92A',
    verifyCredentialLabel: 'Verifikasi Kredensial',
    verifyRoleAria: 'Verifikasi kredensial',
    themeLabels: { auto: 'Otomatis', light: 'Terang', dark: 'Gelap' },

    formTitle: 'Kirim Pesan Langsung',
    formName: 'Nama Lengkap',
    formEmail: 'Alamat Email',
    formMessage: 'Pesan Anda',
    formSend: 'Kirim Pesan',
    formSending: 'Mengirim...',
    formSuccess: 'Pesan berhasil terkirim. Terima kasih.',
    formMailtoNotice: 'Membuka aplikasi email untuk mengirim pesan Anda...',
    formError: 'Gagal mengirim pesan ke server. Silakan coba lagi atau kirim email langsung.'
  },
  en: {
    skip: 'Skip to main content',
    issue: 'Selected Works',
    eyebrow: 'Web & Systems Engineer',
    coverHeadline: ['Farid Eka;', 'Software & Systems Engineer'],
    coverBody:
      'Software engineer focused on building production-grade web systems, resilient backend integrations, and AI architecture tooling.',
    ctaView: 'View Projects',
    ctaContact: 'Contact',
    ctaDownloadCv: 'Download Full CV',

    homeLabel: 'Home',
    aboutLabel: 'About',
    worksLabel: 'Projects',
    skillsLabel: 'Skills',
    experienceLabel: 'Experience',
    contactLabel: 'Contact',

    navAriaLabel: 'Main Navigation',
    navOpenMenu: 'Open navigation menu',
    navCloseMenu: 'Close navigation menu',
    openCmdPaletteAria: 'Open quick menu',
    switchLangAria: 'Switch language to Indonesian',
    brandHomeAria: 'Farid Eka Aprilian Home',
    themeActiveAnnouncement: '{theme} theme active',
    chapterRailAria: 'Page section progress',

    availabilityStatus: 'Open for project discussions & engineering roles',
    viewModeList: 'List View',
    viewModeGrid: 'Grid View',
    cmdPrompt: 'Search projects, skills, or pages...',
    cmdBadge: 'Quick Menu',
    cmdCopyEmail: 'Copy Email',
    cmdMeeting: 'Schedule Call (Google Meet)',
    cmdMeetingSub: '30 min technical discussion',
    cmdDownloadResume: 'Download CV (PDF)',
    cmdResumeSub: 'PDF Document',
    cmdToggleTheme: 'Toggle Theme (Light / Dark)',
    cmdThemeCurrentPrefix: 'Current:',
    cmdToggleLang: 'Switch Language (ID / EN)',
    cmdCopied: 'Copied!',
    cmdKeyNavigate: 'Navigate',
    cmdKeySelect: 'Select',
    cmdKeyClose: 'Close',
    cmdCloseAria: 'Close navigator',
    cmdGroupNav: 'Navigation',
    cmdGroupProjects: 'Projects',
    cmdGroupActions: 'Actions',
    cmdEmpty: 'No matching results found.',

    quickStatsRole: 'Full-Stack & Systems Engineer',

    aboutTitle: 'Background & Engineering Principles',
    aboutBodyP1:
      'I am a software engineer based in Depok/Jakarta. Most of my daily work involves designing backend architectures, database modeling, enterprise webhook integrations (such as ERP workflows), and building clean, responsive user interfaces.',
    aboutBodyP2:
      'I also author the open-source package @ryuenn3123/agentic-senior-core adopted across AI coding tools. I believe good engineering is simple, easy for teams to maintain, and strictly focused on solving real problems.',
    aboutPullQuote: '“The best code is simple, clear to the team, and free of unnecessary complexity.”',

    highlightsTitle: 'Quick Profile',
    highlights: [
      { label: 'Location', value: 'Depok / Jakarta, Indonesia' },
      { label: 'Education', value: 'B.S. Information Technology — UBSI Depok (GPA 3.98)' },
      { label: 'Core Focus', value: 'Full-Stack Web, Distributed Backend & AI Tooling' },
      { label: 'Open Source', value: 'Author @ryuenn3123/agentic-senior-core' }
    ],

    worksTitle: 'Selected Projects',
    worksMeta: 'Featured Works',
    ctaDetails: 'View Project Details',
    worksViewDetailsAria: 'View details for',
    worksMoreReposBadge: '20+ Repos',
    worksMoreTagGit: 'Git Repositories',
    worksMoreTagOss: 'Open Source',
    moreProjectsTitle: 'Explore More Projects on GitHub',
    moreProjectsSubtitle: 'Explore open-source experiments, automation scripts, libraries, and utilities on my GitHub profile.',
    moreProjectsCta: 'Open GitHub Repositories',
    moreProjectsTag: 'More on GitHub',
    moreProjectsRole: 'Open-Source & Code Sandbox',
    moreProjectsListMeta: 'github.com/fatidaprilian • 20+ Public Repositories & Experiments',
    moreProjectsPreviewSub: '20+ Public Repositories & Experiments ↗',

    skillsTitle: 'Technologies & Tools I Use',
    skillsMeta: 'Stack & Capabilities',
    skillsSub: 'Core Capabilities & Domains',
    skillsItems: [
      {
        id: 'ai-agentic',
        category: 'AI Architecture & Agentic Tooling',
        title: 'AI Tooling & Multi-Host Plugins',
        description:
          'Designing multi-host plugin architectures, tool-calling protocols, and engineering guardrails that prevent LLMs from over-building and optimize token consumption.',
        badge: '@ryuenn3123/agentic-senior-core'
      },
      {
        id: 'backend-distributed',
        category: 'Backend & Data Systems',
        title: 'Distributed Backend & ERP Integration',
        description:
          'Building production-grade APIs with clean service boundaries, atomic database transactions, and reliable third-party webhook integrations (such as Accurate ERP).',
        badge: 'Production-Grade'
      },
      {
        id: 'frontend-craft',
        category: 'Frontend & Interface Engineering',
        title: 'Modern Frontend & Responsive Design',
        description:
          'Crafting fast, user-friendly, and accessible web interfaces with smooth micro-interactions and consistent design token systems.',
        badge: 'WCAG AA Compliant'
      },
      {
        id: 'systems-kernel',
        category: 'Systems & Networking',
        title: 'Systems & Embedded Network Daemons',
        description:
          'Developing lightweight Go binary daemons for embedded OpenWrt bandwidth management, bufferbloat mitigation, and network traffic shaping.',
        badge: 'Low-Latency'
      }
    ],

    experienceTitle: 'Work History & Education',
    experienceMeta: 'Career Timeline',
    experienceSub: 'Career & Professional Journey',
    educationTitle: 'Formal Education',
    certificationsTitle: 'Certifications & Licenses',

    contactTitle: 'Interested in Collaborating? Let\'s Talk.',
    contactMeta: 'Get in Touch',
    contactHeading1: 'Let\'s Discuss',
    contactHeading2: 'Your Next Project;',
    contactMeetingSub: '30 min technical consultation',
    contactBody:
      'I am always open to discussing new software projects, technical collaborations, or full-time opportunities. Feel free to send a message via the form or reach out directly on email or LinkedIn.',
    contactLocation: 'Jakarta, Indonesia (WIB / UTC+7)',
    contactStatusOnline: 'Online',
    contactGithubLabel: 'GitHub Profile (@fatidaprilian)',
    contactLinkedinLabel: 'LinkedIn Profile (farid-aprilian)',
    contactCopyEmailAction: 'Copy Email',
    contactEmailCopied: 'Copied!',
    contactValidationError: 'Please complete your name, a valid email address, and your message.',
    contactFieldRequired: 'This field is required.',
    contactEmailInvalid: 'Please enter a valid email address.',
    sendEmail: 'Send Email',

    drawerYear: 'Year',
    drawerRole: 'Role',
    drawerCaseStudyTitle: 'Case Study',
    drawerConstraint: 'The Constraint',
    drawerDecision: 'The Decision',
    drawerOutcome: 'The Outcome',
    drawerLiveSite: 'Live Site',
    drawerViewSource: 'View Source',
    drawerCloseAria: 'Close project details',

    backToTop: 'Back to top',
    footerBackToTopAria: 'Scroll back to top',
    footerLeft: 'Farid Eka Aprilian • Portfolio',
    footerBadgeTitle: 'FlyRank AI Internship',
    footerBadgeSub: 'Verified credential',
    footerBadgeVerify: 'Verify',
    footerBadgeAria: 'Verify Farid Eka Aprilian FlyRank AI Internship credential FR-D1-FBE8F-0F92A',
    verifyCredentialLabel: 'Verify Credential',
    verifyRoleAria: 'Verify credential',
    themeLabels: { auto: 'Auto', light: 'Light', dark: 'Dark' },

    formTitle: 'Send Direct Message',
    formName: 'Full Name',
    formEmail: 'Email Address',
    formMessage: 'Your Message',
    formSend: 'Send Message',
    formSending: 'Sending...',
    formSuccess: 'Message sent successfully. Thank you.',
    formMailtoNotice: 'Opening email client to send your message...',
    formError: 'Failed to send message to the server. Please try again or email directly.'
  }
}
