const projectSource = [
  {
    title: 'Jakarta Scooter Shop',
    year: '2026',
    id: 'jakarta-scooter-shop',
    type: 'featured',
    link: 'https://jakartascootershop.com',
    liveUrl: 'https://jakartascootershop.com',
    screenshot: '/vespasite.jpg',
    architectureSpecs: {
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
    link: 'https://github.com/fatidaprilian/Agentic-Senior-Core',
    liveUrl: 'https://www.npmjs.com/package/@ryuenn3123/agentic-senior-core',
    screenshot: '/agenticsenior.jpg',
    installCmd: 'npx @ryuenn3123/agentic-senior-core',
    flagshipMetrics: {
      id: [
        { value: '-45.1%', label: 'Prompt Token (crud-refactor, n=5)' },
        { value: '-31.5%', label: 'Baris Kode / LOC (n=5)' },
        { value: '20+', label: 'Host AI Coding' }
      ],
      en: [
        { value: '-45.1%', label: 'Prompt Tokens (crud-refactor, n=5)' },
        { value: '-31.5%', label: 'Lines of Code (n=5)' },
        { value: '20+', label: 'AI Coding Hosts' }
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
        'Mendukung 20+ host dan editor AI coding',
        'Benchmark n=5: -45,1% prompt token & -31,5% LOC (crud-refactor); -38,8% biaya pada triage log'
      ],
      en: [
        'Published as @ryuenn3123/agentic-senior-core on npm',
        'Supports 20+ AI coding hosts and editors',
        'n=5 benchmarks: -45.1% prompt tokens & -31.5% LOC (crud-refactor); -38.8% cost on log triage'
      ]
    },
    caseStudy: {
      id: {
        constraint: 'AI coding agent sering membangun kode berlebihan dan memboroskan token pada instruksi sederhana.',
        decision: 'Menyusun aturan rekayasa terstruktur (Agentic Senior Core) yang dapat dimuat dan dijalankan oleh 20+ lingkungan AI coding.',
        outcome: 'Pada benchmark terkontrol (n=5), menekan prompt token sebesar 45,1% dan LOC sebesar 31,5% pada tugas crud-refactor, serta memangkas biaya 38,8% pada skenario triage log bernois.'
      },
      en: {
        constraint: 'AI coding agents frequently over-engineer simple requests and waste excessive tokens.',
        decision: 'Designed a shared set of engineering rules (Agentic Senior Core) compatible across 20+ AI coding environments.',
        outcome: 'In controlled n=5 benchmarks, reduced prompt tokens by 45.1% and LOC by 31.5% on crud-refactor, and cut billed cost by 38.8% on noisy log triage.'
      }
    },
    tags: ['TypeScript', 'npm Package', 'AI Architecture', 'Open Source']
  },
  {
    title: 'Digital Credential Platform',
    year: '2025',
    id: 'digital-credential-platform',
    type: 'standard',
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
    schematic: 'aura-sqm',
    link: 'https://github.com/fatidaprilian/aura-sqm',
    role: {
      id: 'Simulator SQM & Loop Kontrol Go',
      en: 'Go SQM Control-Loop Simulator'
    },
    summary: {
      id: 'Scaffold daemon dan simulator offline Smart Queue Management (SQM) berbasis Go dengan filter latensi EWMA/outlier, loop kontrol PID, shaper in-memory, dan endpoint metrik Prometheus untuk target router OpenWrt.',
      en: 'Go Smart Queue Management (SQM) scaffold and offline simulator featuring EWMA/outlier latency filtering, a PID control loop, an in-memory shaper, and a Prometheus metrics endpoint targeting OpenWrt routers.'
    },
    keyPoints: {
      id: [
        'Loop kontrol PID & filter latensi EWMA/outlier berbasis Go',
        'Simulator offline (aurasim) dengan MemoryController & metrik Prometheus',
        'Validasi konfigurasi & unit test; backend CAKE/netlink menunggu validasi hardware'
      ],
      en: [
        'Go PID control loop with EWMA and outlier latency filtering',
        'Offline simulator (aurasim) with MemoryController & Prometheus metrics',
        'Config validation & unit tests; OpenWrt CAKE/netlink backend pending hardware validation'
      ]
    },
    caseStudy: {
      id: {
        constraint: 'Merancang logika adaptasi bandwidth SQM untuk router OpenWrt berdaya rendah (MT7621, 128 MB RAM) agar bisa diuji deterministik sebelum menyentuh qdisc perangkat asli.',
        decision: 'Membangun mesin simulasi dan loop kontrol PID berbasis Go lengkap dengan filter EWMA/outlier, shaper in-memory, validasi konfigurasi, unit test, serta endpoint Prometheus /metrics.',
        outcome: 'Simulator offline berhasil memvalidasi respons penurunan dan pemulihan rate secara deterministik terhadap lonjakan latensi; integrasi backend OpenWrt CAKE/netlink dijadwalkan setelah validasi hardware.'
      },
      en: {
        constraint: 'Designing adaptive SQM rate-control logic for resource-constrained OpenWrt routers (MT7621, 128 MB RAM) that can be verified deterministically before modifying live router qdisc state.',
        decision: 'Built a Go simulation engine and PID control loop with EWMA/outlier filtering, an in-memory shaper, config validation, unit tests, and a Prometheus /metrics endpoint.',
        outcome: 'Offline simulator validates deterministic rate backoff and recovery under scripted latency spikes; native OpenWrt CAKE/netlink writes are queued pending target hardware validation.'
      }
    },
    tags: ['Go', 'PID Control', 'SQM Simulator', 'Prometheus', 'OpenWrt (Target)']
  },
  {
    title: 'Neuro-Symbolic AI Trading',
    year: '2026',
    id: 'neuro-symbolic-ai-trading',
    type: 'standard',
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
        outcome: 'Menekan max drawdown 9,3 poin di ETH dan 10,5 poin di XRP dibanding baseline DQN murni (444 veto; drawdown BTC belum membaik). Makalah riset diterima di JTIIK (SINTA 2).'
      },
      en: {
        constraint: 'Pure DQN agents are sensitive to reward design and tend to overtrade during prolonged bearish markets.',
        decision: 'Combined Hybrid LR–LSTM forecasting, a DQN agent, and a symbolic safety net built on ATR, RSI, and SMA as an un-overrideable veto layer.',
        outcome: 'Reduced max drawdown by 9.3 points on ETH and 10.5 points on XRP versus the pure DQN baseline (444 vetoes; BTC drawdown did not improve). Paper accepted in JTIIK (SINTA 2).'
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
    link: projectItem.link,
    liveUrl: projectItem.liveUrl ?? null,
    screenshot: projectItem.screenshot ?? null,
    schematic: projectItem.schematic ?? null,
    installCmd: projectItem.installCmd ?? null,
    flagshipMetrics: projectItem.flagshipMetrics?.[supportedLanguage] ?? [],
    architectureSpecs: projectItem.architectureSpecs?.[supportedLanguage] ?? [],
    tags: projectItem.tags,
    role: projectItem.role[supportedLanguage],
    summary: projectItem.summary[supportedLanguage],
    keyPoints: projectItem.keyPoints[supportedLanguage],
    caseStudy: projectItem.caseStudy?.[supportedLanguage] ?? null
  }))
}
