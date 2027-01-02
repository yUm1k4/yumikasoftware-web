(() => {
  "use strict";

  /**
   * Hand-crafted technical side-profile vehicle SVGs & maintenance presets.
   * Follows strict 3-weight drafting hierarchy:
   *   .veh-sil    (1.8px) outer silhouette & tires
   *   .veh-part   (1.1px) suspension, drivetrain, glass, rotors
   *   .veh-guide  (0.7px) calibration lines, spokes, battery cell dividers
   * All brand-neutral to avoid trademark clutter in global EN/ID listings.
   */
  window.MOTOFOLIO_VEHICLES = {
    scooter: {
      id: "scooter",
      baseOdo: 15600,
      velocity: 38,
      unit: "km/L",
      baseline: 44.2,
      fuelType: "ice",
      label: { en: "Scooter 160 Matic", id: "Skutik 160 Matic" },
      shortLabel: { en: "Scooter 160", id: "Skutik 160" },
      spec: { en: "160cc CVT · 38 km/day avg", id: "160cc CVT · 38 km/hari" },
      ariaLabel: {
        en: "Technical side profile diagram of a 160cc automatic scooter with interactive service component pins",
        id: "Diagram profil samping teknis skutik matic 160cc dengan titik komponen servis interaktif",
      },
      warrantyCard: {
        item: { en: "Battery (12V AGM)", id: "Aki (12V AGM)" },
        meta: { en: "Replaced at 14,100 km · Receipt attached", id: "Ganti di 14.100 km · Struk tersimpan" },
        valid: { en: "WARRANTY UNTIL AUG 2027", id: "GARANSI HINGGA AGU 2027" },
      },
      svg: `
        <svg viewBox="0 0 640 270" role="img" class="veh-svg" aria-label="Scooter 160 Matic technical profile">
          <line x1="36" y1="228" x2="604" y2="228" class="veh-guide"/>
          <line x1="158" y1="228" x2="158" y2="236" class="veh-guide"/>
          <line x1="476" y1="228" x2="476" y2="236" class="veh-guide"/>
          <line x1="158" y1="234" x2="476" y2="234" class="veh-guide" stroke-dasharray="4 4"/>
          <!-- Wheels & Rotors -->
          <circle cx="158" cy="184" r="44" class="veh-wheel"/>
          <circle cx="158" cy="184" r="29" class="veh-rim"/>
          <circle cx="158" cy="184" r="16" class="veh-part"/>
          <circle cx="158" cy="184" r="5" class="veh-part"/>
          <path d="M158 155v13M132 175l12 5M141 208l8-11M175 208l-8-11M184 175l-12 5" class="veh-guide"/>
          <circle cx="476" cy="184" r="44" class="veh-wheel"/>
          <circle cx="476" cy="184" r="29" class="veh-rim"/>
          <circle cx="476" cy="184" r="12" class="veh-part"/>
          <path d="M476 155v17M450 175l15 6M459 208l10-14M493 208l-10-14M502 175l-15 6" class="veh-guide"/>
          <!-- Main Body Shell -->
          <path d="M196 178L216 122L228 84C231 74 239 68 250 68L264 68L252 108L244 166C243 176 248 182 258 182L322 182C333 182 340 176 342 164L348 124L416 112L512 108C524 108 532 115 530 124L500 138L442 152L394 188L204 188Z" class="veh-body"/>
          <!-- Seat & Rear Grab Rail -->
          <path d="M332 122C340 109 354 104 374 103L488 94C502 93 513 98 518 107L416 112L348 124Z" class="veh-shade"/>
          <path d="M492 94L532 91C536 91 539 95 536 98L522 105" class="veh-part"/>
          <!-- Windscreen & Handlebar -->
          <path d="M226 84L210 56L222 50L248 68" class="veh-part"/>
          <path d="M248 68L270 64L274 71L256 76" class="veh-part"/>
          <path d="M242 64L254 42L272 39" class="veh-part"/>
          <!-- Front Fender & Fork -->
          <path d="M112 160C122 134 148 124 176 130C188 133 196 140 201 148L182 146C166 136 140 138 126 154Z" class="veh-shade"/>
          <line x1="158" y1="184" x2="225" y2="96" class="veh-sil"/>
          <line x1="164" y1="184" x2="231" y2="98" class="veh-guide"/>
          <!-- Headlamp & Tail Plate Bracket -->
          <path d="M206 106L222 101L218 118L202 119Z" class="veh-accent-fill"/>
          <path d="M518 124L542 152L534 156L510 132" class="veh-part"/>
          <!-- Engine Block & CVT Housing -->
          <path d="M338 164L388 158L404 174L392 198L340 196Z" class="veh-shade"/>
          <path d="M388 176C388 164 398 158 412 159L478 171C489 173 494 182 490 192C486 200 476 204 464 202L406 196C394 195 388 186 388 176Z" class="veh-part"/>
          <circle cx="408" cy="179" r="9" class="veh-guide"/>
          <circle cx="476" cy="184" r="9" class="veh-guide"/>
          <!-- Exhaust & Rear Shock -->
          <path d="M406 196L504 168L522 174L514 192L414 204Z" class="veh-shade"/>
          <line x1="444" y1="126" x2="462" y2="170" class="veh-part" stroke-dasharray="3 3"/>
          <!-- Footboard Mat Line & Panel Seams -->
          <line x1="256" y1="176" x2="326" y2="176" class="veh-guide"/>
          <path d="M248 112L320 132L320 176" class="veh-guide"/>
          <path d="M372 118L498 114" class="veh-guide"/>
        </svg>
      `,
      items: [
        {
          id: "oil",
          kind: "distance",
          interval: 2500,
          lastOdo: 15600,
          severeAffected: true,
          pin: { x: 56.9, y: 65.2 },
          name: { en: "Engine oil (10W-30)", id: "Oli mesin (10W-30)" },
          note: { en: "Recommended 2,500 km normal / 1,875 km heavy city traffic", id: "Rekomendasi 2.500 km normal / 1.875 km macet berat" },
        },
        {
          id: "cvt",
          kind: "distance",
          interval: 6000,
          lastOdo: 12600,
          severeAffected: true,
          pin: { x: 67.5, y: 67.4 },
          name: { en: "CVT clean & gear oil", id: "Servis CVT & oli gardan" },
          note: { en: "Belt dust check, rollers, and final drive oil", id: "Cek v-belt, roller, dan oli gardan" },
        },
        {
          id: "brakes",
          kind: "distance",
          interval: 10000,
          lastOdo: 9600,
          severeAffected: false,
          pin: { x: 24.4, y: 67.8 },
          name: { en: "Front brake pads", id: "Kampas rem depan" },
          note: { en: "Single-piston caliper pad thickness check", id: "Cek ketebalan kampas cakram depan" },
        },
        {
          id: "doc",
          kind: "time",
          intervalDays: 365,
          daysLeftAtBase: 56,
          pin: { x: 82.0, y: 51.0 },
          name: { en: "Annual Registration / MOT", id: "Pajak STNK Tahunan" },
          note: { en: "Local alert 30 days and 7 days before due date", id: "Pengingat lokal H-30 dan H-7 jatuh tempo" },
        },
      ],
    },

    sport: {
      id: "sport",
      baseOdo: 21400,
      velocity: 32,
      unit: "km/L",
      baseline: 31.5,
      fuelType: "ice",
      label: { en: "Sport 250", id: "Sport 250" },
      shortLabel: { en: "Sport 250", id: "Sport 250" },
      spec: { en: "250cc Chain · 32 km/day avg", id: "250cc Rantai · 32 km/hari" },
      ariaLabel: {
        en: "Technical side profile diagram of a 250cc sport motorcycle with interactive service component pins",
        id: "Diagram profil samping teknis motor sport 250cc dengan titik komponen servis interaktif",
      },
      warrantyCard: {
        item: { en: "Drive chain kit (520 O-ring)", id: "Paket rantai & gir (520 O-ring)" },
        meta: { en: "Installed at 16,400 km · Receipt attached", id: "Pasang di 16.400 km · Struk tersimpan" },
        valid: { en: "LIFESPAN +18% VS PRIOR SET", id: "UMUR +18% DARI SET SEBELUMNYA" },
      },
      svg: `
        <svg viewBox="0 0 640 270" role="img" class="veh-svg" aria-label="Sport 250 technical profile">
          <line x1="36" y1="228" x2="604" y2="228" class="veh-guide"/>
          <line x1="146" y1="228" x2="146" y2="236" class="veh-guide"/>
          <line x1="494" y1="228" x2="494" y2="236" class="veh-guide"/>
          <line x1="146" y1="234" x2="494" y2="234" class="veh-guide" stroke-dasharray="4 4"/>
          <!-- Wheels & Discs -->
          <circle cx="146" cy="178" r="50" class="veh-wheel"/>
          <circle cx="146" cy="178" r="35" class="veh-rim"/>
          <circle cx="146" cy="178" r="21" class="veh-part"/>
          <circle cx="146" cy="178" r="6" class="veh-part"/>
          <path d="M146 143v14M114 166l14 5M124 205l9-12M168 205l-9-12M178 166l-14 5" class="veh-guide"/>
          <circle cx="494" cy="178" r="50" class="veh-wheel"/>
          <circle cx="494" cy="178" r="35" class="veh-rim"/>
          <circle cx="494" cy="178" r="16" class="veh-part"/>
          <circle cx="494" cy="178" r="6" class="veh-part"/>
          <path d="M494 143v19M462 166l16 6M472 205l11-15M516 205l-11-15M526 166l-16 6" class="veh-guide"/>
          <!-- Swingarm & Chain Run -->
          <path d="M352 164L494 173L494 183L356 184Z" class="veh-shade"/>
          <line x1="364" y1="169" x2="494" y2="162" class="veh-part" stroke-dasharray="3 2"/>
          <line x1="364" y1="186" x2="494" y2="194" class="veh-part" stroke-dasharray="3 2"/>
          <!-- Upswept Exhaust -->
          <path d="M300 198L392 198L516 146L524 156L406 208L306 208Z" class="veh-shade"/>
          <!-- Exposed Engine & Trellis Frame -->
          <path d="M262 128L348 122L364 168L340 198L276 196L256 164Z" class="veh-body"/>
          <path d="M236 100L346 114L356 164L276 148Z" class="veh-guide"/>
          <line x1="258" y1="114" x2="314" y2="146" class="veh-part"/>
          <line x1="304" y1="108" x2="294" y2="152" class="veh-part"/>
          <line x1="304" y1="108" x2="346" y2="146" class="veh-part"/>
          <!-- Tank, Fairing Nose & Tail -->
          <path d="M234 96C254 74 294 68 332 76C348 80 358 92 360 112L252 114Z" class="veh-body"/>
          <path d="M172 106L210 62L242 62L258 98L244 134L196 140Z" class="veh-body"/>
          <path d="M210 62L228 46L248 52L242 62Z" class="veh-shade"/>
          <path d="M180 100L202 98L192 114L174 112Z" class="veh-accent-fill"/>
          <path d="M358 112L420 108L438 92L514 82L526 92L450 118L364 128Z" class="veh-shade"/>
          <path d="M498 98L540 122L532 128L490 104" class="veh-part"/>
          <!-- Inverted Fork & Fender -->
          <line x1="146" y1="178" x2="218" y2="78" class="veh-sil"/>
          <line x1="154" y1="180" x2="225" y2="82" class="veh-guide"/>
          <path d="M104 156C116 128 148 116 178 128L164 136C144 130 122 138 114 158Z" class="veh-shade"/>
          <!-- Clip-on bar & Radiator -->
          <line x1="218" y1="78" x2="246" y2="76" class="veh-part"/>
          <rect x="228" y="138" width="22" height="34" rx="2" class="veh-part"/>
          <line x1="232" y1="146" x2="246" y2="146" class="veh-guide"/>
          <line x1="232" y1="154" x2="246" y2="154" class="veh-guide"/>
          <line x1="232" y1="162" x2="246" y2="162" class="veh-guide"/>
        </svg>
      `,
      items: [
        {
          id: "oil",
          kind: "distance",
          interval: 3000,
          lastOdo: 20800,
          severeAffected: true,
          pin: { x: 48.0, y: 71.5 },
          name: { en: "Engine oil & filter", id: "Oli mesin & filter" },
          note: { en: "Full synthetic 10W-40 interval adjusted for city heat", id: "Interval 10W-40 disesuaikan lalu lintas padat" },
        },
        {
          id: "chain",
          kind: "distance",
          interval: 8000,
          lastOdo: 16400,
          severeAffected: false,
          pin: { x: 71.5, y: 66.2 },
          name: { en: "Chain tension & sprocket", id: "Rantai & gir belakang" },
          note: { en: "Check slack, tooth wear, and O-ring lubrication", id: "Cek ketegangan, keausan gigi, dan pelumas" },
        },
        {
          id: "plug",
          kind: "distance",
          interval: 8000,
          lastOdo: 15400,
          severeAffected: false,
          pin: { x: 45.5, y: 42.5 },
          name: { en: "Spark plugs (twin)", id: "Busi (2 silinder)" },
          note: { en: "Gap inspection and electrode fouling check", id: "Cek celah busi dan kondisi pembakaran" },
        },
        {
          id: "doc",
          kind: "time",
          intervalDays: 365,
          daysLeftAtBase: 64,
          pin: { x: 82.8, y: 42.6 },
          name: { en: "Annual Registration / MOT", id: "Pajak STNK Tahunan" },
          note: { en: "Plate renewal & inspection date reminder", id: "Pengingat jatuh tempo pajak dan pelat" },
        },
      ],
    },

    mpv: {
      id: "mpv",
      baseOdo: 40200,
      velocity: 45,
      unit: "km/L",
      baseline: 13.4,
      fuelType: "ice",
      label: { en: "MPV 1.5 ICE", id: "MPV 1.5 Bensin" },
      shortLabel: { en: "MPV 1.5", id: "MPV 1.5" },
      spec: { en: "1.5L ICE · 45 km/day avg", id: "1.5L Bensin · 45 km/hari" },
      ariaLabel: {
        en: "Technical side profile diagram of a 1.5L family MPV car with interactive service component pins",
        id: "Diagram profil samping teknis mobil MPV 1.5L dengan titik komponen servis interaktif",
      },
      warrantyCard: {
        item: { en: "Front tires (set of 2)", id: "Ban depan (sepasang)" },
        meta: { en: "Replaced at 34,200 km · Receipt attached", id: "Ganti di 34.200 km · Struk tersimpan" },
        valid: { en: "ALIGNMENT CHECKED 6,000 KM AGO", id: "SPOORING TERAKHIR 6.000 KM LALU" },
      },
      svg: `
        <svg viewBox="0 0 640 270" role="img" class="veh-svg" aria-label="MPV 1.5 ICE technical profile">
          <line x1="36" y1="228" x2="604" y2="228" class="veh-guide"/>
          <line x1="164" y1="228" x2="164" y2="236" class="veh-guide"/>
          <line x1="482" y1="228" x2="482" y2="236" class="veh-guide"/>
          <line x1="164" y1="234" x2="482" y2="234" class="veh-guide" stroke-dasharray="4 4"/>
          <!-- Outer Body Shell -->
          <path d="M74 176L76 138C78 124 90 116 108 112L192 104L268 58C276 54 286 52 300 52L514 54C530 54 542 62 548 76L564 128L566 176C566 184 560 188 552 188L528 188A46 46 0 0 0 436 188L210 188A46 46 0 0 0 118 188L88 188C78 188 74 184 74 176Z" class="veh-body"/>
          <!-- Windows -->
          <path d="M210 104L276 64L344 64L344 106Z" class="veh-shade"/>
          <path d="M354 64L452 64L452 106L354 106Z" class="veh-shade"/>
          <path d="M462 64L526 65L542 106L462 106Z" class="veh-shade"/>
          <!-- Engine Bay Outline -->
          <rect x="108" y="124" width="76" height="40" rx="4" class="veh-guide" stroke-dasharray="4 3"/>
          <line x1="124" y1="136" x2="170" y2="136" class="veh-guide"/>
          <line x1="124" y1="148" x2="158" y2="148" class="veh-guide"/>
          <!-- Headlamp & Taillamp -->
          <path d="M78 134L104 126L100 140L76 144Z" class="veh-accent-fill"/>
          <path d="M548 116L564 118L565 136L550 134Z" class="veh-part"/>
          <!-- Door Seams & Handles -->
          <line x1="212" y1="106" x2="212" y2="180" class="veh-guide"/>
          <line x1="349" y1="64" x2="349" y2="182" class="veh-guide"/>
          <line x1="457" y1="64" x2="457" y2="180" class="veh-guide"/>
          <line x1="318" y1="120" x2="334" y2="120" class="veh-part"/>
          <line x1="426" y1="120" x2="442" y2="120" class="veh-part"/>
          <path d="M108 114L552 114" class="veh-guide"/>
          <line x1="218" y1="168" x2="428" y2="168" class="veh-guide"/>
          <!-- Wheels -->
          <circle cx="164" cy="188" r="40" class="veh-wheel"/>
          <circle cx="164" cy="188" r="25" class="veh-rim"/>
          <circle cx="164" cy="188" r="14" class="veh-part"/>
          <circle cx="164" cy="188" r="5" class="veh-part"/>
          <path d="M164 163v11M141 178l10 4M150 209l7-10M178 209l-7-10M187 178l-10 4" class="veh-guide"/>
          <circle cx="482" cy="188" r="40" class="veh-wheel"/>
          <circle cx="482" cy="188" r="25" class="veh-rim"/>
          <circle cx="482" cy="188" r="13" class="veh-part"/>
          <circle cx="482" cy="188" r="5" class="veh-part"/>
          <path d="M482 163v12M459 178l11 4M468 209l7-10M496 209l-7-10M505 178l-11 4" class="veh-guide"/>
          <!-- Roof Rail -->
          <line x1="292" y1="47" x2="510" y2="49" class="veh-part"/>
        </svg>
      `,
      items: [
        {
          id: "oil",
          kind: "distance",
          interval: 5000,
          lastOdo: 38400,
          severeAffected: true,
          pin: { x: 22.8, y: 53.5 },
          name: { en: "Engine oil & filter", id: "Oli mesin & filter oli" },
          note: { en: "5,000 km normal / 3,750 km stop-and-go commute", id: "5.000 km normal / 3.750 km rute macet" },
        },
        {
          id: "tires",
          kind: "distance",
          interval: 10000,
          lastOdo: 34200,
          severeAffected: false,
          pin: { x: 75.3, y: 69.6 },
          name: { en: "Tire rotation & balance", id: "Rotasi & balancing ban" },
          note: { en: "Cross-pattern rotation for even tread wear", id: "Rotasi silang agar keausan tapak merata" },
        },
        {
          id: "brakes",
          kind: "distance",
          interval: 20000,
          lastOdo: 25200,
          severeAffected: false,
          pin: { x: 25.6, y: 69.6 },
          name: { en: "Front brake pads", id: "Kampas rem depan" },
          note: { en: "Pad lining check and slide-pin greasing", id: "Cek sisa kampas dan pelumas pin kaliper" },
        },
        {
          id: "doc",
          kind: "time",
          intervalDays: 365,
          daysLeftAtBase: 72,
          pin: { x: 87.2, y: 49.0 },
          name: { en: "Annual Registration / MOT", id: "Pajak STNK Tahunan" },
          note: { en: "Annual renewal reminder with 5-year plate tracker", id: "Pengingat tahunan plus jadwal pelat 5 tahun" },
        },
      ],
    },

    ev: {
      id: "ev",
      baseOdo: 28500,
      velocity: 52,
      unit: "km/kWh",
      baseline: 6.1,
      fuelType: "ev",
      label: { en: "EV Crossover 72 kWh", id: "EV Crossover 72 kWh" },
      shortLabel: { en: "EV 72 kWh", id: "EV 72 kWh" },
      spec: { en: "72 kWh · 96.4% SoH · 52 km/day", id: "72 kWh · 96,4% SoH · 52 km/hari" },
      ariaLabel: {
        en: "Technical side profile diagram of a 72 kWh electric crossover with interactive service component pins",
        id: "Diagram profil samping teknis EV crossover 72 kWh dengan titik komponen servis interaktif",
      },
      warrantyCard: {
        item: { en: "HV Traction Battery (72 kWh)", id: "Baterai Utama HV (72 kWh)" },
        meta: { en: "Last SoH log: 96.4% at 28,500 km", id: "Log SoH terakhir: 96,4% di 28.500 km" },
        valid: { en: "8 YR / 160,000 KM COVERAGE", id: "GARANSI 8 THN / 160.000 KM" },
      },
      svg: `
        <svg viewBox="0 0 640 270" role="img" class="veh-svg" aria-label="EV Crossover 72 kWh technical profile">
          <line x1="36" y1="228" x2="604" y2="228" class="veh-guide"/>
          <line x1="168" y1="228" x2="168" y2="236" class="veh-guide"/>
          <line x1="482" y1="228" x2="482" y2="236" class="veh-guide"/>
          <line x1="168" y1="234" x2="482" y2="234" class="veh-guide" stroke-dasharray="4 4"/>
          <!-- Outer Fastback Crossover Shell -->
          <path d="M78 176L82 134C86 118 106 108 134 104L208 98L288 60C302 54 322 52 346 53L462 56C492 57 518 70 538 96L558 118L564 164C564 178 556 186 544 186L528 186A48 48 0 0 0 436 186L214 186A48 48 0 0 0 122 186L92 186C82 186 78 182 78 176Z" class="veh-body"/>
          <!-- Sleek Greenhouse -->
          <path d="M224 98L296 65L356 64L356 102Z" class="veh-shade"/>
          <path d="M366 64L456 66C478 67 498 76 516 98L366 102Z" class="veh-shade"/>
          <!-- Underfloor HV Battery Pack -->
          <rect x="224" y="168" width="202" height="24" rx="4" class="veh-accent-soft"/>
          <line x1="258" y1="168" x2="258" y2="192" class="veh-part"/>
          <line x1="292" y1="168" x2="292" y2="192" class="veh-part"/>
          <line x1="326" y1="168" x2="326" y2="192" class="veh-part"/>
          <line x1="360" y1="168" x2="360" y2="192" class="veh-part"/>
          <line x1="394" y1="168" x2="394" y2="192" class="veh-part"/>
          <!-- Aero Lightbar & Charge Port -->
          <path d="M84 126L118 119L114 128L82 132Z" class="veh-accent-fill"/>
          <rect x="466" y="114" width="24" height="16" rx="2" class="veh-part"/>
          <path d="M540 112L560 114L562 126L544 124Z" class="veh-part"/>
          <!-- Crisp Crease & Door Lines -->
          <path d="M122 108L546 108" class="veh-guide"/>
          <line x1="226" y1="100" x2="232" y2="164" class="veh-guide"/>
          <line x1="361" y1="64" x2="361" y2="164" class="veh-guide"/>
          <line x1="328" y1="120" x2="348" y2="120" class="veh-guide"/>
          <line x1="432" y1="120" x2="452" y2="120" class="veh-guide"/>
          <!-- Spoiler -->
          <path d="M494 60L540 70L534 76L490 66Z" class="veh-shade"/>
          <!-- Aero Wheels -->
          <circle cx="168" cy="186" r="42" class="veh-wheel"/>
          <circle cx="168" cy="186" r="28" class="veh-rim"/>
          <polygon points="168,162 184,174 178,198 158,198 152,174" class="veh-part"/>
          <circle cx="168" cy="186" r="6" class="veh-part"/>
          <circle cx="482" cy="186" r="42" class="veh-wheel"/>
          <circle cx="482" cy="186" r="28" class="veh-rim"/>
          <polygon points="482,162 498,174 492,198 472,198 466,174" class="veh-part"/>
          <circle cx="482" cy="186" r="6" class="veh-part"/>
        </svg>
      `,
      items: [
        {
          id: "cabin",
          kind: "distance",
          interval: 10000,
          lastOdo: 21500,
          severeAffected: true,
          pin: { x: 35.5, y: 40.5 },
          name: { en: "Cabin HEPA filter", id: "Filter kabin HEPA" },
          note: { en: "Shortened interval in dusty or high-pollution routes", id: "Interval diperpendek pada rute berdebu atau macet" },
        },
        {
          id: "tires",
          kind: "distance",
          interval: 8000,
          lastOdo: 23500,
          severeAffected: false,
          pin: { x: 26.2, y: 69.0 },
          name: { en: "EV tire rotation", id: "Rotasi ban EV" },
          note: { en: "Higher torque load wears driven tires faster", id: "Torsi instan EV mempercepat aus ban penggerak" },
        },
        {
          id: "hv",
          kind: "distance",
          interval: 15000,
          lastOdo: 19500,
          severeAffected: false,
          pin: { x: 50.8, y: 66.8 },
          name: { en: "HV battery & coolant", id: "Cek baterai HV & coolant" },
          note: { en: "Track optional SoH% alongside public DC fast sessions", id: "Catat SoH% opsional dan riwayat fast-charging DC" },
        },
        {
          id: "doc",
          kind: "time",
          intervalDays: 365,
          daysLeftAtBase: 80,
          pin: { x: 75.5, y: 45.2 },
          name: { en: "Annual EV Registration", id: "Pajak Tahunan EV" },
          note: { en: "Annual notice & charge-tariff summary ready for export", id: "Pengingat tahunan dan ringkasan tarif isi daya" },
        },
      ],
    },
  };
})();
