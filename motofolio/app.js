(() => {
  "use strict";

  const CONTACT_EMAIL = "support@yumikasoftware.com";
  const THEME_KEY = "motofolio-color-scheme";
  const LANG_KEY = "motofolio-lang";
  const GAUGE_ARC_LEN = 375.25;

  const PAGE_TITLES = {
    index: {
      en: "Motofolio — Car, Motorcycle & EV Service Book by Yumika Software",
      id: "Motofolio — Buku Servis Motor, Mobil & EV oleh Yumika Software",
    },
    privacy: {
      en: "Privacy Policy — Motofolio by Yumika Software",
      id: "Kebijakan Privasi — Motofolio oleh Yumika Software",
    },
    terms: {
      en: "Terms of Use — Motofolio by Yumika Software",
      id: "Ketentuan Penggunaan — Motofolio oleh Yumika Software",
    },
  };

  /* =========================================================
     Strict EN (Global) vs ID (Indonesia) Translations
     ========================================================= */
  const RUNTIME = {
    en: {
      status_ok: "OK",
      status_warn: "DUE SOON",
      status_danger: "OVERDUE",
      next_check: "Next check:",
      urgent_overdue: "Action due:",
      interval_lbl: "Interval",
      severe_tag: "0.75× traffic",
      left_km: "left",
      over_km: "overdue",
      days_left: "d left",
      days_over: "d overdue",
      added_suffix: "km added",
      days_word: "days",
      last_lbl: "Last",
      skip_pill: "Skip today",
      due_pill: "Check now",
      wk_all_ok: "All items are currently overdue or due soon — review the right column.",
      wk_none_due: "No items are due yet. Show this green list to avoid unnecessary extras.",
      tier_default: "Active default",
      tier_opt: "1-tap optional",
      cmp_l2: "Common pain in other apps",
      cmp_l3: "Motofolio v1.0 design",
      price_free: "$0",
      price_yr: "~$11.99–$14.99",
      price_lt: "~$29.99–$34.99",
      mailto_subject: "Motofolio Feedback / Beta Interest",
      mailto_body: "Hi Yumika Software,\n\nI would like to share feedback or hear when the Motofolio Android/iOS beta opens:\n- Vehicles I own:\n- Suggestions:\n",
    },
    id: {
      status_ok: "AMAN",
      status_warn: "SEGERA",
      status_danger: "LEWAT BATAS",
      next_check: "Terdekat:",
      urgent_overdue: "Perlu servis:",
      interval_lbl: "Interval",
      severe_tag: "macet 0,75×",
      left_km: "tersisa",
      over_km: "lewat",
      days_left: "hari lagi",
      days_over: "hari lewat",
      added_suffix: "km ditambahkan",
      days_word: "hari",
      last_lbl: "Terakhir",
      skip_pill: "Belum perlu",
      due_pill: "Cek hari ini",
      wk_all_ok: "Semua komponen contoh sedang jatuh tempo — lihat kolom kanan.",
      wk_none_due: "Belum ada yang jatuh tempo. Tunjukkan daftar hijau ini agar tidak bayar servis ganda.",
      tier_default: "Aktif default",
      tier_opt: "1-ketuk opsional",
      cmp_l2: "Keluhan umum di aplikasi lain",
      cmp_l3: "Desain Motofolio v1.0",
      price_free: "Rp 0",
      price_yr: "~Rp 79rb–99rb",
      price_lt: "~Rp 179rb–229rb",
      mailto_subject: "Saran Fitur / Minat Beta Motofolio",
      mailto_body: "Halo Yumika Software,\n\nSaya ingin memberi saran atau kabar saat beta Motofolio dibuka:\n- Kendaraan yang dipakai:\n- Saran fitur:\n",
    },
  };

  const TRANSLATIONS = {
    en: {
      skip_link: "Skip to main content",
      nav_menu: "Menu",
      nav_sim: "Simulator",
      nav_catalog: "Parts Catalog",
      nav_preview: "App Preview",
      nav_pricing: "Pricing",
      nav_faq: "FAQ",
      nav_status: "Status",
      nav_privacy: "Privacy",
      nav_home: "Home",
      nav_terms: "Terms",
      theme_to_dark: "Switch to dark theme",
      theme_to_light: "Switch to light theme",

      hero_title: "Never miss an oil change, registration date, or pay twice at the shop.",
      hero_sub: "One private service book for scooters, motorcycles, petrol, diesel, hybrid cars, and EVs. Free for 2 vehicles, ad-free, and zero background GPS.",
      hero_cta_primary: "Preview Mobile App",
      hero_cta_secondary: "Try Service Simulator",
      hero_note: "In active development by Yumika Software (Android & iOS). CSV export stays free forever.",

      veh_scooter_tab: "Scooter 160",
      veh_sport_tab: "Sport 250",
      veh_mpv_tab: "MPV 1.5",
      veh_ev_tab: "EV 72 kWh",
      mode_tracker: "Service Tracker",
      mode_workshop: "Shop Card (Anti-Upsell)",
      sim_sample_note: "Demo · 4 of 7 presets shown",
      odo_label: "Simulated odometer",
      slider_label: "Simulate distance driven since last log",
      jump_reset: "Reset",
      severe_title: "Heavy city traffic (0.75×)",
      severe_sub: "Shortens oil, CVT, and filter intervals",
      deck_label: "Live status across sample items",
      legend_ok: "OK",
      legend_warn: "Due soon",
      legend_danger: "Overdue",
      wk_subtitle: "Show this screen at the service counter before approving extra parts.",
      wk_odo_prefix: "Odometer",
      wk_ok_head: "Recently Changed — Skip for Now",
      wk_due_head: "Due or Overdue — Check Today",
      wk_warranty_kicker: "Active Part Warranty & Receipt",

      cat_heading: "50+ built-in parts and documents across 7 vehicle profiles",
      cat_lead: "Only 6–8 key reminders turn on by default so you are never spammed. Activate anything else in one tap — or add unlimited custom items.",
      pf_v1: "Scooter (CVT)",
      pf_v2: "Manual / Sport Moto",
      pf_v3: "Electric Moto (2W)",
      pf_v4: "Petrol Car",
      pf_v5: "Diesel Car / SUV",
      pf_v6: "Hybrid / PHEV",
      pf_v7: "Electric Car (BEV)",
      cat_t_engine: "Engine & Fluids",
      cat_t_drive: "Drivetrain & CVT",
      cat_t_chassis: "Brakes & Tires",
      cat_t_cooling: "Cooling & AC",
      cat_t_elec: "Electrical & EV",
      cat_t_docs: "Docs, Tax & Costs",
      cat_foot_title: "Plus unlimited custom items & everyday costs",
      cat_foot_body: "Add any custom modification, accessory, or local rule. Optional expense categories (tolls, parking, washes, accessories, fines) calculate true monthly cost and cost per km/mi without slowing down daily logging.",
      tier_default: "Active by default",
      tier_opt: "1-tap optional",

      app_heading: "See how Motofolio works in your hand",
      app_lead: "Interactive preview of the four core mobile screens planned for v1.0 on Android and iOS.",
      scr_home_t: "Garage & Reminders",
      scr_home_d: "Dual countdowns (km + estimated days), registration alerts, and monthly spend in one view.",
      scr_log_t: "5-Second Quick Log",
      scr_log_d: "Pre-filled fuel, EV charge, service, or expense entry with on-device receipt scan preview.",
      scr_shop_t: "Shop Card (Anti-Upsell)",
      scr_shop_d: "Separate green \"Skip\" items from due work and pull up active warranties in one tap.",
      scr_pdf_t: "Resale Passport PDF",
      scr_pdf_d: "Share clean chronological service proof, receipt thumbnails, and EV battery SoH% with buyers.",
      phone_note: "Pre-build interactive UI concept · sample figures",

      feat_heading: "Built for the pump, the shop counter, and resale day",
      feat_lead: "Every tool solves a real ownership headache while keeping data private on your phone.",
      b1_title: "Scan receipts and odometers right on your phone",
      b1_body: "Text recognition extracts cost, volume, date, and mileage into an editable preview. Receipt photos never leave your device for external AI servers.",
      b2_title: "Compare real part lifespan across replacements",
      b2_body: "See how long each tire, pad, or belt lasted against your previous set and keep warranty dates ready.",
      b3_title: "Tailored for local rules and EV charging",
      b3_body: "Automatic presets match your region and let you separate home AC from public DC fast-charging rates.",
      b4_title: "Offline dashboard warning-light guide",
      b4_body: "Check what red or amber symbols mean by the roadside without searching the web.",
      wl_i1_t: "Oil pressure",
      wl_i1_s: "Stop safely and check oil level",
      wl_i2_t: "Coolant temp",
      wl_i2_s: "Park and let engine cool",
      wl_i3_t: "Check engine",
      wl_i3_s: "Inspect soon if steady",
      wl_i4_t: "12V charging",
      wl_i4_s: "Test battery or alternator",

      story_heading: "From daily fill-ups to resale handover",
      story_lead: "Even if you forget to log for a month, your averages and history stay reliable.",
      st1_title: "Log missed fill-ups without ruining averages",
      st1_body: "Add past service dates freely and mark skipped fuel stops so real efficiency calculations stay accurate.",
      st1_inline: "Skipped fill-up excluded · weighted average preserved",
      st2_title: "Check history before approving shop extras",
      st2_body: "Open the Shop Card in one tap to see recently replaced parts, active warranties, and what is genuinely due.",
      st2_inline: "Last battery change saved · warranty date visible",
      st3_title: "Forecast due dates without draining battery",
      st3_body: "Recent odometer entries estimate your daily pace automatically — zero background GPS permissions required.",
      st3_inline: "0 location permissions · daily pace auto-recalibrated",
      st4_title: "Export a clean Resale Passport PDF",
      st4_body: "Hand buyers a chronological service log with odometer continuity, receipt photos, EV battery health, and tamper-check code.",
      st4_inline: "PDF dossier · receipt archive · verification code",

      radar_heading: "Spot sudden fuel drops before they cost you",
      radar_lead: "When a tank performs far worse than your usual baseline, Motofolio highlights it and suggests what to inspect first.",

      cmp_heading: "How Motofolio handles common tradeoffs",
      cmp_lead: "Design choices shaped by recurring feedback in vehicle-app reviews and owner forums (checked December 2026).",
      cmp_caption: "Comparison of common vehicle-app tradeoffs and Motofolio design choices",
      cmp_col_need: "Owner priority",
      cmp_col_common: "Common pain in other apps",
      cmp_col_moto: "Motofolio v1.0 design",
      cmp_r1_c1: "Free vehicles & ads",
      cmp_r1_c2: "Several apps cap free tier at 1 vehicle or show mid-entry ads.",
      cmp_r1_c3: "2 vehicles free forever with zero ads.",
      cmp_r2_c1: "Taking your data out",
      cmp_r2_c2: "Some apps lock CSV exports behind annual subscriptions.",
      cmp_r2_c3: "CSV export stays free on every tier.",
      cmp_r3_c1: "Battery & privacy",
      cmp_r3_c2: "Background GPS auto-track drains battery and logs transit trips.",
      cmp_r3_c3: "Zero background location permissions; odometer-driven forecasts.",
      cmp_r4_c1: "Android & iOS parity",
      cmp_r4_c2: "Some fuel logs lock reminders on iOS or skip iOS completely.",
      cmp_r4_c3: "Single Flutter codebase targeting identical Android and iOS rules.",
      cmp_r5_c1: "Past records & gaps",
      cmp_r5_c2: "Rigid pickers block pre-install service history.",
      cmp_r5_c3: "Enter any past date plus skipped-fill catch-up toggle.",

      price_heading: "Simple pricing, zero hidden fees",
      price_lead: "Planned pre-launch pricing. Final local prices will appear inside Google Play and the App Store before launch.",
      plan_free_name: "Free",
      plan_free_period: "Forever · Zero ads",
      pf1: "Up to 2 vehicles (any of the 7 profiles)",
      pf2: "Unlimited service, fuel, EV, tax & expense logs",
      pf3: "Dual countdown reminders & Shop Card",
      pf4: "Offline dashboard warning-light guide",
      pf5: "Free CSV export & private encrypted Google Drive backup",
      plan_cta: "See Launch Status",
      plan_yr_name: "Pro Annual",
      plan_best_tag: "Recommended",
      plan_yr_period: "Per year · 7-day trial when live",
      py1: "Unlimited vehicles in one garage",
      py2: "Watermark-free Resale Passport PDF with receipt photos",
      py3: "Cost-per-km/mi analytics & part lifespan comparisons",
      py4: "Unlimited on-device receipt & odometer scans",
      py5: "Renewal reminder before trial converts",
      plan_cta_yr: "Follow Progress",
      plan_lt_name: "Pro Lifetime",
      plan_lt_period: "One-time payment · no recurring fee",
      pl1: "All v1.0 Pro local features forever",
      pl2: "Private encrypted Google Drive backup forever",
      pl3: "No subscription required for offline ownership tools",
      price_footnote: "Future Cloud Sync note (v1.1): real-time multi-device sync and Family Garage involve ongoing server costs. When v1.1 launches, hosted features will be offered separately as an optional add-on or inside Pro Annual without removing any existing Lifetime local features.",

      faq_heading: "Frequently asked questions",
      q1: "How does Motofolio estimate service dates without GPS?",
      a1: "Each time you log fuel, EV charging, or a service, you record your real odometer reading (typed in seconds or scanned on-device). Motofolio averages your recent daily pace to estimate upcoming due dates and adjusts automatically with every new log.",
      q2: "Will all 50+ parts spam me with notifications?",
      a2: "No. Only 6–8 essential items turn on by default during setup (for example, engine oil, air filter, brakes, and annual registration). The rest of the catalog stays tucked away until you toggle them on in one tap — and you can add custom items freely.",
      q3: "Can I track tolls, parking, car washes, and modifications too?",
      a3: "Yes. Optional everyday expense categories let you record tolls, parking, washes, accessories, and insurance so your monthly spending and cost per km/mi stay accurate without cluttering quick fuel or service logs.",
      q4: "Will my data stay safe if I switch phones?",
      a4: "Yes. You can turn on optional encrypted backup to your own Google Drive account or save an encrypted backup file locally anytime. Standard CSV export also remains free so your history is never locked in.",
      q5: "When will Android and iOS be ready to download?",
      a5: "Motofolio is currently in active pre-release development. Android will open first through Google Play Closed Testing (14-day beta via Google Group, following the same process as DompetKu), followed by the iOS App Store after initial stability and feedback are validated.",

      st_badge: "In Active Development · Pre-Release v1.0",
      st_heading: "Built carefully before shipping",
      st_lead: "We are skipping early email waitlists while refining the automotive catalog and app experience. When the Android beta build is ready, testing will open transparently via a Google Group.",
      st_cta_email: "Suggest a Feature or Beta Interest",
      st_cta_studio: "Explore Yumika Software",
      st_hint: "Direct email: support@yumikasoftware.com · No newsletter spam or waitlist database.",
      rm_done: "Done",
      rm_now: "In Progress",
      rm_next: "Next",
      rm_plan: "Planned",
      rm1_t: "Market research & 50+-item automotive catalog",
      rm1_b: "Locked 7 vehicle profiles, 2-tier part defaults, optional TCO expenses, and strict ID/EN localization.",
      rm2_t: "App UI design & Flutter v1.0 build",
      rm2_b: "Implementing offline-first storage, on-device OCR confirmation, Shop Card, and Resale Passport PDF.",
      rm3_t: "Android 14-day closed beta (Google Group)",
      rm3_b: "Hands-on testing with real scooter, car, and EV owners to tune reminders before public release.",
      rm4_t: "Google Play & iOS App Store launch",
      rm4_b: "Android launches first, followed by iOS and later optional Cloud Sync & Family Garage (v1.1).",

      footer_copy: "© 2027 Yumika Software. Motofolio is in pre-launch development.",
      footer_privacy: "Privacy Policy",
      footer_terms: "Terms of Use",

      priv_title: "Privacy Policy",
      priv_meta: "Effective date: January 2, 2027 · Controller: Yumika Software · Contact: privacy@yumikasoftware.com",
      priv_intro: "Motofolio is developed by Yumika Software as a local-first vehicle service book, fuel/EV charging log, expense tracker, and document reminder application for Android and iOS. This policy explains what data is processed on your device, when optional cloud backup is used, and your rights under Indonesia's Personal Data Protection Law (UU PDP) and the GDPR.",
      priv_h1: "1. Data You Store in the App",
      priv_p1: "Vehicle profiles, odometer readings, service records, fuel or EV charging logs, optional everyday expenses, part warranties, document expiry dates, optional receipt/document photos, and notes are stored locally on your device in an internal SQLite database. Yumika Software does not operate a server that collects or reads your vehicle logs in v1.0.",
      priv_h2: "2. Permissions & On-Device OCR",
      priv_li_loc: "Location / GPS: Motofolio v1.0 does not request fine or background location permissions.",
      priv_li_cam: "Camera & Photos: Accessed only when you choose to capture or attach a receipt, odometer, or document photo via the system picker or camera intent. Text recognition runs on-device (Google ML Kit on Android; Apple Vision on iOS). Images are never uploaded to Yumika Software or third-party AI servers.",
      priv_li_notif: "Notifications: Used solely for local maintenance, warranty, and document expiry reminders you configure.",
      priv_li_ads: "Advertising ID & Trackers: Motofolio contains zero third-party advertising SDKs, behavioral analytics SDKs, or heatmap trackers.",
      priv_h3: "3. Optional Google Drive Backup & Limited Use Disclosure",
      priv_p3: "If you manually enable Google Drive Backup, Motofolio requests only the non-sensitive app-specific scope (drive.appdata) to store and restore an encrypted backup file inside your own Google Drive account. Motofolio cannot see, read, or modify any other files in your Drive. Our use and transfer of information received from Google APIs adheres strictly to the Google API Services User Data Policy, including the Limited Use requirements.",
      priv_h4: "4. Diagnostics & Bug Reports",
      priv_p4: "When you voluntarily share a diagnostic summary for support, Motofolio excludes personally identifiable information (PII). Diagnostic snippets contain only app version, build channel, OS version, database schema version, anonymous record counts, and sanitized error messages. Vehicle plate numbers, VINs, costs, photos, and tokens are excluded.",
      priv_h5: "5. Website & Pre-Launch Contact",
      priv_p5: "This website does not run an email waitlist form, waitlist spreadsheet, or advertising trackers. It uses privacy-friendly Cloudflare Web Analytics (no cookies or personal profiles) for aggregate traffic counts. We only receive your email address if you choose to write to support@yumikasoftware.com or privacy@yumikasoftware.com.",
      priv_h6: "6. Purchases & Billing",
      priv_p6: "Optional Pro purchases are processed exclusively by Google Play Billing or Apple StoreKit. Yumika Software never receives or stores your payment card details.",
      priv_h7: "7. Retention, Export & Deletion Rights",
      priv_p7: "You control your data directly inside the app: you may export a CSV copy, delete individual vehicles or logs, remove your Google Drive backup from Drive settings or inside the app, and revoke Google account access anytime via Google Account security settings. For privacy inquiries under UU PDP or GDPR, email privacy@yumikasoftware.com.",
      priv_h8: "8. Changes to This Policy",
      priv_p8: "If future updates introduce opt-in features such as Cloud Sync, Family Garage, or Manual Trip GPS (v1.1+), this policy will be updated clearly before those features launch, with updated effective dates and clear consent prompts inside the app.",

      terms_title: "Terms of Use",
      terms_meta: "Effective date: January 2, 2027 · Publisher: Yumika Software · Contact: support@yumikasoftware.com",
      terms_intro: "By using the Motofolio website or mobile application provided by Yumika Software, you agree to these Terms of Use.",
      terms_h1: "1. Informational Maintenance Tool Only",
      terms_p1: "Motofolio provides personal record-keeping, preset maintenance intervals, rolling odometer forecasts, fuel-drop alerts, and an offline dashboard warning-light reference for informational convenience only. It does not replace your vehicle manufacturer's owner manual, official inspection/tax agencies, or advice from a qualified mechanic. Always verify safety-critical repairs, fluid specifications, and legal renewal deadlines independently.",
      terms_h2: "2. User Ownership & Backups",
      terms_p2: "You retain full ownership of all records, photos, and PDFs you enter or export in Motofolio. Because v1.0 stores data locally on your device, you are responsible for keeping regular backups (for example, via optional encrypted Google Drive appData backup or local CSV/backup exports).",
      terms_h3: "3. Resale Passport PDF & OCR Accuracy",
      terms_p3: "Resale Passport PDFs reflect user-entered records and checksums generated at export time; Yumika Software does not independently verify vehicle condition, mileage authenticity, or workshop invoices. On-device OCR suggestions may contain errors on blurry or faded receipts and should always be reviewed before saving.",
      terms_h4: "4. Optional Pro Purchases & Subscriptions",
      terms_li1: "All in-app purchases (Pro Annual subscription and Pro Lifetime one-time purchase) are billed through Google Play or the Apple App Store and subject to each store's payment and refund policies.",
      terms_li2: "Annual subscriptions renew automatically unless cancelled at least 24 hours before the end of the current billing period inside your Google Play or App Store account settings.",
      terms_li3: "Lifetime purchases cover all v1.0 local Pro features and personal Google Drive/local backup indefinitely. Any future hosted services with ongoing server costs (such as v1.1 real-time Cloud Sync or Family Garage) will be offered transparently as a separate optional add-on or annual plan without removing purchased local Lifetime features.",
      terms_h5: "5. Acceptable Use",
      terms_p5: "Do not misuse Motofolio to submit unlawful content, reverse-engineer license checks, or falsely represent a self-logged PDF export as a manufacturer- or government-certified document.",
      terms_h6: "6. Limitation of Liability & Contact",
      terms_p6: "Motofolio is provided \"as is\" without warranties of uninterrupted reminders (mobile OS battery restrictions may delay local notifications). To the maximum extent permitted by applicable law, Yumika Software is not liable for indirect losses, late tax fines, or mechanical failures. Questions about these terms can be sent to support@yumikasoftware.com.",
    },
    id: {
      skip_link: "Loncat ke konten utama",
      nav_menu: "Menu",
      nav_sim: "Simulasi",
      nav_catalog: "Katalog Part",
      nav_preview: "Pratinjau App",
      nav_pricing: "Harga",
      nav_faq: "FAQ",
      nav_status: "Status",
      nav_privacy: "Privasi",
      nav_home: "Beranda",
      nav_terms: "Ketentuan",
      theme_to_dark: "Ganti ke tema gelap",
      theme_to_light: "Ganti ke tema terang",

      hero_title: "Jangan sampai lupa ganti oli, telat pajak STNK, atau bayar dua kali di bengkel.",
      hero_sub: "Satu buku servis pribadi untuk skutik matic, motor sport, motor listrik, mobil bensin, diesel, hybrid, hingga EV. Gratis 2 kendaraan, tanpa iklan, tanpa GPS latar belakang.",
      hero_cta_primary: "Lihat Pratinjau Aplikasi",
      hero_cta_secondary: "Coba Simulasi Servis",
      hero_note: "Sedang dikembangkan oleh Yumika Software (Android & iOS). Ekspor CSV tetap gratis selamanya.",

      veh_scooter_tab: "Skutik 160",
      veh_sport_tab: "Sport 250",
      veh_mpv_tab: "MPV 1.5",
      veh_ev_tab: "EV 72 kWh",
      mode_tracker: "Pantau Servis",
      mode_workshop: "Kartu Bengkel (Anti-Upsell)",
      sim_sample_note: "Demo · 4 dari 7 profil kendaraan",
      odo_label: "Simulasi angka odometer",
      slider_label: "Simulasi jarak tempuh sejak catatan terakhir",
      jump_reset: "Reset",
      severe_title: "Faktor macet berat (0,75×)",
      severe_sub: "Memperpendek interval oli, CVT & filter",
      deck_label: "Status langsung komponen contoh",
      legend_ok: "Aman",
      legend_warn: "Segera",
      legend_danger: "Lewat batas",
      wk_subtitle: "Tunjukkan layar ini ke mekanik sebelum setuju ganti suku cadang tambahan.",
      wk_odo_prefix: "Odometer",
      wk_ok_head: "Sudah Baru — Jangan Ganti Dulu",
      wk_due_head: "Jatuh Tempo — Perlu Dicek Hari Ini",
      wk_warranty_kicker: "Garansi Part Aktif & Foto Struk",

      cat_heading: "50+ komponen & dokumen bawaan untuk 7 jenis kendaraan",
      cat_lead: "Saat awal daftar, hanya 6–8 pengingat penting yang otomatis aktif agar tidak spam. Sisanya tinggal aktifkan 1-ketuk — atau tambah item custom bebas.",
      pf_v1: "Skutik Matic",
      pf_v2: "Motor Manual / Sport",
      pf_v3: "Motor Listrik (EV 2W)",
      pf_v4: "Mobil Bensin",
      pf_v5: "Mobil Diesel / SUV",
      pf_v6: "Mobil Hybrid / PHEV",
      pf_v7: "Mobil Listrik (BEV)",
      cat_t_engine: "Mesin & Pelumas",
      cat_t_drive: "CVT, Transmisi & Rantai",
      cat_t_chassis: "Rem, Ban & Kaki-Kaki",
      cat_t_cooling: "Pendingin, AC & Sabuk",
      cat_t_elec: "Kelistrikan & Baterai EV",
      cat_t_docs: "Dokumen, Pajak & Biaya",
      cat_foot_title: "Ditambah item custom bebas & biaya harian opsional",
      cat_foot_body: "Bebas catat modifikasi, aksesori, atau jadwal perawatan khusus. Kategori biaya harian (tol, parkir, cuci, aksesori, denda) menghitung biaya nyata per bulan dan per km tanpa memperlambat input harian.",
      tier_default: "Aktif default",
      tier_opt: "1-ketuk opsional",

      app_heading: "Lihat langsung tampilan Motofolio di genggaman Anda",
      app_lead: "Pratinjau interaktif empat layar utama yang dirancang untuk Motofolio v1.0 di Android dan iOS.",
      scr_home_t: "Garasi & Pengingat",
      scr_home_d: "Hitung mundur ganda (km + estimasi hari), pengingat STNK, dan total biaya bulanan dalam satu layar.",
      scr_log_t: "Catat Cepat <5 Detik",
      scr_log_d: "Input BBM, cas EV, servis, atau biaya harian dengan saran otomatis & pratinjau scan struk lokal.",
      scr_shop_t: "Kartu Bengkel (Anti-Upsell)",
      scr_shop_d: "Pisahkan daftar hijau \"Belum perlu\" dari yang jatuh tempo plus masa garansi aktif dalam sekali ketuk.",
      scr_pdf_t: "Paspor Jual Kembali PDF",
      scr_pdf_d: "Kirim bukti riwayat servis rapi, foto struk, dan kesehatan baterai EV (SoH%) ke calon pembeli.",
      phone_note: "Konsep antarmuka interaktif pra-build · angka contoh",

      feat_heading: "Dirancang untuk SPBU, meja bengkel, dan saat jual kembali",
      feat_lead: "Setiap fitur menyelesaikan masalah nyata pemilik kendaraan tanpa mengirim data pribadi ke server luar.",
      b1_title: "Pindai struk dan odometer langsung di ponsel",
      b1_body: "Pengenalan teks membaca biaya, liter, tanggal, dan kilometer ke pratinjau yang bisa diedit. Foto struk tidak dikirim ke server AI luar.",
      b2_title: "Bandingkan umur pakai suku cadang antarganti",
      b2_body: "Lihat ketahanan ban, kampas rem, atau v-belt dibanding set sebelumnya sekaligus simpan masa garansi aktif.",
      b3_title: "Sesuai aturan Indonesia & tarif cas EV",
      b3_body: "Preset otomatis menyesuaikan kebutuhan lokal dan memisahkan tarif charger rumah AC dari SPKLU DC fast.",
      b4_title: "Panduan lampu indikator dasbor offline",
      b4_body: "Cek arti simbol merah atau kuning di panel instrumen tanpa perlu mencari di internet saat di tepi jalan.",
      wl_i1_t: "Tekanan oli",
      wl_i1_s: "Menepi aman dan cek volume oli",
      wl_i2_t: "Suhu coolant",
      wl_i2_s: "Parkir dan dinginkan mesin",
      wl_i3_t: "Cek mesin",
      wl_i3_s: "Periksa segera jika menyala terus",
      wl_i4_t: "Pengisian aki 12V",
      wl_i4_s: "Cek kondisi aki atau alternator",

      story_heading: "Dari isi bensin harian sampai serah terima jual kembali",
      story_lead: "Meski sempat lupa mencatat sebulan, rata-rata konsumsi dan riwayat servis tetap akurat.",
      st1_title: "Isi BBM terlewat tanpa merusak rata-rata",
      st1_body: "Bebas masukkan tanggal servis lampau dan tandai pengisian yang terlewat agar hitungan km/L tetap benar.",
      st1_inline: "Pengisian terlewat dikecualikan · rata-rata tetap akurat",
      st2_title: "Cek riwayat sebelum setuju servis tambahan",
      st2_body: "Buka Kartu Bengkel sekali ketuk untuk melihat part yang baru diganti, garansi aktif, dan yang memang jatuh tempo.",
      st2_inline: "Ganti aki terakhir tercatat · tanggal garansi jelas",
      st3_title: "Prediksi jatuh tempo tanpa menguras baterai",
      st3_body: "Catatan odometer terbaru otomatis memperkirakan laju harian Anda — tanpa izin lokasi GPS latar belakang.",
      st3_inline: "0 izin lokasi · laju harian menyesuaikan otomatis",
      st4_title: "Ekspor Paspor Jual Kembali PDF yang rapi",
      st4_body: "Berikan riwayat kronologis lengkap dengan kelangsungan odometer, foto struk, SoH baterai EV, dan kode cek keutuhan file.",
      st4_inline: "Dokumen PDF · arsip foto struk · kode verifikasi",

      radar_heading: "Deteksi bensin boros mendadak sebelum biaya membengkak",
      radar_lead: "Saat satu pengisian jauh lebih boros dari kebiasaan kendaraan Anda, Motofolio menandainya dan menyarankan hal pertama yang perlu dicek.",

      cmp_heading: "Cara Motofolio menyikapi kompromi umum",
      cmp_lead: "Pilihan desain berdasarkan keluhan berulang pada ulasan aplikasi kendaraan dan forum pemilik (dicek Desember 2026).",
      cmp_caption: "Perbandingan keluhan umum aplikasi kendaraan dan pilihan desain Motofolio",
      cmp_col_need: "Prioritas pemilik",
      cmp_col_common: "Keluhan umum di aplikasi lain",
      cmp_col_moto: "Desain Motofolio v1.0",
      cmp_r1_c1: "Kendaraan gratis & iklan",
      cmp_r1_c2: "Beberapa aplikasi membatasi 1 kendaraan gratis atau memunculkan iklan saat mencatat.",
      cmp_r1_c3: "2 kendaraan gratis selamanya dan tanpa iklan.",
      cmp_r2_c1: "Mengambil data sendiri",
      cmp_r2_c2: "Sebagian aplikasi mengunci ekspor CSV di paket berbayar.",
      cmp_r2_c3: "Ekspor CSV tetap gratis di semua paket.",
      cmp_r3_c1: "Baterai & privasi",
      cmp_r3_c2: "Pelacakan GPS latar belakang menguras baterai dan ikut merekam perjalanan umum.",
      cmp_r3_c3: "Tanpa izin lokasi latar belakang; prediksi dari angka odometer.",
      cmp_r4_c1: "Setara Android & iOS",
      cmp_r4_c2: "Ada aplikasi yang mengunci pengingat di iOS atau belum tersedia di iOS.",
      cmp_r4_c3: "Satu basis kode Flutter dengan fitur sama di Android dan iOS.",
      cmp_r5_c1: "Riwayat lama & jeda",
      cmp_r5_c2: "Pemilih tanggal kaku menghambat input servis sebelum instalasi.",
      cmp_r5_c3: "Bebas pilih tanggal lampau ditambah penanda pengisian terlewat.",

      price_heading: "Harga jujur, tanpa biaya tersembunyi",
      price_lead: "Estimasi harga pra-rilis. Harga final akan tampil di Google Play dan App Store sebelum rilis publik.",
      plan_free_name: "Gratis",
      plan_free_period: "Selamanya · Tanpa iklan",
      pf1: "Hingga 2 kendaraan (bebas pilih dari 7 profil)",
      pf2: "Catatan servis, BBM, EV, STNK & biaya harian tanpa batas",
      pf3: "Pengingat hitung mundur ganda & Kartu Bengkel",
      pf4: "Panduan lampu indikator dasbor offline",
      pf5: "Ekspor CSV gratis & cadangan terenkripsi Google Drive pribadi",
      plan_cta: "Lihat Status Rilis",
      plan_yr_name: "Pro Tahunan",
      plan_best_tag: "Disarankan",
      plan_yr_period: "Per tahun · uji coba 7 hari saat rilis",
      py1: "Kendaraan tanpa batas dalam satu garasi",
      py2: "Paspor Jual Kembali PDF tanpa watermark + foto struk",
      py3: "Analitik biaya/km & perbandingan umur suku cadang",
      py4: "Pindai struk & odometer lokal tanpa batas",
      py5: "Pengingat sebelum masa uji coba berakhir",
      plan_cta_yr: "Ikuti Perkembangan",
      plan_lt_name: "Pro Selamanya",
      plan_lt_period: "Sekali bayar · tanpa langganan rutin",
      pl1: "Seluruh fitur Pro lokal v1.0 selamanya",
      pl2: "Cadangan terenkripsi Google Drive pribadi selamanya",
      pl3: "Tanpa biaya bulanan untuk alat perawatan offline",
      price_footnote: "Catatan Cloud Sync (v1.1): sinkronisasi multi-perangkat dan Garasi Keluarga memerlukan biaya server berkelanjutan. Saat v1.1 hadir, fitur cloud tersebut dipisahkan sebagai add-on opsional atau bagian dari Pro Tahunan tanpa menghapus fitur lokal Pro Selamanya yang sudah dibeli.",

      faq_heading: "Pertanyaan yang sering diajukan",
      q1: "Bagaimana Motofolio memperkirakan tanggal servis tanpa GPS?",
      a1: "Setiap kali Anda mencatat BBM, cas EV, atau servis, Anda memasukkan angka odometer sebenarnya (diketik cepat atau dipindai langsung di perangkat). Motofolio menghitung rata-rata km/hari terbaru dan menyesuaikan jadwal otomatis setiap ada catatan baru.",
      q2: "Apakah 50+ komponen itu akan bikin notifikasi jadi spam?",
      a2: "Tidak. Saat awal pakai, hanya 6–8 item terpenting yang otomatis aktif (misalnya oli mesin, filter udara, rem, dan pajak STNK). Sisa katalog tetap rapi sampai Anda mengaktifkannya 1-ketuk — dan Anda bebas menambah item custom.",
      q3: "Apakah bisa sekalian catat tol, parkir, cuci, dan modifikasi?",
      a3: "Bisa. Kategori biaya harian opsional memungkinkan Anda mencatat tol, parkir, cuci kendaraan, aksesori, dan asuransi agar biaya nyata per bulan dan per km akurat tanpa mengganggu input cepat BBM atau servis.",
      q4: "Apakah data aman jika saya ganti ponsel?",
      a4: "Ya. Anda bisa mengaktifkan cadangan terenkripsi opsional ke akun Google Drive pribadi atau menyimpan berkas cadangan terenkripsi lokal kapan saja. Ekspor CSV juga tetap gratis selamanya.",
      q5: "Kapan versi Android dan iOS bisa diunduh?",
      a5: "Motofolio saat ini masih dalam tahap pengembangan pra-rilis. Android akan dibuka lebih dulu melalui uji coba tertutup Google Play (14 hari via Google Group seperti pola DompetKu), lalu disusul Apple App Store setelah stabilitas dan masukan pengguna awal tervalidasi.",

      st_badge: "Sedang Dalam Pengembangan · Pra-Rilis v1.0",
      st_heading: "Dimatangkan dulu sebelum rilis",
      st_lead: "Kami sengaja tidak membuka form waitlist email dulu agar fokus memantapkan katalog otomotif dan alur aplikasi. Saat build beta Android siap, uji coba akan dibuka transparan lewat Google Group.",
      st_cta_email: "Kirim Saran / Minat Beta",
      st_cta_studio: "Lihat Produk Yumika Software",
      st_hint: "Email langsung: support@yumikasoftware.com · Tanpa spam newsletter atau basis data waitlist.",
      rm_done: "Selesai",
      rm_now: "Berjalan",
      rm_next: "Berikutnya",
      rm_plan: "Terjadwal",
      rm1_t: "Riset pasar & katalog 50+ komponen otomotif",
      rm1_b: "7 profil kendaraan, sistem default 2 lapis, biaya harian opsional, dan pemisahan konteks ID/EN sudah terkunci.",
      rm2_t: "Desain UI aplikasi & pengembangan Flutter v1.0",
      rm2_b: "Membangun penyimpanan lokal, scan struk di perangkat, Kartu Bengkel, dan Paspor Jual Kembali PDF.",
      rm3_t: "Uji beta tertutup Android 14 hari (Google Group)",
      rm3_b: "Pengujian langsung bersama pemilik skutik, mobil, dan EV untuk menyempurnakan pengingat sebelum rilis publik.",
      rm4_t: "Rilis Google Play & Apple App Store",
      rm4_b: "Android rilis lebih dulu, disusul iOS, lalu opsi Cloud Sync & Garasi Keluarga (v1.1).",

      footer_copy: "© 2027 Yumika Software. Motofolio sedang dalam pengembangan pra-rilis.",
      footer_privacy: "Kebijakan Privasi",
      footer_terms: "Ketentuan Penggunaan",

      priv_title: "Kebijakan Privasi",
      priv_meta: "Tanggal berlaku: 2 Januari 2027 · Pengendali data: Yumika Software · Kontak: privacy@yumikasoftware.com",
      priv_intro: "Motofolio dikembangkan oleh Yumika Software sebagai aplikasi buku servis kendaraan, catatan BBM/pengisian EV, pencatatan biaya, dan pengingat dokumen berbasis penyimpanan lokal untuk Android dan iOS. Kebijakan ini menjelaskan data yang diproses di perangkat Anda, saat cadangan cloud opsional digunakan, serta hak Anda berdasarkan UU Pelindungan Data Pribadi (UU PDP) dan GDPR.",
      priv_h1: "1. Data yang Anda Simpan di Aplikasi",
      priv_p1: "Profil kendaraan, bacaan odometer, catatan servis, log BBM atau pengisian EV, biaya harian opsional, garansi suku cadang, tanggal kedaluwarsa dokumen, foto struk/dokumen opsional, dan catatan disimpan secara lokal di perangkat Anda pada basis data SQLite internal. Pada v1.0, Yumika Software tidak mengoperasikan server yang mengumpulkan atau membaca catatan kendaraan Anda.",
      priv_h2: "2. Izin Perangkat & OCR Lokal",
      priv_li_loc: "Lokasi / GPS: Motofolio v1.0 tidak meminta izin lokasi presisi maupun lokasi latar belakang.",
      priv_li_cam: "Kamera & Foto: Hanya diakses saat Anda memilih mengambil atau melampirkan foto struk, odometer, atau dokumen lewat pemilih sistem atau kamera. Pengenalan teks berjalan langsung di perangkat (Google ML Kit di Android; Apple Vision di iOS). Gambar tidak pernah diunggah ke Yumika Software atau server AI pihak ketiga.",
      priv_li_notif: "Notifikasi: Hanya digunakan untuk pengingat lokal perawatan, garansi, dan masa berlaku dokumen yang Anda atur.",
      priv_li_ads: "ID Iklan & Pelacak: Motofolio tidak memuat SDK iklan pihak ketiga, SDK analitik perilaku, maupun pelacak heatmap.",
      priv_h3: "3. Cadangan Google Drive Opsional & Pengungkapan Limited Use",
      priv_p3: "Jika Anda mengaktifkan Cadangan Google Drive secara manual, Motofolio hanya meminta cakupan non-sensitif khusus aplikasi (drive.appdata) untuk menyimpan dan memulihkan berkas cadangan terenkripsi di akun Google Drive Anda sendiri. Motofolio tidak dapat melihat, membaca, atau mengubah berkas lain di Drive Anda. Penggunaan dan transfer informasi yang diterima dari Google API mematuhi Kebijakan Data Pengguna Layanan Google API, termasuk ketentuan Limited Use.",
      priv_h4: "4. Diagnostik & Laporan Bug",
      priv_p4: "Saat Anda secara sukarela membagikan ringkasan diagnostik untuk dukungan teknis, Motofolio mengecualikan informasi identitas pribadi (PII). Cuplikan diagnostik hanya memuat versi aplikasi, kanal build, versi OS, versi skema basis data, jumlah catatan anonim, dan pesan galat yang telah disanitasi. Nomor pelat, VIN, biaya, foto, dan token dikecualikan.",
      priv_h5: "5. Situs Web & Kontak Pra-Rilis",
      priv_p5: "Situs web ini tidak menjalankan formulir daftar tunggu email, spreadsheet waitlist, maupun pelacak iklan. Kami hanya memakai Cloudflare Web Analytics (tanpa cookie atau profil pribadi) untuk statistik kunjungan agregat. Kami hanya menerima alamat email Anda jika Anda sendiri memilih mengirim email ke support@yumikasoftware.com atau privacy@yumikasoftware.com.",
      priv_h6: "6. Pembelian & Penagihan",
      priv_p6: "Pembelian Pro opsional diproses sepenuhnya oleh Google Play Billing atau Apple StoreKit. Yumika Software tidak pernah menerima atau menyimpan rincian kartu pembayaran Anda.",
      priv_h7: "7. Retensi, Ekspor & Hak Penghapusan",
      priv_p7: "Anda mengendalikan data langsung dari dalam aplikasi: Anda dapat mengekspor salinan CSV, menghapus kendaraan atau catatan satuan, menghapus cadangan Google Drive lewat pengaturan Drive atau dari aplikasi, serta mencabut akses akun Google kapan saja melalui pengaturan keamanan Akun Google. Untuk pertanyaan privasi sesuai UU PDP atau GDPR, hubungi privacy@yumikasoftware.com.",
      priv_h8: "8. Perubahan Kebijakan",
      priv_p8: "Jika pembaruan mendatang menghadirkan fitur opt-in seperti Cloud Sync, Garasi Keluarga, atau GPS Perjalanan Manual (v1.1+), kebijakan ini akan diperbarui secara jelas sebelum fitur tersebut diluncurkan, lengkap dengan tanggal berlaku terbaru dan konfirmasi persetujuan di dalam aplikasi.",

      terms_title: "Ketentuan Penggunaan",
      terms_meta: "Tanggal berlaku: 2 Januari 2027 · Penerbit: Yumika Software · Kontak: support@yumikasoftware.com",
      terms_intro: "Dengan menggunakan situs web atau aplikasi seluler Motofolio yang disediakan oleh Yumika Software, Anda menyetujui Ketentuan Penggunaan ini.",
      terms_h1: "1. Alat Catatan Informatif Saja",
      terms_p1: "Motofolio menyediakan pencatatan pribadi, preset interval perawatan, prediksi laju odometer, peringatan BBM boros mendadak, dan referensi lampu indikator dasbor offline hanya untuk kemudahan informasi. Aplikasi ini tidak menggantikan buku panduan pabrikan, instansi pajak/inspeksi resmi, atau saran mekanik berkualifikasi. Selalu verifikasi perbaikan terkait keselamatan, spesifikasi fluida, dan tenggat pajak secara mandiri.",
      terms_h2: "2. Kepemilikan Pengguna & Cadangan",
      terms_p2: "Anda tetap memegang kepemilikan penuh atas seluruh catatan, foto, dan PDF yang Anda masukkan atau ekspor di Motofolio. Karena v1.0 menyimpan data secara lokal di perangkat Anda, Anda bertanggung jawab menjaga cadangan berkala (misalnya melalui cadangan terenkripsi opsional appData Google Drive atau ekspor CSV/cadangan lokal).",
      terms_h3: "3. Paspor Jual Kembali PDF & Akurasi OCR",
      terms_p3: "Paspor Jual Kembali PDF mencerminkan catatan yang dimasukkan pengguna dan checksum yang dibuat saat ekspor; Yumika Software tidak memverifikasi kondisi kendaraan, keaslian kilometer, atau faktur bengkel secara independen. Saran OCR di perangkat dapat keliru pada struk buram atau pudar dan harus selalu diperiksa sebelum disimpan.",
      terms_h4: "4. Pembelian Pro Opsional & Langganan",
      terms_li1: "Seluruh pembelian dalam aplikasi (langganan Pro Tahunan dan pembelian sekali bayar Pro Selamanya) ditagihkan melalui Google Play atau Apple App Store serta tunduk pada kebijakan pembayaran dan pengembalian dana masing-masing store.",
      terms_li2: "Langganan tahunan diperpanjang otomatis kecuali dibatalkan minimal 24 jam sebelum akhir periode penagihan berjalan melalui pengaturan akun Google Play atau App Store Anda.",
      terms_li3: "Pembelian Pro Selamanya mencakup seluruh fitur lokal Pro v1.0 dan cadangan pribadi Google Drive/lokal tanpa batas waktu. Layanan hosting masa depan yang menimbulkan biaya server berkelanjutan (seperti Cloud Sync real-time atau Garasi Keluarga v1.1) akan ditawarkan secara transparan sebagai add-on opsional terpisah atau paket tahunan tanpa menghapus fitur lokal Pro Selamanya yang telah dibeli.",
      terms_h5: "5. Penggunaan yang Diperbolehkan",
      terms_p5: "Dilarang menyalahgunakan Motofolio untuk menyimpan konten melanggar hukum, melakukan rekayasa balik terhadap pemeriksaan lisensi, atau mengklaim PDF ekspor catatan mandiri sebagai dokumen tersertifikasi pabrikan maupun pemerintah.",
      terms_h6: "6. Batasan Tanggung Jawab & Kontak",
      terms_p6: "Motofolio disediakan \"sebagaimana adanya\" tanpa jaminan pengingat tanpa gangguan (pembatasan baterai OS seluler dapat menunda notifikasi lokal). Sejauh diizinkan oleh hukum yang berlaku, Yumika Software tidak bertanggung jawab atas kerugian tidak langsung, denda keterlambatan pajak, atau kerusakan mekanis. Pertanyaan terkait ketentuan ini dapat dikirim ke support@yumikasoftware.com.",
    },
  };

  /* =========================================================
     54-Item Automotive Catalog Data (6 Systems, EN/ID separated)
     ========================================================= */
  const CATALOG_DATA = {
    engine: [
      { id: "EngOil", name: { en: "Engine oil", id: "Oli mesin" }, intv: { en: "3k–6k mi / 6 mo", id: "2.500–10.000 km / 6 bln" }, tier: "default", tags: { en: ["Scooter", "Moto", "Petrol", "Diesel", "Hybrid"], id: ["Skutik", "Sport", "Bensin", "Diesel", "Hybrid"] } },
      { id: "OilFlt", name: { en: "Oil filter", id: "Filter oli" }, intv: { en: "3k–6k mi / 6–12 mo", id: "6.000–10.000 km / 6–12 bln" }, tier: "default", tags: { en: ["Moto", "Petrol", "Diesel", "Hybrid"], id: ["Sport", "Bensin", "Diesel", "Hybrid"] } },
      { id: "AirFlt", name: { en: "Engine air filter", id: "Filter udara mesin" }, intv: { en: "12,000 mi / 12 mo", id: "12.000–20.000 km / 12 bln" }, tier: "default", tags: { en: ["Scooter", "Moto", "Petrol", "Diesel", "Hybrid"], id: ["Skutik", "Sport", "Bensin", "Diesel", "Hybrid"] } },
      { id: "Spark", name: { en: "Spark plugs", id: "Busi" }, intv: { en: "20,000 mi / 24 mo", id: "8.000–30.000 km / 24 bln" }, tier: "opt", tags: { en: ["Scooter", "Moto", "Petrol", "Hybrid"], id: ["Skutik", "Sport", "Bensin", "Hybrid"] } },
      { id: "FuelPet", name: { en: "Petrol fuel filter", id: "Filter bensin" }, intv: { en: "25,000 mi / 24 mo", id: "20.000–40.000 km / 24 bln" }, tier: "opt", tags: { en: ["Scooter", "Moto", "Petrol", "Hybrid"], id: ["Skutik", "Sport", "Bensin", "Hybrid"] } },
      { id: "FuelDsl", name: { en: "Diesel fuel filter", id: "Filter solar" }, intv: { en: "10,000 mi / 12 mo", id: "10.000–20.000 km / 12 bln" }, tier: "default", tags: { en: ["Diesel"], id: ["Diesel"] } },
      { id: "WaterSep", name: { en: "Fuel water separator drain", id: "Pemisah air / drain solar" }, intv: { en: "6,000 mi / 6 mo", id: "10.000 km / 6 bln" }, tier: "opt", tags: { en: ["Diesel"], id: ["Diesel"] } },
      { id: "Throttle", name: { en: "Throttle body & injector clean", id: "Servis throttle body / injektor" }, intv: { en: "15,000 mi / 18 mo", id: "15.000–25.000 km / 18 bln" }, tier: "opt", tags: { en: ["Scooter", "Moto", "Petrol", "Diesel"], id: ["Skutik", "Sport", "Bensin", "Diesel"] } },
      { id: "Valve", name: { en: "Valve clearance check", id: "Setel klep" }, intv: { en: "20,000 mi / 24 mo", id: "20.000–40.000 km / 24 bln" }, tier: "opt", tags: { en: ["Scooter", "Moto", "Petrol", "Diesel"], id: ["Skutik", "Sport", "Bensin", "Diesel"] } },
      { id: "EGR", name: { en: "EGR / DPF inspection", id: "Cek EGR / DPF / emisi" }, intv: { en: "25,000 mi / 24 mo", id: "40.000 km / 24 bln" }, tier: "opt", tags: { en: ["Diesel"], id: ["Diesel"] } },
    ],
    drivetrain: [
      { id: "GearOil", name: { en: "Scooter final drive / gear oil", id: "Oli gardan (transmisi skutik)" }, intv: { en: "3,700 mi / 6 mo", id: "6.000 km / 6 bln" }, tier: "default", tags: { en: ["Scooter"], id: ["Skutik"] } },
      { id: "CVTClean", name: { en: "CVT inspection & cleaning", id: "Servis & bersihkan CVT" }, intv: { en: "4,000 mi / 6 mo", id: "6.000–8.000 km / 6 bln" }, tier: "default", tags: { en: ["Scooter"], id: ["Skutik"] } },
      { id: "VBelt", name: { en: "CVT drive belt", id: "V-belt CVT" }, intv: { en: "15,000 mi / 24 mo", id: "24.000 km / 24 bln" }, tier: "opt", tags: { en: ["Scooter", "EV 2W"], id: ["Skutik", "EV 2W"] } },
      { id: "Rollers", name: { en: "CVT rollers & clutch shoes", id: "Roller & kampas ganda" }, intv: { en: "12,000 mi / 18 mo", id: "16.000–24.000 km / 18 bln" }, tier: "opt", tags: { en: ["Scooter"], id: ["Skutik"] } },
      { id: "ChainLube", name: { en: "Drive chain lube & tension", id: "Pelumasan & setel rantai" }, intv: { en: "600 mi / 1 mo", id: "1.000–1.500 km / 1 bln" }, tier: "default", tags: { en: ["Moto", "EV 2W"], id: ["Sport", "EV 2W"] } },
      { id: "ChainKit", name: { en: "Chain & sprocket kit", id: "Paket rantai & gir" }, intv: { en: "15,000 mi / 24 mo", id: "18.000–25.000 km / 24 bln" }, tier: "opt", tags: { en: ["Moto", "EV 2W"], id: ["Sport", "EV 2W"] } },
      { id: "TransFl", name: { en: "Transmission fluid (AT/CVT/MT)", id: "Oli transmisi (AT/CVT/MT)" }, intv: { en: "25,000 mi / 36 mo", id: "40.000 km / 24–36 bln" }, tier: "opt", tags: { en: ["Petrol", "Diesel", "Hybrid"], id: ["Bensin", "Diesel", "Hybrid"] } },
      { id: "DiffOil", name: { en: "Differential / axle oil", id: "Oli gardan / diferensial" }, intv: { en: "25,000 mi / 36 mo", id: "40.000 km / 36 bln" }, tier: "opt", tags: { en: ["Petrol", "Diesel", "Hybrid"], id: ["Bensin", "Diesel", "Hybrid"] } },
      { id: "Clutch", name: { en: "Clutch pack / kit", id: "Kampas kopling manual" }, intv: { en: "40,000 mi / 48 mo", id: "40.000–80.000 km / 48 bln" }, tier: "opt", tags: { en: ["Moto", "Petrol", "Diesel"], id: ["Sport", "Bensin", "Diesel"] } },
      { id: "EvGear", name: { en: "EV reduction gearbox oil", id: "Oli gearbox reduksi EV" }, intv: { en: "30,000 mi / 36 mo", id: "40.000–60.000 km / 36 bln" }, tier: "default", tags: { en: ["BEV", "EV 2W"], id: ["BEV", "EV 2W"] } },
      { id: "HubBrg", name: { en: "Hub motor bearing / belt check", id: "Cek bearing hub / belt EV" }, intv: { en: "9,000 mi / 12 mo", id: "15.000 km / 12 bln" }, tier: "default", tags: { en: ["EV 2W"], id: ["EV 2W"] } },
    ],
    chassis: [
      { id: "PadF", name: { en: "Front brake pads", id: "Kampas rem depan" }, intv: { en: "15,000 mi / 12–18 mo", id: "10.000–25.000 km / 12–18 bln" }, tier: "default", tags: { en: ["All 2W", "All 4W"], id: ["Semua Motor", "Semua Mobil"] } },
      { id: "PadR", name: { en: "Rear brake pads / shoes", id: "Kampas rem belakang" }, intv: { en: "20,000 mi / 18–24 mo", id: "12.000–35.000 km / 18–24 bln" }, tier: "opt", tags: { en: ["All 2W", "All 4W"], id: ["Semua Motor", "Semua Mobil"] } },
      { id: "Rotors", name: { en: "Brake discs / rotors", id: "Piringan / cakram rem" }, intv: { en: "35,000 mi / 36 mo", id: "40.000–60.000 km / 36 bln" }, tier: "opt", tags: { en: ["All 2W", "All 4W"], id: ["Semua Motor", "Semua Mobil"] } },
      { id: "BrkFluid", name: { en: "Brake fluid flush", id: "Kuras minyak rem" }, intv: { en: "Every 24 mo", id: "20.000–40.000 km / 24 bln" }, tier: "default", tags: { en: ["BEV", "All 2W", "All 4W"], id: ["BEV", "Semua Motor", "Semua Mobil"] } },
      { id: "TireRep", name: { en: "Tire replacement & tread check", id: "Ganti ban & cek tapak" }, intv: { en: "30,000 mi (4W)", id: "15.000–50.000 km" }, tier: "opt", tags: { en: ["All 2W", "All 4W"], id: ["Semua Motor", "Semua Mobil"] } },
      { id: "TireRot", name: { en: "Tire rotation & balancing", id: "Rotasi & balancing ban" }, intv: { en: "5k–6k mi / 6–12 mo", id: "8.000–10.000 km / 6–12 bln" }, tier: "default", tags: { en: ["Petrol", "Diesel", "Hybrid", "BEV"], id: ["Bensin", "Diesel", "Hybrid", "BEV"] } },
      { id: "Align", name: { en: "Wheel alignment", id: "Spooring" }, intv: { en: "12,000 mi / 12 mo", id: "20.000 km / 12 bln" }, tier: "opt", tags: { en: ["Petrol", "Diesel", "Hybrid", "BEV"], id: ["Bensin", "Diesel", "Hybrid", "BEV"] } },
      { id: "PSI", name: { en: "Tire pressure check", id: "Cek tekanan angin ban" }, intv: { en: "Every 1 mo", id: "1.000 km / 1 bln" }, tier: "opt", tags: { en: ["All 2W", "All 4W"], id: ["Semua Motor", "Semua Mobil"] } },
      { id: "Fork", name: { en: "Fork oil, shocks & steering", id: "Oli shock, sokbreker & komsteer" }, intv: { en: "15,000 mi / 24 mo", id: "20.000–30.000 km / 24 bln" }, tier: "opt", tags: { en: ["All 2W", "All 4W"], id: ["Semua Motor", "Semua Mobil"] } },
      { id: "Bush", name: { en: "Suspension bushings & tie-rods", id: "Bushing, tie-rod & kaki-kaki" }, intv: { en: "25,000 mi / 24 mo", id: "40.000 km / 24 bln" }, tier: "opt", tags: { en: ["Petrol", "Diesel", "Hybrid", "BEV"], id: ["Bensin", "Diesel", "Hybrid", "BEV"] } },
    ],
    cooling: [
      { id: "EngCool", name: { en: "Engine radiator coolant", id: "Air radiator / coolant mesin" }, intv: { en: "Every 24 mo", id: "20.000–40.000 km / 24 bln" }, tier: "opt", tags: { en: ["Scooter", "Moto", "Petrol", "Diesel", "Hybrid"], id: ["Skutik", "Sport", "Bensin", "Diesel", "Hybrid"] } },
      { id: "EvCool", name: { en: "HV battery & inverter coolant", id: "Coolant baterai HV & inverter" }, intv: { en: "Every 36 mo", id: "40.000–60.000 km / 36 bln" }, tier: "default", tags: { en: ["BEV", "Hybrid"], id: ["BEV", "Hybrid"] } },
      { id: "CabinFlt", name: { en: "Cabin / HEPA AC filter", id: "Filter kabin / AC (HEPA)" }, intv: { en: "10,000 mi / 6–12 mo", id: "10.000–15.000 km / 6–12 bln" }, tier: "default", tags: { en: ["BEV", "Petrol", "Diesel", "Hybrid"], id: ["BEV", "Bensin", "Diesel", "Hybrid"] } },
      { id: "AC", name: { en: "AC service & refrigerant", id: "Servis AC & freon" }, intv: { en: "Every 24 mo", id: "20.000–40.000 km / 18–24 bln" }, tier: "opt", tags: { en: ["Petrol", "Diesel", "Hybrid", "BEV"], id: ["Bensin", "Diesel", "Hybrid", "BEV"] } },
      { id: "Timing", name: { en: "Timing belt / chain check", id: "Timing belt / timing chain" }, intv: { en: "60,000 mi / 60 mo", id: "60.000–100.000 km / 60 bln" }, tier: "opt", tags: { en: ["Petrol", "Diesel"], id: ["Bensin", "Diesel"] } },
      { id: "Serp", name: { en: "Serpentine / accessory belt", id: "Van belt / fan belt" }, intv: { en: "30,000 mi / 36 mo", id: "40.000 km / 36 bln" }, tier: "opt", tags: { en: ["Petrol", "Diesel", "Hybrid"], id: ["Bensin", "Diesel", "Hybrid"] } },
      { id: "Wipers", name: { en: "Wiper blades", id: "Karet wiper" }, intv: { en: "Every 12 mo", id: "Setiap 12 bln" }, tier: "opt", tags: { en: ["Petrol", "Diesel", "Hybrid", "BEV"], id: ["Bensin", "Diesel", "Hybrid", "BEV"] } },
    ],
    electrical: [
      { id: "Bat12v", name: { en: "12V auxiliary / starter battery", id: "Aki 12V (starter / aux)" }, intv: { en: "Every 24 mo", id: "Setiap 18–24 bln" }, tier: "opt", tags: { en: ["All 2W", "All 4W"], id: ["Semua Motor", "Semua Mobil"] } },
      { id: "HVSoH", name: { en: "HV traction battery SoH% log", id: "Cek SoH% baterai utama HV" }, intv: { en: "9,000 mi / 6–12 mo", id: "10.000–15.000 km / 6–12 bln" }, tier: "default", tags: { en: ["EV 2W", "Hybrid", "BEV"], id: ["EV 2W", "Hybrid", "BEV"] } },
      { id: "HybFan", name: { en: "Hybrid battery fan filter", id: "Filter kipas baterai hybrid" }, intv: { en: "12,000 mi / 12 mo", id: "20.000 km / 12 bln" }, tier: "opt", tags: { en: ["Hybrid"], id: ["Hybrid"] } },
      { id: "Port", name: { en: "Charge port & cable check", id: "Cek port & kabel charger EV" }, intv: { en: "Every 12 mo", id: "Setiap 6–12 bln" }, tier: "default", tags: { en: ["EV 2W", "BEV", "Hybrid"], id: ["EV 2W", "BEV", "Hybrid"] } },
      { id: "Lights", name: { en: "Headlight, brake & turn bulbs", id: "Lampu depan, rem & sein" }, intv: { en: "Every 12 mo", id: "Setiap 12 bln" }, tier: "opt", tags: { en: ["All 2W", "All 4W"], id: ["Semua Motor", "Semua Mobil"] } },
      { id: "Alt", name: { en: "Alternator / charging check", id: "Cek alternator / pengisian" }, intv: { en: "Every 24 mo", id: "40.000 km / 24 bln" }, tier: "opt", tags: { en: ["Scooter", "Moto", "Petrol", "Diesel", "Hybrid"], id: ["Skutik", "Sport", "Bensin", "Diesel", "Hybrid"] } },
    ],
    docs: {
      en: [
        { name: "Vehicle Registration", intv: "Annual · 30d / 7d / 1d alert", tier: "default", tags: ["All vehicles"] },
        { name: "Inspection (MOT / TÜV / Smog / Shaken)", intv: "12–24 mo · 30d / 7d alert", tier: "default", tags: ["All vehicles"] },
        { name: "Driver's License", intv: "5–10 yr · 60d / 14d alert", tier: "opt", tags: ["Personal"] },
        { name: "Auto Insurance Policy", intv: "6–12 mo · 30d / 7d alert", tier: "opt", tags: ["All vehicles"] },
        { name: "Road Tax / Toll Pass", intv: "12 mo · 30d / 7d alert", tier: "opt", tags: ["All vehicles"] },
        { name: "Part & Factory Warranties", intv: "Date or mileage expiry", tier: "opt", tags: ["Per service"] },
        { name: "Everyday Expenses (TCO)", intv: "Tolls, parking, washes, mods", tier: "opt", tags: ["Optional"] },
      ],
      id: [
        { name: "Pajak STNK Tahunan", intv: "12 bln · pengingat H-30 / H-7 / H-1", tier: "default", tags: ["Semua kendaraan"] },
        { name: "STNK 5 Tahunan (Ganti Kaleng)", intv: "60 bln · pengingat H-60 / H-30", tier: "default", tags: ["Semua kendaraan"] },
        { name: "SIM A / SIM C", intv: "60 bln · pengingat H-60 / H-14", tier: "opt", tags: ["Pribadi"] },
        { name: "Asuransi (All Risk / TLO)", intv: "12 bln · pengingat H-30 / H-7", tier: "opt", tags: ["Semua kendaraan"] },
        { name: "Uji Emisi", intv: "12 bln · pengingat H-30 / H-7", tier: "opt", tags: ["Mobil Bensin", "Diesel"] },
        { name: "Uji KIR (Niaga / Pikap)", intv: "6 bln · pengingat H-30 / H-7", tier: "opt", tags: ["Opsional"] },
        { name: "Biaya Harian (TCO)", intv: "Tol, parkir, cuci, modifikasi, denda", tier: "opt", tags: ["Opsional"] },
      ],
    },
  };

  /* =========================================================
     Phone Preview Screens (100% EN Global vs ID Indonesia)
     ========================================================= */
  const PHONE_SCREENS = {
    home: {
      en: `
        <div class="ps-anim">
          <div class="ps-top">
            <span class="ps-title">Garage</span>
            <span class="ps-chip is-ok">No GPS</span>
          </div>
          <div class="ps-pills">
            <span class="ps-pill is-active">Scooter 160</span>
            <span class="ps-pill">MPV 1.5</span>
            <span class="ps-pill">+ Add</span>
          </div>
          <div class="ps-card is-warn">
            <div class="ps-row"><strong>Engine oil (10W-30)</strong><span class="ps-chip">DUE SOON</span></div>
            <div class="ps-big">~420 km left</div>
            <div class="ps-bar"><i style="width: 82%"></i></div>
            <div class="ps-row"><small>Est. ~11 days at 38 km/day</small><small>0.75× traffic</small></div>
          </div>
          <div class="ps-card">
            <div class="ps-row"><strong>Annual Registration</strong><span class="ps-chip is-ok">56 days</span></div>
            <small class="ps-sub">Alert set for 30 days &amp; 7 days before due</small>
          </div>
          <div class="ps-card">
            <div class="ps-row"><strong>Monthly spend (Dec)</strong><strong class="mono">$142.80</strong></div>
            <div class="ps-row"><small>Fuel $74 · Service $48 · Tolls $20.80</small></div>
          </div>
          <div class="ps-nav"><span class="is-active">Home</span><span>+ Log</span><span>Shop</span><span>PDF</span></div>
        </div>
      `,
      id: `
        <div class="ps-anim">
          <div class="ps-top">
            <span class="ps-title">Garasi</span>
            <span class="ps-chip is-ok">Tanpa GPS</span>
          </div>
          <div class="ps-pills">
            <span class="ps-pill is-active">Skutik 160</span>
            <span class="ps-pill">MPV 1.5</span>
            <span class="ps-pill">+ Tambah</span>
          </div>
          <div class="ps-card is-warn">
            <div class="ps-row"><strong>Oli mesin (10W-30)</strong><span class="ps-chip">SEGERA</span></div>
            <div class="ps-big">~420 km lagi</div>
            <div class="ps-bar"><i style="width: 82%"></i></div>
            <div class="ps-row"><small>Est. ~11 hari (38 km/hari)</small><small>macet 0,75×</small></div>
          </div>
          <div class="ps-card">
            <div class="ps-row"><strong>Pajak STNK Tahunan</strong><span class="ps-chip is-ok">56 hari</span></div>
            <small class="ps-sub">Pengingat aktif di H-30 dan H-7</small>
          </div>
          <div class="ps-card">
            <div class="ps-row"><strong>Total biaya (Des)</strong><strong class="mono">Rp 685.000</strong></div>
            <div class="ps-row"><small>BBM 340rb · Servis 215rb · Tol/Parkir 130rb</small></div>
          </div>
          <div class="ps-nav"><span class="is-active">Beranda</span><span>+ Catat</span><span>Bengkel</span><span>PDF</span></div>
        </div>
      `,
    },
    log: {
      en: `
        <div class="ps-anim">
          <div class="ps-top">
            <span class="ps-title">Quick Log</span>
            <span class="ps-chip">&lt; 5 sec</span>
          </div>
          <div class="ps-pills">
            <span class="ps-pill is-active">Fuel / EV</span>
            <span class="ps-pill">Service</span>
            <span class="ps-pill">Tax</span>
            <span class="ps-pill">Expense</span>
          </div>
          <div class="ps-card is-ok">
            <div class="ps-row"><strong>Scanned receipt preview</strong><span class="ps-chip is-ok">On-device</span></div>
            <small class="ps-sub">Review values before saving — nothing uploads.</small>
          </div>
          <div class="ps-card">
            <div class="ps-row"><small>Odometer</small><strong class="mono">26,600 mi</strong></div>
            <div class="ps-row"><small>Volume (Regular 87)</small><strong class="mono">11.20 gal</strong></div>
            <div class="ps-row"><small>Total cost</small><strong class="mono">$48.20</strong></div>
            <div class="ps-row"><small>Full tank</small><strong class="mono" style="color:var(--ok)">Yes</strong></div>
          </div>
          <div class="ps-card">
            <div class="ps-row"><small>Previous fill-up missed?</small><strong>Off</strong></div>
          </div>
          <div class="ps-btn">Confirm &amp; Save Log</div>
          <div class="ps-nav"><span>Home</span><span class="is-active">+ Log</span><span>Shop</span><span>PDF</span></div>
        </div>
      `,
      id: `
        <div class="ps-anim">
          <div class="ps-top">
            <span class="ps-title">Catat Cepat</span>
            <span class="ps-chip">&lt; 5 dtk</span>
          </div>
          <div class="ps-pills">
            <span class="ps-pill is-active">BBM / EV</span>
            <span class="ps-pill">Servis</span>
            <span class="ps-pill">Pajak</span>
            <span class="ps-pill">Biaya</span>
          </div>
          <div class="ps-card is-ok">
            <div class="ps-row"><strong>Pratinjau scan struk</strong><span class="ps-chip is-ok">Lokal di HP</span></div>
            <small class="ps-sub">Cek dulu sebelum simpan — foto tidak diunggah.</small>
          </div>
          <div class="ps-card">
            <div class="ps-row"><small>Odometer</small><strong class="mono">42.810 km</strong></div>
            <div class="ps-row"><small>Volume (RON 92)</small><strong class="mono">28,40 L</strong></div>
            <div class="ps-row"><small>Total bayar</small><strong class="mono">Rp 340.800</strong></div>
            <div class="ps-row"><small>Isi penuh (full tank)</small><strong class="mono" style="color:var(--ok)">Ya</strong></div>
          </div>
          <div class="ps-card">
            <div class="ps-row"><small>Pengisian sebelumnya terlewat?</small><strong>Tidak</strong></div>
          </div>
          <div class="ps-btn">Konfirmasi &amp; Simpan</div>
          <div class="ps-nav"><span>Beranda</span><span class="is-active">+ Catat</span><span>Bengkel</span><span>PDF</span></div>
        </div>
      `,
    },
    shop: {
      en: `
        <div class="ps-anim">
          <div class="ps-top">
            <span class="ps-title">Shop Card</span>
            <span class="ps-chip is-ok">Anti-Upsell</span>
          </div>
          <small class="ps-sub">Show this screen before approving extra parts.</small>
          <div class="ps-card is-ok">
            <div class="ps-row"><strong>Air filter</strong><span class="ps-chip is-ok">Skip</span></div>
            <small class="ps-sub">Changed at 14,900 km · only 700 km ago</small>
          </div>
          <div class="ps-card is-ok">
            <div class="ps-row"><strong>Front brake pads</strong><span class="ps-chip is-ok">Skip</span></div>
            <small class="ps-sub">4,000 km remaining before next check</small>
          </div>
          <div class="ps-card is-danger">
            <div class="ps-row"><strong>Engine oil (10W-30)</strong><span class="ps-chip is-danger">Due now</span></div>
            <small class="ps-sub">Interval reached · heavy city traffic</small>
          </div>
          <div class="ps-card">
            <div class="ps-row"><strong>Active warranty</strong><span class="ps-chip is-ok">Aug 2027</span></div>
            <small class="ps-sub">Battery 12V AGM · receipt photo attached</small>
          </div>
          <div class="ps-nav"><span>Home</span><span>+ Log</span><span class="is-active">Shop</span><span>PDF</span></div>
        </div>
      `,
      id: `
        <div class="ps-anim">
          <div class="ps-top">
            <span class="ps-title">Kartu Bengkel</span>
            <span class="ps-chip is-ok">Anti-Upsell</span>
          </div>
          <small class="ps-sub">Tunjukkan layar ini sebelum setuju ganti part tambahan.</small>
          <div class="ps-card is-ok">
            <div class="ps-row"><strong>Filter udara</strong><span class="ps-chip is-ok">Skip</span></div>
            <small class="ps-sub">Baru ganti di 14.900 km · 700 km lalu</small>
          </div>
          <div class="ps-card is-ok">
            <div class="ps-row"><strong>Kampas rem depan</strong><span class="ps-chip is-ok">Skip</span></div>
            <small class="ps-sub">Masih tersisa ~4.000 km lagi</small>
          </div>
          <div class="ps-card is-danger">
            <div class="ps-row"><strong>Oli mesin (10W-30)</strong><span class="ps-chip is-danger">Ganti</span></div>
            <small class="ps-sub">Sudah jatuh tempo · faktor macet berat</small>
          </div>
          <div class="ps-card">
            <div class="ps-row"><strong>Garansi aktif</strong><span class="ps-chip is-ok">Agu 2027</span></div>
            <small class="ps-sub">Aki 12V AGM · foto struk tersimpan</small>
          </div>
          <div class="ps-nav"><span>Beranda</span><span>+ Catat</span><span class="is-active">Bengkel</span><span>PDF</span></div>
        </div>
      `,
    },
    pdf: {
      en: `
        <div class="ps-anim">
          <div class="ps-top">
            <span class="ps-title">Resale Passport</span>
            <span class="ps-chip">PDF</span>
          </div>
          <div class="ps-card">
            <div class="ps-row"><strong>EV Crossover 72 kWh</strong><span class="ps-chip is-ok">0 gaps</span></div>
            <div class="ps-row"><small>Odometer trail</small><strong class="mono">28,500 km</strong></div>
            <div class="ps-row"><small>Latest battery SoH</small><strong class="mono" style="color:var(--ok)">96.4%</strong></div>
            <div class="ps-row"><small>Verified entries</small><strong class="mono">14 logs + photos</strong></div>
          </div>
          <div class="ps-card">
            <small class="ps-sub">Odometer continuity</small>
            <div class="ps-bar"><i class="is-ok" style="width: 100%"></i></div>
            <small class="ps-sub">Chronological · tamper-check code included</small>
          </div>
          <div class="ps-card">
            <div class="ps-row"><small>CSV backup export</small><strong style="color:var(--ok)">Free forever</strong></div>
          </div>
          <div class="ps-btn">Export Passport PDF</div>
          <div class="ps-nav"><span>Home</span><span>+ Log</span><span>Shop</span><span class="is-active">PDF</span></div>
        </div>
      `,
      id: `
        <div class="ps-anim">
          <div class="ps-top">
            <span class="ps-title">Paspor Jual Kembali</span>
            <span class="ps-chip">PDF</span>
          </div>
          <div class="ps-card">
            <div class="ps-row"><strong>EV Crossover 72 kWh</strong><span class="ps-chip is-ok">0 celah</span></div>
            <div class="ps-row"><small>Riwayat odometer</small><strong class="mono">28.500 km</strong></div>
            <div class="ps-row"><small>SoH baterai terakhir</small><strong class="mono" style="color:var(--ok)">96,4%</strong></div>
            <div class="ps-row"><small>Lampiran struk</small><strong class="mono">14 entri + foto</strong></div>
          </div>
          <div class="ps-card">
            <small class="ps-sub">Kelangsungan kilometer</small>
            <div class="ps-bar"><i class="is-ok" style="width: 100%"></i></div>
            <small class="ps-sub">Kronologis · kode cek keutuhan file disertakan</small>
          </div>
          <div class="ps-card">
            <div class="ps-row"><small>Ekspor cadangan CSV</small><strong style="color:var(--ok)">Gratis selamanya</strong></div>
          </div>
          <div class="ps-btn">Ekspor Paspor PDF</div>
          <div class="ps-nav"><span>Beranda</span><span>+ Catat</span><span>Bengkel</span><span class="is-active">PDF</span></div>
        </div>
      `,
    },
  };

  /* =========================================================
     Localized Bento, Story & Radar Blocks (Strict EN/ID)
     ========================================================= */
  function renderLocalizedBlocks(lang) {
    // Bento OCR Receipt
    const ocrMount = document.getElementById("ocr-demo-mount");
    if (ocrMount) {
      ocrMount.innerHTML =
        lang === "id"
          ? `<div class="receipt-slip">
               <div><span class="receipt-hl">24/12/2026</span> · 18:14</div>
               <div>PERTAMAX 92 · <span class="receipt-hl">28,4 L</span></div>
               <div>TOTAL: <span class="receipt-hl">Rp 340.800</span></div>
               <div>ODO: <span class="receipt-hl">42.810 km</span></div>
             </div>
             <div class="ocr-fields">
               <div class="ocr-field"><span>Tanggal</span><strong>24 Des 2026</strong></div>
               <div class="ocr-field"><span>Volume</span><strong>28,4 L</strong></div>
               <div class="ocr-field"><span>Total</span><strong>Rp 340.800</strong></div>
               <div class="ocr-field"><span>Odometer</span><strong>42.810 km</strong></div>
             </div>`
          : `<div class="receipt-slip">
               <div><span class="receipt-hl">12/24/2026</span> · 18:14</div>
               <div>UNLEADED 87 · <span class="receipt-hl">11.20 gal</span></div>
               <div>TOTAL: <span class="receipt-hl">$48.20</span></div>
               <div>ODO: <span class="receipt-hl">26,600 mi</span></div>
             </div>
             <div class="ocr-fields">
               <div class="ocr-field"><span>Date</span><strong>Dec 24, 2026</strong></div>
               <div class="ocr-field"><span>Volume</span><strong>11.20 gal</strong></div>
               <div class="ocr-field"><span>Total</span><strong>$48.20</strong></div>
               <div class="ocr-field"><span>Odometer</span><strong>26,600 mi</strong></div>
             </div>`;
    }

    // Bento Lifespan Bars
    const lifeMount = document.getElementById("lifespan-mount");
    if (lifeMount) {
      lifeMount.innerHTML =
        lang === "id"
          ? `<div>
               <div class="life-row-head"><span>Kampas rem sebelumnya</span><strong>24.100 km</strong></div>
               <div class="life-bar"><div class="life-fill" style="width:72%"></div></div>
             </div>
             <div>
               <div class="life-row-head"><span>Kampas rem saat ini</span><strong>28.400 km</strong></div>
               <div class="life-bar"><div class="life-fill best" style="width:85%"></div></div>
             </div>`
          : `<div>
               <div class="life-row-head"><span>Previous brake set</span><strong>15,000 mi</strong></div>
               <div class="life-bar"><div class="life-fill" style="width:72%"></div></div>
             </div>
             <div>
               <div class="life-row-head"><span>Current brake set</span><strong>17,650 mi</strong></div>
               <div class="life-bar"><div class="life-fill best" style="width:85%"></div></div>
             </div>`;
    }

    // Bento Locale Presets
    const presetMount = document.getElementById("preset-mount");
    if (presetMount) {
      presetMount.innerHTML =
        lang === "id"
          ? `<div class="preset-row"><span>CVT &amp; oli gardan</span><strong>6.000 km</strong></div>
             <div class="preset-row"><span>STNK 1thn &amp; 5thn</span><strong>H-30 / H-7</strong></div>
             <div class="preset-row"><span>Cas rumah vs SPKLU DC</span><strong>Rp / kWh</strong></div>`
          : `<div class="preset-row"><span>Oil &amp; filter</span><strong>5,000 mi</strong></div>
             <div class="preset-row"><span>Registration &amp; MOT</span><strong>30d / 7d</strong></div>
             <div class="preset-row"><span>Home AC vs DC fast</span><strong>$/kWh · SoH%</strong></div>`;
    }

    // Ownership Story Desktop Stage
    const stageMount = document.getElementById("story-stage-mount");
    if (stageMount) {
      const activeScene = stageMount.querySelector(".stage-scene.is-active");
      const activeIdx = activeScene ? Number(activeScene.getAttribute("data-scene-index")) : 0;
      stageMount.innerHTML =
        lang === "id"
          ? `<div class="stage-scene${activeIdx === 0 ? " is-active" : ""}" data-scene-index="0">
               <div class="stage-head"><span class="stage-title">Riwayat BBM &amp; Jeda Isi</span><span class="stage-pill">&lt; 5 dtk</span></div>
               <div class="stage-rows">
                 <div class="stage-row"><span>24 Des 2026 · 42.810 km</span><strong>28,4 L · Penuh</strong></div>
                 <div class="stage-row"><span>16 Des 2026 · Isi BBM terlewat</span><strong>Dikecualikan</strong></div>
                 <div class="stage-row"><span>04 Des 2026 · Tanggal lampau</span><strong>26,1 L · 13,4 km/L</strong></div>
               </div>
             </div>
             <div class="stage-scene${activeIdx === 1 ? " is-active" : ""}" data-scene-index="1">
               <div class="stage-head"><span class="stage-title">Kartu Bengkel Anti-Upsell</span><span class="stage-pill">1-ketuk</span></div>
               <div class="stage-rows">
                 <div class="stage-row"><span>Filter udara (ganti 14.900 km)</span><strong>Aman · skip dulu</strong></div>
                 <div class="stage-row"><span>Servis CVT &amp; oli gardan</span><strong>3.000 km lagi</strong></div>
                 <div class="stage-row"><span>Aki (12V AGM)</span><strong>Garansi Agu 2027</strong></div>
               </div>
             </div>
             <div class="stage-scene${activeIdx === 2 ? " is-active" : ""}" data-scene-index="2">
               <div class="stage-head"><span class="stage-title">Prediksi Laju Odometer</span><span class="stage-pill">Tanpa GPS</span></div>
               <div class="stage-rows">
                 <div class="stage-row"><span>Rata-rata harian terbaru</span><strong>38 km / hari</strong></div>
                 <div class="stage-row"><span>Oli mesin berikutnya (normal)</span><strong>~66 hari</strong></div>
                 <div class="stage-row"><span>Dengan faktor macet (0,75×)</span><strong>~49 hari</strong></div>
               </div>
             </div>
             <div class="stage-scene${activeIdx === 3 ? " is-active" : ""}" data-scene-index="3">
               <div class="stage-head"><span class="stage-title">Paspor Jual Kembali · PDF</span><span class="stage-pill">Pro</span></div>
               <div class="stage-rows">
                 <div class="stage-row"><span>Kelangsungan odometer</span><strong>28.500 km · 0 celah</strong></div>
                 <div class="stage-row"><span>SoH baterai EV terakhir</span><strong>96,4%</strong></div>
                 <div class="stage-row"><span>Arsip lampiran struk</span><strong>14 entri + foto</strong></div>
               </div>
               <div class="passport-hash">Kode cek keutuhan: 9f4c2b8a…e31d7042 (contoh pratinjau)</div>
             </div>`
          : `<div class="stage-scene${activeIdx === 0 ? " is-active" : ""}" data-scene-index="0">
               <div class="stage-head"><span class="stage-title">Fuel Log &amp; Gap Catch-Up</span><span class="stage-pill">&lt; 5s</span></div>
               <div class="stage-rows">
                 <div class="stage-row"><span>Dec 24, 2026 · 26,600 mi</span><strong>11.20 gal · Full</strong></div>
                 <div class="stage-row"><span>Dec 16, 2026 · Skipped fill-up</span><strong>Excluded from avg</strong></div>
                 <div class="stage-row"><span>Dec 04, 2026 · Past date entry</span><strong>10.45 gal · 31.5 mpg</strong></div>
               </div>
             </div>
             <div class="stage-scene${activeIdx === 1 ? " is-active" : ""}" data-scene-index="1">
               <div class="stage-head"><span class="stage-title">Shop Card (Anti-Upsell)</span><span class="stage-pill">1-tap</span></div>
               <div class="stage-rows">
                 <div class="stage-row"><span>Air filter (changed 14,900 km)</span><strong>OK · skip today</strong></div>
                 <div class="stage-row"><span>CVT clean &amp; gear oil</span><strong>3,000 km left</strong></div>
                 <div class="stage-row"><span>Battery (12V AGM)</span><strong>Warranty Aug 2027</strong></div>
               </div>
             </div>
             <div class="stage-scene${activeIdx === 2 ? " is-active" : ""}" data-scene-index="2">
               <div class="stage-head"><span class="stage-title">Daily Pace Forecast</span><span class="stage-pill">No GPS</span></div>
               <div class="stage-rows">
                 <div class="stage-row"><span>Recent weighted pace</span><strong>38 km / day</strong></div>
                 <div class="stage-row"><span>Next engine oil (normal)</span><strong>~66 days</strong></div>
                 <div class="stage-row"><span>With heavy traffic (0.75×)</span><strong>~49 days</strong></div>
               </div>
             </div>
             <div class="stage-scene${activeIdx === 3 ? " is-active" : ""}" data-scene-index="3">
               <div class="stage-head"><span class="stage-title">Resale Passport · PDF</span><span class="stage-pill">Pro</span></div>
               <div class="stage-rows">
                 <div class="stage-row"><span>Odometer continuity</span><strong>28,500 km · 0 gaps</strong></div>
                 <div class="stage-row"><span>Latest EV battery SoH</span><strong>96.4%</strong></div>
                 <div class="stage-row"><span>Attached receipt archive</span><strong>14 entries + photos</strong></div>
               </div>
               <div class="passport-hash">Verification code: 9f4c2b8a…e31d7042 (sample preview)</div>
             </div>`;
    }

    // Sudden Efficiency Drop Radar (Plain language, localized units!)
    const radarMount = document.getElementById("radar-layout-mount");
    if (radarMount) {
      const isId = lang === "id";
      const fig = isId ? "11,1 km/L (-17%)" : "26.1 mpg (-17%)";
      const sub = isId ? "Contoh 8 kali isi BBM · kebiasaan 13,4 km/L" : "Sample 8-fill log · usual baseline 31.5 mpg";
      const pill = isId ? "Boros mendadak" : "Efficiency drop";
      const bandLbl = isId ? "Rentang normal" : "Normal range";
      const yTicks = isId ? ["15", "13,4", "12", "10"] : ["35", "31.5", "28", "24"];
      const annotVal = isId ? "11,1 km/L" : "26.1 mpg";
      const annotSub = isId ? "Turun drastis (-17%)" : "Unusual drop (-17%)";
      const causes = isId
        ? [
            ["Tekanan ban kurang", "Ban kempis bikin hambatan gulir naik dan bensin lebih boros."],
            ["Filter udara kotor", "Aliran udara tersumbat sering muncul setelah rute berdebu."],
            ["Macet berat atau muatan", "Aktifkan faktor macet 0,75× agar jadwal servis lebih realistis."],
          ]
        : [
            ["Low tire pressure", "Under-inflated tires increase drag and lower fuel economy."],
            ["Dirty air filter", "Restricted airflow is common after dusty commuting months."],
            ["Heavier traffic or load", "Turn on the 0.75× traffic factor to shorten service intervals."],
          ];

      radarMount.innerHTML = `
        <div class="chart-frame">
          <div class="chart-top">
            <div>
              <span class="chart-fig mono">${fig}</span>
              <span class="chart-sub">${sub}</span>
            </div>
            <span class="stage-pill">${pill}</span>
          </div>
          <svg viewBox="0 0 640 264" class="radar-svg" role="img" aria-label="${annotSub}">
            <rect x="56" y="76" width="552" height="51" fill="var(--ok-bg)" opacity="0.72"/>
            <line x1="56" y1="101.6" x2="608" y2="101.6" stroke="var(--ok)" stroke-width="1.2" stroke-dasharray="5 4"/>
            <line x1="56" y1="40" x2="56" y2="230" stroke="var(--border-strong)" stroke-width="1"/>
            <line x1="56" y1="230" x2="608" y2="230" stroke="var(--border-strong)" stroke-width="1"/>
            <text x="48" y="48" text-anchor="end" fill="var(--ink-muted)" font-size="11" font-family="JetBrains Mono, monospace">${yTicks[0]}</text>
            <text x="48" y="106" text-anchor="end" fill="var(--ok)" font-size="11" font-weight="600" font-family="JetBrains Mono, monospace">${yTicks[1]}</text>
            <text x="48" y="160" text-anchor="end" fill="var(--ink-muted)" font-size="11" font-family="JetBrains Mono, monospace">${yTicks[2]}</text>
            <text x="48" y="226" text-anchor="end" fill="var(--ink-muted)" font-size="11" font-family="JetBrains Mono, monospace">${yTicks[3]}</text>
            <text x="68" y="69" fill="var(--ok)" font-size="11" font-family="JetBrains Mono, monospace">${bandLbl}</text>
            <path d="M 76 105.2 L 148 94.4 L 220 112.4 L 292 87.2 L 364 101.6 L 436 108.8 L 508 98.0 L 580 184.4" class="radar-line" id="radar-line"/>
            <circle cx="76" cy="105.2" r="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.2"/>
            <circle cx="148" cy="94.4" r="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.2"/>
            <circle cx="220" cy="112.4" r="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.2"/>
            <circle cx="292" cy="87.2" r="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.2"/>
            <circle cx="364" cy="101.6" r="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.2"/>
            <circle cx="436" cy="108.8" r="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.2"/>
            <circle cx="508" cy="98.0" r="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.2"/>
            <line x1="572" y1="184.4" x2="492" y2="184.4" stroke="var(--danger)" stroke-width="1.3" stroke-dasharray="3 2"/>
            <circle cx="580" cy="184.4" r="7" fill="var(--danger)" stroke="var(--surface)" stroke-width="2.5"/>
            <text x="484" y="180" text-anchor="end" fill="var(--danger)" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace">${annotVal}</text>
            <text x="484" y="196" text-anchor="end" fill="var(--ink-muted)" font-size="11" font-family="Plus Jakarta Sans, sans-serif">${annotSub}</text>
            <text x="76" y="248" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-family="JetBrains Mono, monospace">F1</text>
            <text x="148" y="248" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-family="JetBrains Mono, monospace">F2</text>
            <text x="220" y="248" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-family="JetBrains Mono, monospace">F3</text>
            <text x="292" y="248" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-family="JetBrains Mono, monospace">F4</text>
            <text x="364" y="248" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-family="JetBrains Mono, monospace">F5</text>
            <text x="436" y="248" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-family="JetBrains Mono, monospace">F6</text>
            <text x="508" y="248" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-family="JetBrains Mono, monospace">F7</text>
            <text x="580" y="248" text-anchor="middle" fill="var(--danger)" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">F8</text>
          </svg>
        </div>
        <ul class="radar-causes">
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 2"/></svg>
            <div><strong>${causes[0][0]}</strong><small>${causes[0][1]}</small></div>
          </li>
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>
            <div><strong>${causes[1][0]}</strong><small>${causes[1][1]}</small></div>
          </li>
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M5 10l7-7 7 7"/></svg>
            <div><strong>${causes[2][0]}</strong><small>${causes[2][1]}</small></div>
          </li>
        </ul>`;
    }

    // Update responsive table stacked card labels
    const cmpTable = document.getElementById("cmp-table");
    if (cmpTable) {
      cmpTable.style.setProperty("--label-2", JSON.stringify(RUNTIME[lang].cmp_l2));
      cmpTable.style.setProperty("--label-3", JSON.stringify(RUNTIME[lang].cmp_l3));
    }

    // Update primary localized prices
    const pf = document.getElementById("price-free");
    const py = document.getElementById("price-yr");
    const pl = document.getElementById("price-lt");
    if (pf) pf.textContent = RUNTIME[lang].price_free;
    if (py) py.textContent = RUNTIME[lang].price_yr;
    if (pl) pl.textContent = RUNTIME[lang].price_lt;

    // Update feedback mailto link with localized pre-filled template
    const mailtoEl = document.getElementById("feedback-mailto");
    if (mailtoEl) {
      mailtoEl.href =
        `mailto:${CONTACT_EMAIL}` +
        `?subject=${encodeURIComponent(RUNTIME[lang].mailto_subject)}` +
        `&body=${encodeURIComponent(RUNTIME[lang].mailto_body)}`;
    }
  }

  /* =========================================================
     Helpers & Language / Theme State
     ========================================================= */
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }
  function safeSet(key, val) {
    try { localStorage.setItem(key, val); } catch (_) {}
  }
  function safeRemove(key) {
    try { localStorage.removeItem(key); } catch (_) {}
  }

  function detectPageKey() {
    const path = window.location.pathname.toLowerCase();
    if (/(?:^|\/)privacy(?:\/|\/index\.html|\.html)?$/.test(path)) return "privacy";
    if (/(?:^|\/)terms(?:\/|\/index\.html|\.html)?$/.test(path)) return "terms";
    return "index";
  }

  function formatNumber(n, lang) {
    try {
      return new Intl.NumberFormat(lang === "id" ? "id-ID" : "en-US").format(Math.round(n));
    } catch (_) {
      return String(Math.round(n));
    }
  }

  function detectInitialLang() {
    const saved = safeGet(LANG_KEY);
    if (saved === "id" || saved === "en") return saved;
    const list = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || ""];
    const first = String(list.find(Boolean) || "").trim();
    return /^id\b/i.test(first) ? "id" : "en";
  }

  let currentLang = detectInitialLang();
  const pageKey = detectPageKey();
  const langButtons = document.querySelectorAll(".lang-btn[data-lang]");
  const langCallbacks = [];

  function applyLanguage(lang, persist = false) {
    currentLang = lang === "id" ? "id" : "en";
    const dict = TRANSLATIONS[currentLang];
    document.documentElement.lang = currentLang;

    if (PAGE_TITLES[pageKey] && PAGE_TITLES[pageKey][currentLang]) {
      document.title = PAGE_TITLES[pageKey][currentLang];
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    langButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === currentLang));
    });

    if (persist) safeSet(LANG_KEY, currentLang);
    renderLocalizedBlocks(currentLang);
    langCallbacks.forEach((fn) => fn(currentLang));
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-lang");
      if (target && target !== currentLang) applyLanguage(target, true);
    });
  });

  // Two-state theme toggle
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  const themeToggle = document.getElementById("theme-toggle");
  const getSystemScheme = () => (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const getEffectiveScheme = () => {
    const val = colorSchemeMeta ? colorSchemeMeta.content : "";
    return val === "dark" || val === "light" ? val : getSystemScheme();
  };

  if (themeToggle && colorSchemeMeta) {
    themeToggle.addEventListener("click", () => {
      const next = getEffectiveScheme() === "dark" ? "light" : "dark";
      colorSchemeMeta.content = next;
      if (next === getSystemScheme()) safeRemove(THEME_KEY);
      else safeSet(THEME_KEY, next);
    });
  }

  window.addEventListener("storage", (e) => {
    if (e.key === THEME_KEY && colorSchemeMeta) {
      colorSchemeMeta.content = e.newValue === "light" || e.newValue === "dark" ? e.newValue : "light dark";
    } else if (e.key === LANG_KEY) {
      applyLanguage(e.newValue === "id" ? "id" : "en", false);
    }
  });

  /* =========================================================
     1. Responsive Navbar (Modern Web Guidance popover navbar)
     ========================================================= */
  function initNavbar() {
    const header = document.getElementById("site-header");
    const inner = header ? header.querySelector(".header-inner") : null;
    const menu = document.getElementById("site-menu");
    if (!header || !inner || !menu) return;

    let lastHeaderWidth = 0;

    function syncLayout(forceMeasure = false) {
      const currentWidth = header.clientWidth;
      const isWide = header.classList.contains("is-wide");
      if (!forceMeasure && !isWide && currentWidth <= lastHeaderWidth && lastHeaderWidth > 0) {
        return;
      }
      lastHeaderWidth = currentWidth;

      const wasOpen = menu.hasAttribute("popover") && menu.matches(":popover-open");
      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");

      const fits = inner.scrollWidth <= inner.clientWidth + 1;
      if (!fits) {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        if (wasOpen && typeof menu.showPopover === "function") {
          try { menu.showPopover(); } catch (_) {}
        }
      }

      window.requestAnimationFrame(() => header.classList.remove("is-measuring"));
    }

    // Close mobile popover when clicking an anchor link
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (menu.hasAttribute("popover") && menu.matches(":popover-open") && typeof menu.hidePopover === "function") {
          try { menu.hidePopover(); } catch (_) {}
        }
      });
    });

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(() => syncLayout(false));
      ro.observe(header);
      ro.observe(menu);
    }
    window.addEventListener("resize", () => syncLayout(true));
    langCallbacks.push(() => window.requestAnimationFrame(() => syncLayout(true)));
    syncLayout(true);
  }

  /* =========================================================
     2. Interactive Simulator (Above-the-Fold Shop Card Swap + Labeled Pins)
     ========================================================= */
  function initSimulator() {
    const vehicles = window.MOTOFOLIO_VEHICLES;
    const svgMount = document.getElementById("veh-svg-mount");
    const pinsMount = document.getElementById("veh-pins");
    const serviceGrid = document.getElementById("service-grid");
    if (!vehicles || !svgMount || !pinsMount || !serviceGrid) return;

    const vehModelEl = document.getElementById("veh-model");
    const vehSpecEl = document.getElementById("veh-spec");
    const gaugeArc = document.getElementById("gauge-arc");
    const gaugeNeedle = document.getElementById("gauge-needle");
    const gaugeStatus = document.getElementById("gauge-status");
    const gaugeCaption = document.getElementById("gauge-caption");
    const odoDrum = document.getElementById("odo-drum");
    const slider = document.getElementById("odo-slider");
    const sliderDelta = document.getElementById("slider-delta");
    const severeBtn = document.getElementById("severe-toggle");
    const severeWrap = document.getElementById("severe-switch-wrap");
    const indicator = document.getElementById("switcher-indicator");
    const vehButtons = document.querySelectorAll(".veh-btn[data-vehicle]");
    const modeButtons = document.querySelectorAll(".mode-btn[data-mode]");
    const jumpButtons = document.querySelectorAll(".jump-btn[data-jump]");

    const clusterStage = document.getElementById("cluster-stage");
    const workshopStage = document.getElementById("workshop-stage");
    const wkTitle = document.getElementById("wk-title");
    const wkOdoVal = document.getElementById("wk-odo-val");
    const wkOkList = document.getElementById("wk-ok-list");
    const wkDueList = document.getElementById("wk-due-list");
    const wkItem = document.getElementById("wk-card-item");
    const wkMeta = document.getElementById("wk-card-meta");
    const wkValid = document.getElementById("wk-card-valid");

    const piDot = document.getElementById("pi-dot");
    const piTitle = document.getElementById("pi-title");
    const piMeta = document.getElementById("pi-meta");
    const piChip = document.getElementById("pi-chip");

    let activeVehicleId = "scooter";
    let activeMode = "cluster";
    let addedKm = 0;
    let severeMode = false;
    let selectedItemId = "oil";
    let ignitionDone = false;

    function buildOdoDrum() {
      odoDrum.innerHTML = "";
      for (let i = 0; i < 6; i++) {
        if (i === 3) {
          const sep = document.createElement("span");
          sep.className = "odo-sep";
          sep.textContent = currentLang === "id" ? "." : ",";
          sep.setAttribute("aria-hidden", "true");
          odoDrum.appendChild(sep);
        }
        const cell = document.createElement("span");
        cell.className = "odo-digit";
        cell.setAttribute("aria-hidden", "true");
        const strip = document.createElement("span");
        strip.className = "odo-strip";
        for (let d = 0; d <= 9; d++) {
          const n = document.createElement("span");
          n.textContent = String(d);
          strip.appendChild(n);
        }
        cell.appendChild(strip);
        odoDrum.appendChild(cell);
      }
      const unit = document.createElement("span");
      unit.className = "odo-unit";
      unit.textContent = "km";
      unit.setAttribute("aria-hidden", "true");
      odoDrum.appendChild(unit);
    }

    function updateOdoDrum(totalKm) {
      const clamped = Math.max(0, Math.min(999999, Math.round(totalKm)));
      const padded = String(clamped).padStart(6, "0");
      odoDrum.setAttribute("aria-label", `${formatNumber(clamped, currentLang)} km`);
      const sep = odoDrum.querySelector(".odo-sep");
      if (sep) sep.textContent = currentLang === "id" ? "." : ",";
      odoDrum.querySelectorAll(".odo-strip").forEach((strip, idx) => {
        strip.style.setProperty("--d", padded[idx]);
      });
    }

    function positionSwitcherPill() {
      const activeBtn = document.querySelector(`.veh-btn[data-vehicle="${activeVehicleId}"]`);
      if (!activeBtn || !indicator) return;
      indicator.style.width = `${activeBtn.offsetWidth}px`;
      indicator.style.height = `${activeBtn.offsetHeight}px`;
      indicator.style.transform = `translate(${activeBtn.offsetLeft}px, ${activeBtn.offsetTop}px)`;
    }

    function evaluateItem(item, vehicle) {
      if (item.kind === "distance") {
        const effInterval = Math.round(
          item.interval * (severeMode && item.severeAffected ? 0.75 : 1)
        );
        const simOdo = vehicle.baseOdo + addedKm;
        const used = simOdo - item.lastOdo;
        const remaining = effInterval - used;
        const pctUsed = used / effInterval;
        const daysEst = Math.round(remaining / vehicle.velocity);
        let status = "ok";
        if (remaining < 0) status = "danger";
        else if (remaining / effInterval <= 0.2) status = "warn";
        return { status, pctUsed: Math.min(1, Math.max(0, pctUsed)), urgency: pctUsed, remaining, daysEst, effInterval };
      }

      const elapsedDays = addedKm / vehicle.velocity;
      const daysLeft = Math.round(item.daysLeftAtBase - elapsedDays);
      const pctUsed = Math.min(1, Math.max(0, (item.intervalDays - daysLeft) / item.intervalDays));
      let status = "ok";
      if (daysLeft < 0) status = "danger";
      else if (daysLeft <= 30) status = "warn";
      return {
        status,
        pctUsed,
        urgency: status === "danger" ? 1.2 + Math.abs(daysLeft) / 365 : status === "warn" ? 0.85 : pctUsed,
        daysLeft,
      };
    }

    function setGaugeVisual(pctUsed, status) {
      const clamped = Math.min(1, Math.max(0, pctUsed));
      const offset = GAUGE_ARC_LEN * (1 - clamped);
      const deg = -125 + clamped * 250;
      const color = status === "danger" ? "var(--danger)" : status === "warn" ? "var(--warn)" : "var(--ok)";
      if (gaugeArc) {
        gaugeArc.style.strokeDashoffset = offset.toFixed(2);
        gaugeArc.style.stroke = color;
      }
      if (gaugeNeedle) gaugeNeedle.style.setProperty("--needle-deg", `${deg.toFixed(1)}deg`);
    }

    function renderInspector(vehicle, evaluatedList) {
      const target = evaluatedList.find((e) => e.item.id === selectedItemId) || evaluatedList[0];
      if (!target || !piDot || !piTitle || !piMeta || !piChip) return;
      const rt = RUNTIME[currentLang];
      const { item, res } = target;
      piDot.setAttribute("data-status", res.status);
      piChip.setAttribute("data-status", res.status);
      piChip.textContent = rt["status_" + res.status];
      piTitle.textContent = item.name[currentLang];

      if (item.kind === "distance") {
        const remTxt = res.remaining >= 0
          ? `${formatNumber(res.remaining, currentLang)} km ${rt.left_km} (~${formatNumber(res.daysEst, currentLang)} ${rt.days_word})`
          : `${formatNumber(Math.abs(res.remaining), currentLang)} km ${rt.over_km}`;
        piMeta.textContent = `${rt.last_lbl}: ${formatNumber(item.lastOdo, currentLang)} km (${item.lastDate[currentLang]}) · ${remTxt}`;
      } else {
        const dTxt = res.daysLeft >= 0
          ? `${formatNumber(res.daysLeft, currentLang)} ${rt.days_left}`
          : `${formatNumber(Math.abs(res.daysLeft), currentLang)} ${rt.days_over}`;
        piMeta.textContent = `${rt.last_lbl}: ${item.lastDate[currentLang]} · ${dTxt}`;
      }

      pinsMount.querySelectorAll(".veh-pin").forEach((pin) => {
        pin.classList.toggle("is-focused", pin.getAttribute("data-item") === item.id);
      });
      serviceGrid.querySelectorAll(".svc-row").forEach((row) => {
        row.classList.toggle("is-focused", row.getAttribute("data-item") === item.id);
      });
    }

    function renderVehicleBase() {
      const v = vehicles[activeVehicleId];
      svgMount.innerHTML = v.svg;
      const svgEl = svgMount.querySelector("svg");
      if (svgEl) svgEl.setAttribute("aria-label", v.ariaLabel[currentLang]);

      pinsMount.innerHTML = "";
      v.items.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "veh-pin";
        btn.setAttribute("data-item", item.id);
        btn.setAttribute("data-status", "ok");
        btn.style.setProperty("--x", `${item.pin.x}%`);
        btn.style.setProperty("--y", `${item.pin.y}%`);
        btn.innerHTML = `<span class="pin-dot" aria-hidden="true"></span><span class="pin-lbl">${item.shortName[currentLang]}</span>`;
        btn.addEventListener("mouseenter", () => {
          selectedItemId = item.id;
          renderState(true);
        });
        btn.addEventListener("focus", () => {
          selectedItemId = item.id;
          renderState(true);
        });
        btn.addEventListener("click", () => {
          selectedItemId = item.id;
          renderState(true);
        });
        pinsMount.appendChild(btn);
      });
    }

    function renderState(skipGaugeSweep = false) {
      const v = vehicles[activeVehicleId];
      const rt = RUNTIME[currentLang];
      const totalOdo = v.baseOdo + addedKm;

      // SWAP THE VISIBLE MAIN STAGE IN PLACE ABOVE THE FOLD
      const isWorkshop = activeMode === "workshop";
      if (clusterStage) clusterStage.hidden = isWorkshop;
      if (workshopStage) workshopStage.hidden = !isWorkshop;

      vehModelEl.textContent = v.label[currentLang];
      vehSpecEl.textContent = v.spec[currentLang];
      updateOdoDrum(totalOdo);

      if (slider) {
        slider.style.setProperty("--control-value", String(addedKm));
        slider.setAttribute("aria-valuetext", `${formatNumber(addedKm, currentLang)} ${rt.added_suffix}`);
      }
      if (sliderDelta) sliderDelta.textContent = `+${formatNumber(addedKm, currentLang)} km`;

      jumpButtons.forEach((btn) => {
        const val = Number(btn.getAttribute("data-jump"));
        if (val > 0) btn.textContent = `+${formatNumber(val, currentLang)} km`;
      });

      // Evaluate items
      const evaluated = v.items.map((item) => ({ item, res: evaluateItem(item, v) }));
      let mostUrgent = evaluated[0];
      evaluated.forEach((entry) => {
        if (entry.res.urgency > mostUrgent.res.urgency) mostUrgent = entry;
        const pinEl = pinsMount.querySelector(`.veh-pin[data-item="${entry.item.id}"]`);
        if (pinEl) {
          pinEl.setAttribute("data-status", entry.res.status);
          const lbl = pinEl.querySelector(".pin-lbl");
          if (lbl) lbl.textContent = entry.item.shortName[currentLang];
          pinEl.setAttribute("aria-label", `${entry.item.name[currentLang]} — ${rt["status_" + entry.res.status]}`);
        }
      });

      // Render Shop Card View (above the fold when activeMode === "workshop")
      if (wkTitle) wkTitle.textContent = `${TRANSLATIONS[currentLang].mode_workshop} — ${v.label[currentLang]}`;
      if (wkOdoVal) wkOdoVal.textContent = `${formatNumber(totalOdo, currentLang)} km`;
      if (wkItem) wkItem.textContent = v.warrantyCard.item[currentLang];
      if (wkMeta) wkMeta.textContent = v.warrantyCard.meta[currentLang];
      if (wkValid) wkValid.textContent = v.warrantyCard.valid[currentLang];

      const okItems = evaluated.filter((e) => e.res.status === "ok");
      const dueItems = evaluated.filter((e) => e.res.status !== "ok");

      if (wkOkList) {
        wkOkList.innerHTML = okItems.length
          ? okItems
              .map(({ item, res }) => {
                const detail = item.kind === "distance"
                  ? `${rt.last_lbl}: ${formatNumber(item.lastOdo, currentLang)} km · ${formatNumber(res.remaining, currentLang)} km ${rt.left_km}`
                  : `${rt.last_lbl}: ${item.lastDate[currentLang]} · ${formatNumber(res.daysLeft, currentLang)} ${rt.days_left}`;
                return `<div class="wk-item"><div><strong>${item.name[currentLang]}</strong><small>${detail}</small></div><span class="svc-chip" data-status="ok">${rt.skip_pill}</span></div>`;
              })
              .join("")
          : `<div class="wk-empty">${rt.wk_all_ok}</div>`;
      }

      if (wkDueList) {
        wkDueList.innerHTML = dueItems.length
          ? dueItems
              .map(({ item, res }) => {
                const detail = item.kind === "distance"
                  ? (res.remaining >= 0
                      ? `${formatNumber(res.remaining, currentLang)} km ${rt.left_km} (~${formatNumber(res.daysEst, currentLang)} ${rt.days_word})`
                      : `${formatNumber(Math.abs(res.remaining), currentLang)} km ${rt.over_km}`)
                  : (res.daysLeft >= 0
                      ? `${formatNumber(res.daysLeft, currentLang)} ${rt.days_left}`
                      : `${formatNumber(Math.abs(res.daysLeft), currentLang)} ${rt.days_over}`);
                return `<div class="wk-item"><div><strong>${item.name[currentLang]}</strong><small>${detail}</small></div><span class="svc-chip" data-status="${res.status}">${rt.due_pill}</span></div>`;
              })
              .join("")
          : `<div class="wk-empty">${rt.wk_none_due}</div>`;
      }

      // Render Breakdown Bars Deck
      serviceGrid.innerHTML = evaluated
        .map(({ item, res }) => {
          const barWidth = Math.round(res.pctUsed * 100);
          let leftDetail = "";
          let rightDetail = "";
          if (item.kind === "distance") {
            const sevNote = severeMode && item.severeAffected ? ` · ${rt.severe_tag}` : "";
            leftDetail = `${rt.interval_lbl}: ${formatNumber(res.effInterval, currentLang)} km${sevNote}`;
            rightDetail = res.remaining >= 0
              ? `${formatNumber(res.remaining, currentLang)} km ${rt.left_km} (~${formatNumber(res.daysEst, currentLang)} ${rt.days_word})`
              : `${formatNumber(Math.abs(res.remaining), currentLang)} km ${rt.over_km}`;
          } else {
            leftDetail = `${rt.interval_lbl}: ${item.intervalDays} ${rt.days_word}`;
            rightDetail = res.daysLeft >= 0
              ? `${formatNumber(res.daysLeft, currentLang)} ${rt.days_left}`
              : `${formatNumber(Math.abs(res.daysLeft), currentLang)} ${rt.days_over}`;
          }
          return `<button type="button" class="svc-row${selectedItemId === item.id ? " is-focused" : ""}" data-item="${item.id}">
            <div class="svc-row-top">
              <div><div class="svc-name">${item.name[currentLang]}</div><div class="svc-meta">${item.note[currentLang]}</div></div>
              <span class="svc-chip" data-status="${res.status}">${rt["status_" + res.status]}</span>
            </div>
            <div class="svc-bar" aria-hidden="true"><div class="svc-bar-fill" data-status="${res.status}" style="width:${barWidth}%"></div></div>
            <div class="svc-detail"><span>${leftDetail}</span><span>${rightDetail}</span></div>
          </button>`;
        })
        .join("");

      serviceGrid.querySelectorAll(".svc-row").forEach((row) => {
        row.addEventListener("click", () => {
          selectedItemId = row.getAttribute("data-item");
          renderState(true);
        });
        row.addEventListener("mouseenter", () => {
          selectedItemId = row.getAttribute("data-item");
          renderInspector(v, evaluated);
        });
      });

      if (mostUrgent) {
        const st = mostUrgent.res.status;
        gaugeStatus.setAttribute("data-status", st);
        gaugeStatus.textContent = rt["status_" + st];
        gaugeCaption.textContent = `${st === "danger" ? rt.urgent_overdue : rt.next_check} ${mostUrgent.item.name[currentLang]}`;
        if (!skipGaugeSweep) setGaugeVisual(mostUrgent.res.pctUsed, st);
      }

      renderInspector(v, evaluated);
    }

    function runIgnitionSweep() {
      if (ignitionDone) return;
      ignitionDone = true;
      const v = vehicles[activeVehicleId];
      let target = evaluateItem(v.items[0], v);
      v.items.forEach((item) => {
        const r = evaluateItem(item, v);
        if (r.urgency > target.urgency) target = r;
      });
      if (prefersReduced) {
        setGaugeVisual(target.pctUsed, target.status);
        return;
      }
      setGaugeVisual(0.02, "ok");
      window.setTimeout(() => setGaugeVisual(0.92, "warn"), 120);
      window.setTimeout(() => setGaugeVisual(target.pctUsed, target.status), 520);
    }

    vehButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextId = btn.getAttribute("data-vehicle");
        if (!nextId || !vehicles[nextId] || nextId === activeVehicleId) return;
        activeVehicleId = nextId;
        selectedItemId = vehicles[nextId].items[0].id;
        vehButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.getAttribute("data-vehicle") === activeVehicleId)));
        positionSwitcherPill();
        renderVehicleBase();
        renderState(false);
      });
    });

    modeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.getAttribute("data-mode");
        if (!nextMode || nextMode === activeMode) return;
        activeMode = nextMode;
        modeButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.getAttribute("data-mode") === activeMode)));
        renderState(false);
      });
    });

    if (slider) {
      slider.addEventListener("input", () => {
        addedKm = Number(slider.value) || 0;
        renderState(false);
      });
    }

    jumpButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        addedKm = Number(btn.getAttribute("data-jump")) || 0;
        if (slider) slider.value = String(addedKm);
        renderState(false);
      });
    });

    function toggleSevere() {
      severeMode = !severeMode;
      severeBtn.setAttribute("aria-checked", String(severeMode));
      renderState(false);
    }

    if (severeBtn) severeBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleSevere(); });
    if (severeWrap) severeWrap.addEventListener("click", (e) => { if (e.target !== severeBtn) toggleSevere(); });

    window.addEventListener("resize", positionSwitcherPill);
    langCallbacks.push(() => {
      renderVehicleBase();
      renderState(false);
      window.requestAnimationFrame(positionSwitcherPill);
    });

    buildOdoDrum();
    renderVehicleBase();
    renderState(true);
    window.requestAnimationFrame(() => {
      positionSwitcherPill();
      runIgnitionSweep();
    });
  }

  /* =========================================================
     3. Interactive 6-System 54-Item Automotive Catalog Tabs
     ========================================================= */
  function initCatalogTabs() {
    const grid = document.getElementById("cat-grid");
    const panel = document.getElementById("panel-catalog");
    const tabs = Array.from(document.querySelectorAll(".cat-tab[data-cat]"));
    if (!grid || !tabs.length) return;

    let activeCat = "engine";

    function renderCatalog() {
      const rt = RUNTIME[currentLang];
      const list = activeCat === "docs"
        ? CATALOG_DATA.docs[currentLang]
        : CATALOG_DATA[activeCat].map((item) => ({
            name: item.name[currentLang],
            intv: item.intv[currentLang],
            tier: item.tier,
            tags: item.tags[currentLang],
          }));

      grid.innerHTML = list
        .map((item) => {
          const badgeCls = item.tier === "default" ? "tier-badge is-default" : "tier-badge";
          const badgeTxt = item.tier === "default" ? rt.tier_default : rt.tier_opt;
          const tagsHtml = item.tags.map((t) => `<span class="cat-tag">${t}</span>`).join("");
          return `<article class="cat-card">
            <div class="cat-card-top">
              <strong>${item.name}</strong>
              <span class="${badgeCls}">${badgeTxt}</span>
            </div>
            <span class="cat-interval">${item.intv}</span>
            <div class="cat-tags">${tagsHtml}</div>
          </article>`;
        })
        .join("");
    }

    function selectTab(tab) {
      activeCat = tab.getAttribute("data-cat");
      tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
      if (panel) panel.setAttribute("aria-labelledby", tab.id);
      if (typeof tab.scrollIntoView === "function") {
        tab.scrollIntoView({ block: "nearest", inline: "nearest" });
      }
      renderCatalog();
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => selectTab(tab));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          const next = tabs[(idx + 1) % tabs.length];
          next.focus();
          selectTab(next);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
          prev.focus();
          selectTab(prev);
        }
      });
    });

    langCallbacks.push(renderCatalog);
    renderCatalog();
  }

  /* =========================================================
     4. Interactive Mobile Phone App Preview
     ========================================================= */
  function initPhonePreview() {
    const mount = document.getElementById("phone-screen-mount");
    const buttons = Array.from(document.querySelectorAll(".screen-btn[data-screen]"));
    if (!mount || !buttons.length) return;

    let activeScreen = "home";

    function renderScreen() {
      const scr = PHONE_SCREENS[activeScreen] || PHONE_SCREENS.home;
      mount.innerHTML = scr[currentLang];
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeScreen = btn.getAttribute("data-screen");
        buttons.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
        renderScreen();
      });
    });

    langCallbacks.push(renderScreen);
    renderScreen();
  }

  /* =========================================================
     5. Calm Motion Choreography & Sticky Ownership Story
     ========================================================= */
  function initStoryAndMotion() {
    const steps = Array.from(document.querySelectorAll(".story-step[data-step-index]"));

    function setActiveStory(idx) {
      steps.forEach((el) => el.classList.toggle("is-active", Number(el.getAttribute("data-step-index")) === idx));
      document.querySelectorAll(".stage-scene[data-scene-index]").forEach((el) => {
        el.classList.toggle("is-active", Number(el.getAttribute("data-scene-index")) === idx);
      });
    }

    steps.forEach((stepEl) => {
      stepEl.addEventListener("click", () => setActiveStory(Number(stepEl.getAttribute("data-step-index"))));
    });

    if (typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined" && !prefersReduced) {
      const gsap = window.gsap;
      const ScrollTrigger = window.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      gsap.from(".hero-top h1", { y: 18, opacity: 0.01, duration: 0.6, ease: "power3.out", clearProps: "transform,opacity" });
      gsap.from(".hero-side", { y: 14, opacity: 0.01, duration: 0.56, delay: 0.07, ease: "power3.out", clearProps: "transform,opacity" });
      gsap.from("#cockpit", { y: 22, opacity: 0.01, duration: 0.66, delay: 0.12, ease: "power3.out", clearProps: "transform,opacity" });

      const radarLine = document.getElementById("radar-line");
      if (radarLine && typeof radarLine.getTotalLength === "function") {
        const len = radarLine.getTotalLength();
        gsap.set(radarLine, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(radarLine, {
          strokeDashoffset: 0,
          duration: 0.72,
          ease: "power2.out",
          scrollTrigger: { trigger: "#radar", start: "top 76%", once: true },
        });
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 960px)", () => {
        steps.forEach((stepEl) => {
          const idx = Number(stepEl.getAttribute("data-step-index"));
          ScrollTrigger.create({
            trigger: stepEl,
            start: "top 58%",
            end: "bottom 42%",
            onEnter: () => setActiveStory(idx),
            onEnterBack: () => setActiveStory(idx),
          });
        });
      });
      return;
    }

    if (steps.length && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveStory(Number(entry.target.getAttribute("data-step-index")));
          });
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
      );
      steps.forEach((s) => io.observe(s));
    }
  }

  // Boot
  applyLanguage(currentLang, false);
  initNavbar();
  initSimulator();
  initCatalogTabs();
  initPhonePreview();
  initStoryAndMotion();

  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
})();
