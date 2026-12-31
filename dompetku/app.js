(function () {
  "use strict";

  var FEATURES = [
    {
      img: "assets/screenshots/01_beranda_promo.png",
      altId: "Tampilan Beranda DompetKu",
      altEn: "DompetKu Home Dashboard",
      capKey: "tab0_caption",
    },
    {
      img: "assets/screenshots/02_transaksi_catat_cepat_promo.png",
      altId: "Daftar Transaksi dan Net Harian DompetKu",
      altEn: "DompetKu Transactions and Daily Net",
      capKey: "tab1_caption",
    },
    {
      img: "assets/screenshots/03_wawasan_kesehatan_promo.png",
      altId: "Skor Kesehatan Keuangan dan Tren 6 Siklus DompetKu",
      altEn: "DompetKu Financial Health Score and 6-Cycle Trend",
      capKey: "tab2_caption",
    },
    {
      img: "assets/screenshots/04_anggaran_tagihan_promo.png",
      altId: "Anggaran dan Langganan DompetKu",
      altEn: "DompetKu Budgets and Subscriptions",
      capKey: "tab3_caption",
    },
    {
      img: "assets/screenshots/05_tabungan_aset_promo.png",
      altId: "Portofolio Tabungan dan Aset DompetKu",
      altEn: "DompetKu Savings and Assets Portfolio",
      capKey: "tab4_caption",
    },
    {
      img: "assets/screenshots/06_asisten_ai_promo.png",
      altId: "Scan Struk Offline dan Asisten AI DompetKu",
      altEn: "DompetKu Offline Receipt OCR and AI Assistant",
      capKey: "tab5_caption",
    },
    {
      img: "assets/screenshots/07_widget_pengingat_promo.png",
      altId: "Widget Layar Utama dan Pengingat Lokal DompetKu",
      altEn: "DompetKu Home Screen Widgets and Local Reminders",
      capKey: "tab6_caption",
    },
    {
      img: "assets/screenshots/08_cadangan_privasi_promo.png",
      altId: "Cadangan Google Drive Pribadi dan Export Laporan DompetKu",
      altEn: "DompetKu Personal Google Drive Backup and Exports",
      capKey: "tab7_caption",
    },
  ];

  var I18N = {
    id: {
      page_title: "DompetKu: Catatan Keuangan Offline, Tanpa Iklan & Privat",
      skip_link: "Loncat ke konten utama",
      nav_features: "Fitur",
      nav_waitlist: "Coba Sekarang",
      nav_privacy: "Privasi",
      nav_faq: "FAQ",
      header_cta: "Coba Sekarang",
      hero_eyebrow: "Android • Closed Testing Live",
      hero_title: "Catatan keuangan pribadi yang cepat, lengkap, dan benar-benar milik Anda.",
      hero_lead:
        "100% gratis, tanpa iklan yang mengganggu saat mencatat, tanpa paywall riwayat atau backup, dan tanpa server pengembang. Dilengkapi Bagikan Struk dari WhatsApp, Widget Layar Utama, dan Cadangan Google Drive pribadi.",
      hero_cta_primary: "Install via Play Store (1 Menit)",
      hero_cta_secondary: "Grup Telegram (Opsional)",
      hero_note:
        "Gratis, 0 iklan, langsung bisa di-install sekarang lewat 3 langkah singkat (Google Group + Play Store).",
      spec_no_ads: "0 Iklan",
      spec_offline: "100% Offline-First",
      spec_no_tracker: "0 Pelacak & Heatmap",
      spec_size: "~11 MB Ringan",
      chip_home: "Beranda",
      chip_transactions: "Transaksi",
      chip_insights: "Wawasan",
      chip_ocr: "OCR & AI",
      why_label: "Kenapa DompetKu?",
      why_title: "Dibangun untuk mengatasi keluhan terbesar aplikasi keuangan",
      why_subtitle:
        "Tanpa iklan video yang memotong alur catat belanja, tanpa menyandera riwayat transaksi Anda sendiri.",
      pillar1_title: "0 Iklan Selamanya",
      pillar1_desc:
        "Catat kopi, makan siang, atau transfer dalam hitungan detik tanpa pop-up atau iklan video 15 detik yang mengganggu.",
      pillar2_title: "0 Paywall Data & Backup",
      pillar2_desc:
        "Lihat seluruh riwayat tahunan, export Excel/CSV/PDF, dan cadangkan ke Google Drive pribadi Anda gratis tanpa langganan.",
      pillar3_title: "Privat Tanpa Server Developer",
      pillar3_desc:
        "Semua catatan tersimpan lokal di HP Anda. Kami tidak menanam SDK analitik, pelacak, atau perekam layar pihak ketiga.",
      feat_label: "Eksplorasi Fitur",
      feat_title: "Ringkas dipakai harian, lengkap untuk portofolio",
      feat_subtitle:
        "Pilih fitur di bawah untuk melihat tampilan asli DompetKu (menggunakan Mode Demo aman tanpa data pribadi).",
      tab0_title: "Beranda, Arus Kas & Input Cepat",
      tab0_desc:
        "Pantau Kekayaan Bersih, catat 1 baris atau suara Bahasa Indonesia (0 izin mikrofon), plus tombol sembunyikan saldo.",
      tab0_caption:
        "Tampilan Beranda dengan Kekayaan Bersih, arus kas siklus, dan pencatatan cepat.",
      tab1_title: "Transaksi, Net Harian & Share QRIS",
      tab1_desc:
        "Selisih harian (pemasukan dikurangi pengeluaran) di header tanggal, transfer biaya admin fleksibel, dan terima share bukti QRIS dari WhatsApp.",
      tab1_caption:
        "Daftar transaksi harian lengkap dengan net harian, kalender, dan filter kategori.",
      tab2_title: "Wawasan & Skor Kesehatan Keuangan",
      tab2_desc:
        "Skor kesehatan otomatis, tren 6 siklus terakhir, dan ringkasan kebiasaan belanja langsung dari data lokal Anda.",
      tab2_caption:
        "Skor Kesehatan Keuangan, grafik tren 6 siklus, dan insight personal lokal.",
      tab3_title: "Anggaran, Rollover & Langganan",
      tab3_desc:
        "Batas belanja per kategori, rollover sisa, peringatan 80% dan 100%, serta pelacak tagihan rutin dan cicilan.",
      tab3_caption:
        "Kendalikan anggaran bulanan dengan rollover otomatis dan daftar tagihan rutin.",
      tab4_title: "Portofolio 10 Tipe Tabungan & Aset",
      tab4_desc:
        "Kelola Tabungan, Deposito/SBN, Reksadana, Emas (gram), Valas, hingga Saham/ETF lengkap dengan grafik alokasi dan Nilai vs Modal.",
      tab4_caption:
        "Pantau alokasi aset, untung/rugi belum terealisasi, serta tren Nilai vs Modal.",
      tab5_title: "Scan Struk Offline & 4 AI BYOK",
      tab5_desc:
        "Baca struk belanja dan QRIS secara offline dengan mode Hemat Token, plus opsi Gemini, OpenAI, Claude, atau DeepSeek memakai kunci pribadi.",
      tab5_caption:
        "Pindai struk offline atau hubungkan kunci AI pribadi (Gemini, OpenAI, Claude, DeepSeek).",
      tab6_title: "Widget Layar Utama & Pengingat Lokal",
      tab6_desc:
        "Widget Catat Cepat (4×1) dan Ringkasan Hari Ini (4×2) dengan sensor privasi otomatis, serta pengingat tagihan H-3, H-1, dan Hari-H.",
      tab6_caption:
        "Dua widget layar utama dengan pratinjau langsung dan opsi sensor angka saat terkunci.",
      tab7_title: "Cadangan Drive Pribadi & Export Lengkap",
      tab7_desc:
        "Cadangan lokal dan Google Drive pribadi (terenkripsi opsional), export Excel, CSV, PDF bulanan, serta integrasi Bot Telegram opsional.",
      tab7_caption:
        "Simpan cadangan di Google Drive pribadi, lokal, atau export ke Excel, CSV, dan PDF.",
      latest_tag: "Fitur Unggulan",
      latest_title: "Makin praktis untuk penggunaan sehari-hari",
      new1_title: "Bagikan dari WhatsApp",
      new1_desc:
        "Kirim foto struk, screenshot QRIS/m-Banking, atau teks chat langsung ke DompetKu untuk diisi otomatis.",
      new2_title: "2 Widget Layar Utama",
      new2_desc:
        "Widget Catat Cepat (4×1) dan Ringkasan Hari Ini (4×2) lengkap dengan sensor privasi otomatis.",
      new3_title: "Pusat Pengingat Lokal",
      new3_desc:
        "Pengingat catat sesuai hari pilihan, tagihan H-3/H-1/Hari-H, dan batas anggaran 100% tanpa Telegram.",
      new4_title: "Cadangan Google Drive",
      new4_desc:
        "Opsional simpan otomatis ke ruang pribadi di Drive Anda sendiri, lengkap dengan kunci kata sandi.",
      wl_label: "Closed Testing • Aktif Sekarang",
      wl_title: "Install DompetKu di Google Play dalam 1 menit",
      wl_subtitle:
        "Akses Closed Testing Google Play sudah resmi live. Tidak perlu menunggu ditambah manual lagi: cukup ikuti 3 klik berikut memakai akun Gmail yang sama.",
      t1_kicker: "Jalur Instan • Tanpa Menunggu",
      t1_title: "3 Langkah Install di Google Play",
      t1_desc:
        "Akses langsung terbuka otomatis begitu bergabung ke Google Group (setelan tanpa spam email).",
      st1_title: "Gabung Google Group Tester",
      st1_desc: "Membuka izin akses Play Store secara otomatis. Tanpa spam email.",
      st2_title: "Aktifkan Akses Tester (Web)",
      st2_desc: 'Tekan "Menjadi penguji / Become a tester" dengan akun Gmail yang sama.',
      st3_title: "Install di Google Play Store (~11 MB)",
      st3_desc:
        "Mohon tetap terpasang 14 hari (bisa pakai Mode Demo di Lainnya > Data & Cadangan).",
      st1_btn: "1. Gabung Google Group",
      st2_btn: "2. Aktifkan Tester (Web)",
      st3_btn: "3. Buka Google Play Store",
      t2_kicker: "Opsional • Komunitas & Masukan",
      t2_title: "Grup Telegram & Form Masukan",
      t2_desc:
        "Khusus bagi yang ingin mengikuti update fitur terbaru, diskusi singkat, atau mengirim laporan bug langsung ke developer.",
      t2_li1: "Grup Telegram privat, nomor HP tetap tersembunyi dan bebas spam bot.",
      t2_li2: "Info update versi & ruang usul fitur selama masa uji coba 14 hari.",
      t2_li3: "100% opsional, tetap bisa langsung install lewat 3 langkah di sebelah.",
      t2_btn: "Gabung Grup Telegram",
      t2_feedback_btn: "Kirim Feedback / Lapor Bug",
      wl_hint:
        'Kesulitan gabung Google Group? Tetap bisa daftar manual lewat <a href="https://forms.gle/5TQbeHHY7vtNamQo6" target="_blank" rel="noopener noreferrer" style="color: var(--emerald-700); font-weight: 600; text-decoration: underline;">Form Gmail Waitlist</a>.',
      priv_label: "Janji Privasi",
      priv_title: "Catatan uang Anda bukan barang dagangan kami",
      priv_desc:
        "DompetKu dirancang dengan arsitektur offline-first tanpa backend pengembang, sesuai prinsip UU Pelindungan Data Pribadi (UU No. 27/2022).",
      priv_link: "Baca Kebijakan Privasi Lengkap",
      pp1_t: "Lokal di Perangkat Anda",
      pp1_d: "Database transaksi tersimpan di memori internal HP, bukan server luar.",
      pp2_t: "Drive Pribadi Masing-Masing",
      pp2_d: "Hanya memakai ruang khusus aplikasi di Google Drive milik Anda sendiri (opsional).",
      pp3_t: "PIN, Biometrik & Blokir Screenshot",
      pp3_d: "Kunci PIN & token rahasia tidak pernah ikut masuk file cadangan.",
      pp4_t: "0 SDK Pelacak / Heatmap",
      pp4_d: "Tidak ada analitik pihak ketiga atau perekam layar yang mengintip angka Anda.",
      faq_title: "Pertanyaan yang sering diajukan",
      q1: "Apakah DompetKu benar-benar gratis dan tanpa iklan?",
      a1: "Ya. Seluruh fitur keuangan, riwayat transaksi tanpa batas, export Excel/CSV/PDF, widget, dan backup selalu gratis tanpa iklan. Dukungan biaya pengembangan murni bersifat sukarela (seperti traktir kopi).",
      q2: "Apakah data transaksi saya disimpan di server developer?",
      a2: "Tidak. Kami tidak mengoperasikan server penyimpan data pengguna. Jika Anda mengaktifkan Cadangan Google Drive, file tersimpan langsung di ruang tersembunyi khusus aplikasi pada akun Google Drive pribadi Anda sendiri.",
      q3: "Kenapa harus gabung Google Group dulu sebelum buka Play Store?",
      a3: "Google Play mewajibkan akun developer baru menjalankan Closed Testing (minimal 12 akun Gmail aktif selama 14 hari berturut-turut) sebelum aplikasi tampil publik. Gabung Google Group membuka akses install otomatis tanpa menunggu input manual dan tanpa spam email (langganan grup diatur nonaktif).",
      q4: "Apakah saya wajib gabung Grup Telegram atau memasukkan data asli?",
      a4: "Keduanya tidak wajib. Grup Telegram bersifat 100% opsional untuk diskusi cepat. Di dalam aplikasi tersedia Mode Demo (Lainnya > Data & Cadangan > Muat Data Contoh) supaya Anda bisa mencoba seluruh fitur tanpa memasukkan angka pribadi.",
      q5: "Kalau ganti HP, apakah data bisa dipindahkan dengan aman?",
      a5: "Bisa. Anda dapat memindahkan seluruh data gratis lewat file cadangan lokal maupun Cadangan Google Drive pribadi (lengkap dengan pratinjau isi sebelum memulihkan dan opsi kunci kata sandi).",
      sup_title: "Suka dengan misi aplikasi tanpa iklan?",
      sup_desc:
        "DompetKu dikembangkan secara independen oleh Yumika Software. Seluruh fitur keuangan akan tetap gratis selamanya. Jika merasa terbantu, Anda dapat mendukung pengembangan secara sukarela lewat SociaBuzz TRIBE.",
      sup_btn: "Dukung via SociaBuzz",
      ft_group: "Google Group Tester",
      ft_optin: "Opt-in Play Store",
      ft_feedback: "Form Feedback",
      ft_privacy: "Kebijakan Privasi",
      ft_rights: "Dibuat dengan fokus privasi & kecepatan.",
      ft_note: "Offline-first • 0 Iklan • Tanpa server pengembang",
    },
    en: {
      page_title: "DompetKu: Offline-First, Ad-Free & Private Expense Tracker",
      skip_link: "Skip to main content",
      nav_features: "Features",
      nav_waitlist: "Try Now",
      nav_privacy: "Privacy",
      nav_faq: "FAQ",
      header_cta: "Try Now",
      hero_eyebrow: "Android • Closed Testing Live",
      hero_title: "Personal finance that is fast, complete, and truly yours.",
      hero_lead:
        "100% free with zero ads interrupting your entry, zero paywalls on history or backups, and zero developer servers. Includes WhatsApp Receipt Sharing, Home Screen Widgets, and personal Google Drive backups.",
      hero_cta_primary: "Install on Play Store (1 min)",
      hero_cta_secondary: "Telegram Group (Optional)",
      hero_note:
        "Free, zero ads, ready to install right now in 3 quick steps (Google Group + Play Store).",
      spec_no_ads: "0 Ads",
      spec_offline: "100% Offline-First",
      spec_no_tracker: "0 Trackers & Heatmaps",
      spec_size: "~11 MB Lightweight",
      chip_home: "Home",
      chip_transactions: "Transactions",
      chip_insights: "Insights",
      chip_ocr: "OCR & AI",
      why_label: "Why DompetKu?",
      why_title: "Built to fix what frustrates users most in finance apps",
      why_subtitle:
        "No unskippable 15-second video ads while logging coffee, and no ransom over your own transaction history.",
      pillar1_title: "Zero Ads, Forever",
      pillar1_desc:
        "Log expenses, income, or transfers in seconds without pop-ups or forced video ads breaking your habit.",
      pillar2_title: "No Data or Backup Paywalls",
      pillar2_desc:
        "Keep full multi-year history, export Excel/CSV/PDF, and back up to your own Google Drive free without subscriptions.",
      pillar3_title: "Private, Zero Developer Servers",
      pillar3_desc:
        "Your ledger stays locally on your phone. We never embed third-party analytics SDKs, trackers, or session recorders.",
      feat_label: "Feature Tour",
      feat_title: "Simple for daily logging, deep enough for wealth tracking",
      feat_subtitle:
        "Select a feature below to preview real DompetKu screens (captured in reversible Demo Mode with zero personal data).",
      tab0_title: "Home, Cashflow & Quick Entry",
      tab0_desc:
        "Track Net Worth, log in one line or via voice (zero microphone permission), and mask amounts in public with one tap.",
      tab0_caption:
        "Home dashboard featuring Net Worth, cycle cashflow, and one-line quick entry.",
      tab1_title: "Transactions, Daily Net & QRIS Share",
      tab1_desc:
        "See daily net cashflow on every date header, choose transfer fee bearer (source or destination), and share QRIS proofs straight from WhatsApp.",
      tab1_caption:
        "Daily transaction list with net headers, calendar toggle, and category filters.",
      tab2_title: "Financial Insights & Health Score",
      tab2_desc:
        "Automated health score, 6-cycle income vs. expense trend, and personal spending summaries computed locally on your phone.",
      tab2_caption:
        "Financial Health Score, 6-cycle trend chart, and local spending insights.",
      tab3_title: "Budgets, Rollover & Subscriptions",
      tab3_desc:
        "Set category budgets with rollover, automatic 80% and 100% warnings, and track recurring bills and installments.",
      tab3_caption:
        "Monthly budget tracking with rollover plus recurring bill and subscription schedules.",
      tab4_title: "10-Type Savings & Asset Portfolio",
      tab4_desc:
        "Track Cash Savings, Deposits/Bonds, Mutual Funds, Gold (grams), Forex, and Stocks/ETFs with allocation and Value vs. Cost charts.",
      tab4_caption:
        "Portfolio allocation charts, unrealized P/L, and Value vs. Cost history.",
      tab5_title: "Offline Receipt OCR & 4 AI BYOK",
      tab5_desc:
        "Scan receipts and QRIS screenshots offline with Token Saver mode, plus optional Gemini, OpenAI, Claude, or DeepSeek using your own key.",
      tab5_caption:
        "Hybrid offline OCR with optional BYOK AI (Gemini, OpenAI, Claude, DeepSeek).",
      tab6_title: "Home Widgets & Local Reminders",
      tab6_desc:
        "Quick Add (4×1) and Today Summary (4×2) widgets with privacy masking, plus local D-3, D-1, and D-day bill reminders.",
      tab6_caption:
        "Two home screen widgets with live preview and optional privacy masking when locked.",
      tab7_title: "Personal Drive Backup & Full Exports",
      tab7_desc:
        "Local backup and optional encrypted personal Google Drive folder, Excel, CSV, monthly PDF reports, plus optional Telegram bot sync.",
      tab7_caption:
        "Back up to your own Google Drive, local storage, or export Excel, CSV, and PDF.",
      latest_tag: "Highlights",
      latest_title: "Even faster for everyday money habits",
      new1_title: "Share from WhatsApp",
      new1_desc:
        "Share receipt photos, bank/QRIS screenshots, or chat text straight into DompetKu to pre-fill transactions.",
      new2_title: "2 Home Screen Widgets",
      new2_desc:
        "Quick Add (4×1) and Today Summary (4×2) widgets with automatic privacy masking.",
      new3_title: "Local Reminder Center",
      new3_desc:
        "Flexible logging days, D-3/D-1/D-day bill alerts, and budget warnings, 100% locally without Telegram.",
      new4_title: "Google Drive Backup",
      new4_desc:
        "Optional auto-backups inside your own hidden Drive app folder, with optional password encryption.",
      wl_label: "Closed Testing • Live Now",
      wl_title: "Install DompetKu on Google Play in 1 minute",
      wl_subtitle:
        "Google Play Closed Testing is officially live. No manual waiting required: follow these 3 clicks using the same Gmail account.",
      t1_kicker: "Instant Access • No Waiting",
      t1_title: "3 Steps to Install on Google Play",
      t1_desc:
        "Access unlocks automatically as soon as you join the Google Group (email notifications disabled).",
      st1_title: "Join the Tester Google Group",
      st1_desc: "Unlocks Play Store test access automatically. Zero email spam.",
      st2_title: "Opt In as a Tester (Web)",
      st2_desc: 'Tap "Become a tester" using the exact same Gmail account.',
      st3_title: "Install from Google Play (~11 MB)",
      st3_desc:
        "Please keep it installed for 14 days (try Demo Mode under More > Data & Backup).",
      st1_btn: "1. Join Google Group",
      st2_btn: "2. Become a Tester (Web)",
      st3_btn: "3. Open Google Play Store",
      t2_kicker: "Optional • Community & Feedback",
      t2_title: "Telegram Group & Feedback Form",
      t2_desc:
        "Optional space for release updates, quick chats, or reporting bugs straight to the developer.",
      t2_li1: "Private Telegram group with hidden phone numbers and zero bot spam.",
      t2_li2: "Release notes and feature requests during the 14-day test window.",
      t2_li3: "100% optional, you can install directly using the 3 steps beside.",
      t2_btn: "Join Telegram Group",
      t2_feedback_btn: "Send Feedback / Report Bug",
      wl_hint:
        'Having trouble joining the Google Group? You can still submit manually via the <a href="https://forms.gle/5TQbeHHY7vtNamQo6" target="_blank" rel="noopener noreferrer" style="color: var(--emerald-700); font-weight: 600; text-decoration: underline;">Gmail Waitlist Form</a>.',
      priv_label: "Privacy Promise",
      priv_title: "Your financial records are never our product",
      priv_desc:
        "DompetKu is architected offline-first with zero developer backend, aligned with modern privacy standards including Indonesia's UU PDP (No. 27/2022).",
      priv_link: "Read Full Privacy Policy",
      pp1_t: "Local on Your Device",
      pp1_d: "Your database lives in internal device storage, never on external servers.",
      pp2_t: "Your Own Google Drive",
      pp2_d: "Optional backups use only the hidden app-specific space in your own Drive.",
      pp3_t: "PIN, Biometrics & Screen Guard",
      pp3_d: "PINs, bot tokens, and API keys are never written into backup files.",
      pp4_t: "0 Tracker / Heatmap SDKs",
      pp4_d: "No third-party analytics or session recorders watching your numbers.",
      faq_title: "Frequently asked questions",
      q1: "Is DompetKu really free with no ads?",
      a1: "Yes. Every finance feature, unlimited history, Excel/CSV/PDF exports, widgets, and backups stay free forever without ads. Supporting development is strictly voluntary (like buying a coffee).",
      q2: "Do you store my transactions on a developer server?",
      a2: "No. We do not operate a backend database. When you enable Google Drive Backup, files are written straight to the hidden app folder inside your own Google Drive account.",
      q3: "Why do I need to join the Google Group before opening Play Store?",
      a3: "Google Play requires new personal developer accounts to run a 14-day Closed Test with at least 12 opted-in Gmail accounts before going public. Joining the Google Group unlocks instant access without manual approval and with zero spam (group emails are muted).",
      q4: "Do I have to join Telegram or enter real financial data?",
      a4: "Neither is required. The Telegram group is completely optional. Inside the app, built-in Demo Mode (More > Data & Backup > Load Demo Data) lets you explore every feature without entering real numbers.",
      q5: "Can I move my data safely when switching phones?",
      a5: "Yes. Transfer everything free using local backup files or optional personal Google Drive backups, complete with a dry-run preview before restoring and optional password encryption.",
      sup_title: "Like the zero-ad mission?",
      sup_desc:
        "DompetKu is independently built by Yumika Software. All finance features remain free forever. If the app helps you, voluntary support is available via SociaBuzz TRIBE.",
      sup_btn: "Support via SociaBuzz",
      ft_group: "Tester Google Group",
      ft_optin: "Play Store Opt-in",
      ft_feedback: "Feedback Form",
      ft_privacy: "Privacy Policy",
      ft_rights: "Built for privacy & speed.",
      ft_note: "Offline-first • 0 Ads • Zero developer servers",
    },
  };

  var currentLang = "id";
  try {
    var saved = localStorage.getItem("dompetku_lang");
    if (saved === "en" || saved === "id") currentLang = saved;
  } catch (_) {}

  var activeFeatureIdx = 0;

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "id";
    document.documentElement.lang = currentLang;
    var dict = I18N[currentLang];
    document.title = dict.page_title;

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        if (key === "wl_hint") {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    }

    var toggleLabel = document.getElementById("lang-toggle-label");
    if (toggleLabel) toggleLabel.textContent = currentLang === "id" ? "EN" : "ID";

    updateShowcase(activeFeatureIdx);

    try {
      localStorage.setItem("dompetku_lang", currentLang);
    } catch (_) {}
  }

  function updateShowcase(index) {
    var item = FEATURES[index];
    if (!item) return;
    activeFeatureIdx = index;

    var img = document.getElementById("showcase-img");
    var caption = document.getElementById("showcase-caption");
    var tabs = document.querySelectorAll(".feature-tab");

    for (var i = 0; i < tabs.length; i++) {
      var isActive = i === index;
      tabs[i].classList.toggle("active", isActive);
      tabs[i].setAttribute("aria-selected", isActive ? "true" : "false");
    }

    if (img) {
      if (img.getAttribute("src") !== item.img) {
        img.style.opacity = "0.35";
        setTimeout(function () {
          img.setAttribute("src", item.img);
          img.setAttribute("alt", currentLang === "en" ? item.altEn : item.altId);
          img.style.opacity = "1";
        }, 90);
      } else {
        img.setAttribute("alt", currentLang === "en" ? item.altEn : item.altId);
      }
    }
    if (caption) {
      caption.textContent = I18N[currentLang][item.capKey] || "";
    }
  }

  function init() {
    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        applyLanguage(currentLang === "id" ? "en" : "id");
      });
    }

    // Hero quick preview switcher
    var heroImg = document.getElementById("hero-preview-img");
    var heroChips = document.querySelectorAll(".preview-chip");
    for (var h = 0; h < heroChips.length; h++) {
      heroChips[h].addEventListener("click", function () {
        var targetSrc = this.getAttribute("data-hero-img");
        for (var j = 0; j < heroChips.length; j++) {
          heroChips[j].classList.remove("active");
        }
        this.classList.add("active");
        if (heroImg && targetSrc) {
          heroImg.style.opacity = "0.35";
          setTimeout(function () {
            heroImg.setAttribute("src", targetSrc);
            heroImg.style.opacity = "1";
          }, 90);
        }
      });
    }

    // Feature showcase tabs
    var tabs = document.querySelectorAll(".feature-tab");
    for (var t = 0; t < tabs.length; t++) {
      tabs[t].addEventListener("click", function () {
        var idx = parseInt(this.getAttribute("data-index"), 10);
        if (!isNaN(idx)) updateShowcase(idx);
      });
    }

    // FAQ accordion
    var faqItems = document.querySelectorAll(".faq-item");
    for (var f = 0; f < faqItems.length; f++) {
      (function (item) {
        var trigger = item.querySelector(".faq-trigger");
        var panel = item.querySelector(".faq-panel");
        if (!trigger || !panel) return;
        trigger.addEventListener("click", function () {
          var isOpen = item.classList.contains("open");
          for (var k = 0; k < faqItems.length; k++) {
            faqItems[k].classList.remove("open");
            var otherBtn = faqItems[k].querySelector(".faq-trigger");
            var otherPanel = faqItems[k].querySelector(".faq-panel");
            if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
            if (otherPanel) otherPanel.style.maxHeight = null;
          }
          if (!isOpen) {
            item.classList.add("open");
            trigger.setAttribute("aria-expanded", "true");
            panel.style.maxHeight = panel.scrollHeight + "px";
          }
        });
      })(faqItems[f]);
    }

    applyLanguage(currentLang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
