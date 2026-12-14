const projectSource = [
  {
    title: 'Jakarta Scooter Shop',
    year: '2026',
    id: 'jakarta-scooter-shop',
    type: 'featured',
    accent: 'clay',
    link: 'https://jakartascootershop.com',
    liveUrl: 'https://jakartascootershop.com',
    screenshot: '/vespasite.png',
    flagshipMetrics: {
      id: [
        { value: 'Real-Time', label: 'Integrasi Accurate ERP' },
        { value: 'Atomik', label: 'Reservasi Stok & Webhook' },
        { value: 'Midtrans', label: 'Kalkulasi Total di Server' }
      ],
      en: [
        { value: 'Real-Time', label: 'Accurate ERP Sync' },
        { value: 'Atomic', label: 'Stock Lock & Webhooks' },
        { value: 'Midtrans', label: 'Server-Side Order Total' }
      ]
    },
    role: {
      id: 'E-commerce Full-Stack & Integrasi ERP',
      en: 'Fullstack E-commerce & ERP Integration'
    },
    summary: {
      id: 'Platform e-commerce berbasis NestJS dan Next.js yang menyinkronkan stok dan harga secara real-time dengan Accurate ERP klien lewat reservasi atomik dan validasi webhook.',
      en: 'Built with NestJS and Next.js, synced stock and pricing in real time with client’s Accurate ERP using atomic reservations and webhook validation to prevent overselling.'
    },
    keyPoints: {
      id: [
        'Sinkronisasi real-time stok & harga dengan Accurate ERP',
        'Reservasi stok atomik & validasi webhook untuk mencegah overselling',
        'Integrasi Midtrans Snap dengan kalkulasi total order di server'
      ],
      en: [
        'Real-time stock & pricing sync with Accurate ERP',
        'Atomic stock reservation & webhook validation preventing overselling',
        'Integrated Midtrans Snap with server-side order total calculation'
      ]
    },
    caseStudy: {
      id: {
        constraint: 'Mencegah overselling akibat selisih data stok ERP serta menutup celah manipulasi harga di sisi klien saat checkout.',
        decision: 'Mengimplementasikan reservasi stok atomik dengan verifikasi webhook ERP dan perhitungan total transaksi eksklusif di server sebelum memanggil Midtrans Snap.',
        outcome: 'Sistem e-commerce berjalan stabil di lingkungan produksi tanpa risiko overselling maupun manipulasi harga.'
      },
      en: {
        constraint: 'Prevent stock overselling from ERP delays and eliminate client-side price tampering during checkout.',
        decision: 'Implemented atomic stock reservation verified via ERP webhooks and server-side calculation for Midtrans Snap.',
        outcome: 'Production e-commerce storefront operating securely with zero overselling or price manipulation risks.'
      }
    },
    tags: ['NestJS', 'Next.js', 'Accurate ERP', 'Midtrans', 'PostgreSQL', 'Tailwind CSS']
  },
  {
    title: 'Agentic Senior Core',
    year: '2026',
    id: 'agentic-senior-core',
    type: 'featured',
    accent: 'copper',
    link: 'https://github.com/fatidaprilian/Agentic-Senior-Core',
    liveUrl: 'https://www.npmjs.com/package/@ryuenn3123/agentic-senior-core',
    screenshot: '/agenticsenior.png',
    installCmd: 'npx @ryuenn3123/agentic-senior-core',
    flagshipMetrics: {
      id: [
        { value: '-30%', label: 'Konsumsi Token' },
        { value: '-42%', label: 'Biaya Eksekusi' },
        { value: '20+', label: 'Alat AI Coding' }
      ],
      en: [
        { value: '-30%', label: 'Token Usage' },
        { value: '-42%', label: 'Compute Cost' },
        { value: '20+', label: 'AI Coding Tools' }
      ]
    },
    role: {
      id: 'Pembuat & Pengelola',
      en: 'Creator & Maintainer'
    },
    summary: {
      id: 'Plugin open-source yang menyediakan aturan rekayasa bersama untuk AI coding agent (Claude Code, Cursor, Codex, Copilot, dan 20+ host lainnya) agar tidak membangun kode berlebihan untuk permintaan sederhana.',
      en: 'Open-source plugin that gives AI coding agents (Claude Code, Cursor, Codex, Copilot, and 20+ other hosts) a shared set of engineering rules, so they stop over-building simple requests.'
    },
    keyPoints: {
      id: [
        'Dipublikasikan sebagai @ryuenn3123/agentic-senior-core di npm',
        'Digunakan di 20+ alat AI coding dengan pengguna nyata',
        'Benchmark internal: 30% lebih sedikit token & 42% lebih hemat biaya'
      ],
      en: [
        'Published as @ryuenn3123/agentic-senior-core on npm',
        'Used inside 20+ different AI coding tools',
        'Internal benchmarks: 30% fewer tokens & 42% lower cost'
      ]
    },
    caseStudy: {
      id: {
        constraint: 'AI coding agent sering membangun kode berlebihan dan memboroskan token pada instruksi sederhana.',
        decision: 'Menyusun aturan rekayasa terstruktur (Agentic Senior Core) yang dapat dimuat dan dijalankan oleh 20+ lingkungan AI coding.',
        outcome: 'Mengurangi konsumsi token hingga 30% dan menghemat biaya hingga 42% pada tugas pengkodean kompleks.'
      },
      en: {
        constraint: 'AI coding agents frequently over-engineer simple requests and waste excessive tokens.',
        decision: 'Designed a shared set of engineering rules (Agentic Senior Core) compatible across 20+ AI coding environments.',
        outcome: 'Reduced token consumption by 30% and lowered cost by 42% on complex coding tasks.'
      }
    },
    tags: ['TypeScript', 'npm Package', 'AI Architecture', 'Open Source']
  },
  {
    title: 'Digital Credential Platform',
    year: '2025',
    id: 'digital-credential-platform',
    type: 'standard',
    accent: 'bark',
    schematic: 'credential-chain',
    link: 'https://github.com/fatidaprilian/digital-credential-platform',
    role: {
      id: 'Solo Developer',
      en: 'Solo Developer'
    },
    summary: {
      id: 'Platform penerbitan sertifikat sebagai NFT dengan login berbasis wallet untuk pemegang kredensial dan JWT untuk institusi. Data tersimpan di blockchain Polygon dan IPFS.',
      en: 'Platform for issuing certificates as NFTs, with wallet-based login for credential holders and JWT login for institutions. Stored records on Polygon blockchain & IPFS.'
    },
    keyPoints: {
      id: [
        'Verifikasi kredensial langsung di jaringan Polygon',
        'Autentikasi ganda: Wallet (pemegang) & JWT (institusi)',
        'Backend NestJS, Prisma, PostgreSQL & IPFS'
      ],
      en: [
        'Direct on-chain Polygon verification without middleman',
        'Dual authentication: Wallet (holders) & JWT (institutions)',
        'NestJS, Prisma, PostgreSQL & IPFS backend'
      ]
    },
    caseStudy: {
      id: {
        constraint: 'Kredensial harus dapat diverifikasi keabsahannya oleh pemberi kerja secara langsung tanpa perlu menghubungi pihak penerbit.',
        decision: 'Mencatat hash kredensial di blockchain Polygon dan menyimpan berkas di IPFS, didukung backend NestJS, Prisma, dan PostgreSQL.',
        outcome: 'Pemberi kerja dapat memverifikasi keaslian sertifikat secara mandiri langsung dari blockchain.'
      },
      en: {
        constraint: 'Employers needed direct credential verification without reaching out to the issuing institution.',
        decision: 'Recorded certificate entries on Polygon blockchain and stored files on IPFS using NestJS, Prisma, and PostgreSQL.',
        outcome: 'Employers can verify certificate authenticity directly on-chain.'
      }
    },
    tags: ['NestJS', 'Next.js', 'Prisma', 'PostgreSQL', 'Polygon', 'IPFS', 'Solidity']
  },
  {
    title: 'Serba Serbi',
    year: '2026',
    id: 'serba-serbi',
    type: 'standard',
    accent: 'copper',
    link: 'https://github.com/fatidaprilian/serbaserbi',
    liveUrl: 'https://serbaserbi.faridekaaprilian.dev/',
    screenshot: '/serbaserbi.jpeg',
    role: {
      id: 'Aplikasi Web Freelancer · Dokumen & Keuangan',
      en: 'Freelance Web App / Legal & Financial Suite'
    },
    summary: {
      id: 'Aplikasi web untuk freelancer Indonesia dalam mengelola dokumen legal dan keuangan (Invoice, Quotation, dan Kontrak) dengan dukungan mata uang ganda (IDR & USD) serta ekspor PDF siap cetak langsung di browser.',
      en: 'A web application for Indonesian freelancers to manage legal and financial documents (Invoices, Quotations, and Contracts) with dual currency support (IDR & USD) and print-ready PDF export directly in the browser.'
    },
    keyPoints: {
      id: [
        'Manajemen Invoice, Quotation, & Kontrak',
        'Dukungan Mata Uang Ganda (IDR & USD)',
        'Ekspor PDF siap cetak langsung di browser'
      ],
      en: [
        'Freelancer Invoice, Quotation & Contract Management',
        'Dual Currency Support (IDR & USD)',
        'Print-ready professional PDF generation directly in-browser'
      ]
    },
    caseStudy: {
      id: {
        constraint: 'Freelancer di Indonesia sering kesulitan mengelola dokumen legal dan keuangan yang rapi tanpa biaya langganan software mahal.',
        decision: 'Membangun aplikasi web Serba Serbi untuk mengelola Invoice, Quotation, dan Kontrak dengan dukungan IDR & USD serta ekspor PDF langsung di browser.',
        outcome: 'Memudahkan freelancer menerbitkan dokumen legal dan keuangan siap cetak dengan alur kerja yang ringkas.'
      },
      en: {
        constraint: 'Freelancers needed an affordable, structured way to issue professional invoices and legal contracts.',
        decision: 'Built Serba Serbi to support dual currency (IDR & USD) and generate professional, print-ready PDF documents directly in the browser.',
        outcome: 'Streamlined invoice and contract management for freelancers with client-side PDF export.'
      }
    },
    tags: ['React', 'Next.js', 'PDF Generation', 'Financial Suite', 'TypeScript']
  },
  {
    title: 'Aura SQM',
    year: '2026',
    id: 'aura-sqm',
    type: 'standard',
    accent: 'bark',
    schematic: 'aura-sqm',
    link: 'https://github.com/fatidaprilian/aura-sqm',
    role: {
      id: 'Kendali Lalu Lintas Jaringan',
      en: 'Network Traffic Control'
    },
    summary: {
      id: 'Sistem kendali lalu lintas jaringan dinamis berbasis Golang yang dirancang untuk optimasi bandwidth dan pengurangan latensi di lingkungan OpenWrt.',
      en: 'A dynamic network traffic control system built in Go, designed for bandwidth optimization and latency reduction in OpenWrt environments.'
    },
    keyPoints: {
      id: ['Optimasi SQM berbasis Go', 'Interaksi kernel tc langsung', 'Ringan untuk hardware embedded'],
      en: ['Go-based SQM optimization', 'Direct kernel tc interaction', 'Lightweight for embedded hardware']
    },
    caseStudy: {
      id: {
        constraint: 'Perangkat tertanam OpenWrt memiliki keterbatasan CPU dan RAM untuk menjalankan logika kendali lalu lintas.',
        decision: 'Mengembangkan daemon Go dengan beban sumber daya rendah yang berinteraksi langsung dengan subsistem tc kernel Linux.',
        outcome: 'Mengurangi latensi jaringan secara signifikan tanpa membebani CPU router.'
      },
      en: {
        constraint: 'Embedded OpenWrt hardware has limited CPU/RAM resources for executing traffic control logic.',
        decision: 'Developed a low-overhead Go-based daemon interacting directly with the Linux kernel tc subsystem.',
        outcome: 'Significantly reduced network latency and bufferbloat without router CPU overhead.'
      }
    },
    tags: ['Go', 'Networking', 'OpenWrt', 'Linux Kernel']
  },
  {
    title: 'Neuro-Symbolic AI Trading',
    year: '2026',
    id: 'neuro-symbolic-ai-trading',
    type: 'standard',
    accent: 'copper',
    schematic: 'neuro-symbolic',
    link: 'https://github.com/fatidaprilian/NeuroSymbolicAITrading',
    role: {
      id: 'Peneliti & Pengembang',
      en: 'Researcher & Developer'
    },
    summary: {
      id: 'Framework trading kripto neuro-simbolik: model Hybrid LR–LSTM memprediksi harga, agen DQN memutuskan aksi beli/jual, dan lapisan aturan simbolik (ATR, RSI, SMA) memveto pembelian berisiko tinggi.',
      en: 'A neuro-symbolic crypto trading framework: a Hybrid LR–LSTM model forecasts prices, a DQN agent decides buy/sell actions, and a symbolic rules layer (ATR, RSI, SMA) vetoes high-risk buys.'
    },
    keyPoints: {
      id: [
        'Prediksi harga Hybrid LR–LSTM dengan agen DQN 5 aksi (beli/jual 50–100%, hold)',
        'Lapisan pengaman deterministik memblokir pembelian berisiko saat pasar bergejolak',
        'Max drawdown turun 9,3 poin di ETH & 10,5 poin di XRP pada data uji tak terlihat'
      ],
      en: [
        'Hybrid LR–LSTM price forecasting with a 5-action DQN agent (buy/sell 50–100%, hold)',
        'Deterministic safety net vetoes risky buys during market stress',
        'Cut max drawdown by 9.3 points on ETH & 10.5 on XRP using unseen test data'
      ]
    },
    caseStudy: {
      id: {
        constraint: 'Agen DQN murni sensitif terhadap desain reward dan cenderung overtrading saat pasar turun berkepanjangan.',
        decision: 'Menggabungkan prediksi Hybrid LR–LSTM, agen DQN, dan lapisan pengaman simbolik berbasis ATR, RSI, serta SMA sebagai mekanisme veto yang tidak dapat ditimpa.',
        outcome: 'Menekan max drawdown 9,3 poin di ETH dan 10,5 poin di XRP dibanding baseline DQN murni; makalah riset diterima di JTIIK (SINTA 2).'
      },
      en: {
        constraint: 'Pure DQN agents are sensitive to reward design and tend to overtrade during prolonged bearish markets.',
        decision: 'Combined Hybrid LR–LSTM forecasting, a DQN agent, and a symbolic safety net built on ATR, RSI, and SMA as an un-overrideable veto layer.',
        outcome: 'Reduced maximum drawdown by 9.3 points on ETH and 10.5 on XRP versus the pure DQN baseline; paper accepted in JTIIK (SINTA 2).'
      }
    },
    tags: ['Python', 'Hybrid LR–LSTM', 'DQN', 'Reinforcement Learning', 'Research']
  }
]

export const getProjectsByLanguage = (language = 'id') => {
  const supportedLanguage = language === 'en' ? 'en' : 'id'

  return projectSource.map((projectItem) => ({
    title: projectItem.title,
    year: projectItem.year,
    id: projectItem.id,
    type: projectItem.type,
    accent: projectItem.accent,
    link: projectItem.link,
    liveUrl: projectItem.liveUrl ?? null,
    screenshot: projectItem.screenshot ?? null,
    schematic: projectItem.schematic ?? null,
    installCmd: projectItem.installCmd ?? null,
    flagshipMetrics: projectItem.flagshipMetrics?.[supportedLanguage] ?? [],
    tags: projectItem.tags,
    role: projectItem.role[supportedLanguage],
    summary: projectItem.summary[supportedLanguage],
    keyPoints: projectItem.keyPoints[supportedLanguage],
    caseStudy: projectItem.caseStudy?.[supportedLanguage] ?? null
  }))
}
