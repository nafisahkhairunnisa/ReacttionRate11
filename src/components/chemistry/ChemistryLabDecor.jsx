/**
 * ChemistryLabDecor Component - ChemVerse
 * Ilustrasi animasi peralatan laboratorium kimia (labu alas bulat, erlenmeyer,
 * tabung reaksi, botol reagen, gelembung & tetesan larutan) sesuai referensi gambar,
 * disesuaikan dengan Color Palette: #5D688B, #F7A6A6, #FFDCB7, #FFF2EF.
 */
export function ChemistryLabDecor({ compact = false }) {
  return (
    <div
      className={`chem-lab-decor-wrap${compact ? ' chem-lab-decor-wrap--compact' : ''}`}
      aria-hidden="true"
    >
      <svg
        className="chem-lab-svg"
        viewBox="0 0 340 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="palIndigoGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7782A6" />
            <stop offset="100%" stopColor="#5D688B" />
          </linearGradient>
          <linearGradient id="palCoralGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F9BDBD" />
            <stop offset="100%" stopColor="#F7A6A6" />
          </linearGradient>
          <linearGradient id="palPeachGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFE6CA" />
            <stop offset="100%" stopColor="#FFDCB7" />
          </linearGradient>
          <linearGradient id="palSoftBlend" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F7A6A6" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#5D688B" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Latar Halo Halus */}
        <circle cx="176" cy="185" r="138" fill="#FFF2EF" stroke="#F7A6A6" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.85" />
        <circle cx="176" cy="185" r="112" fill="#FFDCB7" opacity="0.22" />

        {/* 1. LABU ALAS BULAT (KANAN ATAS) — Cairan Indigo Slate #5D688B */}
        <g className="lab-anim-flask-round">
          {/* Leher labu */}
          <path
            d="M148 28 L178 72 L152 92 L122 48 Z"
            fill="#FFFFFF"
            fillOpacity="0.82"
            stroke="#5D688B"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <ellipse cx="135" cy="38" rx="18" ry="7" transform="rotate(-38 135 38)" fill="#FFF2EF" stroke="#5D688B" strokeWidth="3.2" />

          {/* Bola labu */}
          <circle cx="222" cy="118" r="68" fill="#FFFFFF" fillOpacity="0.85" stroke="#5D688B" strokeWidth="3.5" />
          {/* Cairan bergelombang #5D688B */}
          <path
            className="lab-anim-liquid-wave"
            d="M162 128 C185 112, 212 142, 240 124 C258 112, 275 116, 285 128 A64 64 0 0 1 162 128 Z"
            fill="url(#palIndigoGrad)"
            opacity="0.88"
          />
          {/* Highlight kaca */}
          <path d="M250 72 A52 52 0 0 1 274 114" stroke="#FFF2EF" strokeWidth="5" strokeLinecap="round" opacity="0.9" />
          {/* Gelembung melayang di dalam labu */}
          <circle className="lab-bubble lab-bubble-1" cx="195" cy="108" r="6" fill="#FFDCB7" stroke="#5D688B" strokeWidth="1.8" />
          <circle className="lab-bubble lab-bubble-2" cx="235" cy="96" r="4" fill="#F7A6A6" stroke="#5D688B" strokeWidth="1.5" />
        </g>

        {/* 2. TABUNG REAKSI KIRI ATAS — Cairan Coral Blush #F7A6A6 */}
        <g className="lab-anim-tube-top">
          <g transform="rotate(36 105 95)">
            <rect x="86" y="18" width="38" height="148" rx="19" fill="#FFFFFF" fillOpacity="0.88" stroke="#5D688B" strokeWidth="3.4" />
            <ellipse cx="105" cy="20" rx="22" ry="6" fill="#FFF2EF" stroke="#5D688B" strokeWidth="3" />
            {/* Cairan coral */}
            <path
              d="M90 88 Q105 80 120 88 L120 144 A15 15 0 0 1 90 144 Z"
              fill="url(#palCoralGrad)"
            />
            <line x1="96" y1="42" x2="96" y2="128" stroke="#FFF2EF" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          </g>
          {/* Gelembung keluar dari tabung atas */}
          <circle className="lab-bubble lab-bubble-3" cx="62" cy="82" r="14" fill="#FFDCB7" fillOpacity="0.8" stroke="#5D688B" strokeWidth="2.2" />
          <circle className="lab-bubble lab-bubble-1" cx="64" cy="106" r="6" fill="#F7A6A6" stroke="#5D688B" strokeWidth="1.8" />
        </g>

        {/* 3. BOTOL PIPET / REAGEN KANAN TENGAH — Campuran Coral + Indigo */}
        <g className="lab-anim-bottle">
          <g transform="rotate(38 228 210)">
            {/* Ujung pipet */}
            <path d="M219 124 C219 108, 228 100, 228 100 C228 100, 237 108, 237 124 Z" fill="#FFF2EF" stroke="#5D688B" strokeWidth="3" />
            <rect x="213" y="124" width="30" height="14" rx="5" fill="#FFDCB7" stroke="#5D688B" strokeWidth="3" />
            {/* Badan botol */}
            <rect x="196" y="138" width="64" height="118" rx="18" fill="#FFFFFF" fillOpacity="0.9" stroke="#5D688B" strokeWidth="3.4" />
            {/* Cairan lembut */}
            <path
              d="M200 185 Q228 175 256 185 L256 238 A14 14 0 0 1 242 252 L214 252 A14 14 0 0 1 200 238 Z"
              fill="url(#palSoftBlend)"
              opacity="0.82"
            />
            <line x1="208" y1="152" x2="208" y2="228" stroke="#FFF2EF" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </g>

        {/* 4. LABU ERLENMEYER KIRI BAWAH — Cairan Warm Peach #FFDCB7 */}
        <g className="lab-anim-erlenmeyer">
          <path
            d="M84 146 L122 142 L130 198 L178 268 C184 278, 178 292, 165 294 L82 304 C69 306, 61 293, 66 282 L94 202 Z"
            fill="#FFFFFF"
            fillOpacity="0.9"
            stroke="#5D688B"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <ellipse cx="103" cy="144" rx="22" ry="5.5" transform="rotate(-7 103 144)" fill="#FFF2EF" stroke="#5D688B" strokeWidth="3" />
          {/* Cairan Peach Cream */}
          <path
            className="lab-anim-liquid-wave"
            d="M82 232 Q118 220 148 232 L173 268 C178 276, 173 288, 162 289 L84 299 C74 300, 68 290, 72 281 Z"
            fill="url(#palPeachGrad)"
          />
          {/* Garis takaran */}
          <line x1="90" y1="248" x2="104" y2="246" stroke="#5D688B" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
          <line x1="88" y1="264" x2="106" y2="262" stroke="#5D688B" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
          {/* Gelembung naik */}
          <circle className="lab-bubble lab-bubble-2" cx="106" cy="204" r="7" fill="#F7A6A6" stroke="#5D688B" strokeWidth="2" />
          <circle className="lab-bubble lab-bubble-1" cx="114" cy="222" r="3.5" fill="#FFDCB7" stroke="#5D688B" strokeWidth="1.6" />
        </g>

        {/* 5. TABUNG REAKSI BAWAH MENUANG TETESAN — Cairan Indigo #5D688B */}
        <g className="lab-anim-pour-tube">
          <g transform="rotate(40 165 296)">
            <rect x="148" y="216" width="34" height="132" rx="17" fill="#FFFFFF" fillOpacity="0.9" stroke="#5D688B" strokeWidth="3.4" />
            <path
              d="M153 230 Q165 238 177 230 L177 330 A12 12 0 0 1 153 330 Z"
              fill="url(#palIndigoGrad)"
              opacity="0.88"
            />
            <ellipse cx="165" cy="346" rx="19" ry="5.5" fill="#FFF2EF" stroke="#5D688B" strokeWidth="3" />
          </g>
          {/* Tetesan cairan animasi jatuh */}
          <path
            className="lab-anim-droplet"
            d="M126 322 C126 322, 134 342, 128 352 C123 360, 113 356, 114 347 C115 339, 126 322, 126 322 Z"
            fill="#5D688B"
            stroke="#495373"
            strokeWidth="2"
          />
          <circle className="lab-anim-droplet-mini" cx="136" cy="364" r="4.5" fill="#F7A6A6" stroke="#5D688B" strokeWidth="1.8" />
        </g>

        {/* Aksen Sparkle Molekul Kecil */}
        <circle className="lab-bubble lab-bubble-3" cx="290" cy="210" r="5" fill="#F7A6A6" opacity="0.85" />
        <circle className="lab-bubble lab-bubble-2" cx="44" cy="225" r="4" fill="#5D688B" opacity="0.6" />
      </svg>
    </div>
  );
}
