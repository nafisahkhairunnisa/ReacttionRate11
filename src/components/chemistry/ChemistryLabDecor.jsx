/**
 * ChemistryLabDecor Component - ChemVerse
 * Dekorasi animasi kimia ringan yang terinspirasi dari ilustrasi referensi pengguna:
 * - variant="flasks": 3 labu reaksi bergelembung & uap hangat (untuk Hero Beranda)
 * - variant="distillation": Rangkaian labu destilasi & pembakar (untuk Login / Lab)
 * - variant="molecules": Ornamen molekul, tabung reaksi, & atom berputar ringan
 * Seluruh warna disesuaikan dengan Color Palette: #5D688B, #F7A6A6, #FFDCB7, #FFF2EF.
 */
export function ChemistryLabDecor({ variant = 'flasks', compact = false }) {
  if (variant === 'molecules') {
    return (
      <div
        className={`chem-lab-decor-wrap chem-lab-decor-wrap--mini${compact ? ' chem-lab-decor-wrap--compact' : ''}`}
        aria-hidden="true"
      >
        <svg className="chem-lab-svg" viewBox="0 0 220 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Model Atom Berputar Ringan */}
          <g className="lab-anim-orbit">
            <ellipse cx="62" cy="72" rx="34" ry="13" transform="rotate(30 62 72)" stroke="#5D688B" strokeWidth="2.2" opacity="0.7" />
            <ellipse cx="62" cy="72" rx="34" ry="13" transform="rotate(-30 62 72)" stroke="#F7A6A6" strokeWidth="2.2" opacity="0.85" />
            <ellipse cx="62" cy="72" rx="34" ry="13" transform="rotate(90 62 72)" stroke="#5D688B" strokeWidth="2" opacity="0.55" />
            <circle cx="62" cy="72" r="8" fill="#F7A6A6" stroke="#5D688B" strokeWidth="2" />
            <circle cx="90" cy="56" r="4" fill="#5D688B" />
            <circle cx="34" cy="88" r="4" fill="#FFDCB7" stroke="#5D688B" strokeWidth="1.5" />
          </g>

          {/* Rangkaian Molekul Ball-and-Stick */}
          <g className="lab-anim-float-gentle">
            <line x1="138" y1="54" x2="168" y2="38" stroke="#5D688B" strokeWidth="3" strokeLinecap="round" />
            <line x1="168" y1="38" x2="192" y2="62" stroke="#5D688B" strokeWidth="3" strokeLinecap="round" />
            <line x1="168" y1="38" x2="164" y2="82" stroke="#5D688B" strokeWidth="3" strokeLinecap="round" />
            <circle cx="138" cy="54" r="9" fill="#FFDCB7" stroke="#5D688B" strokeWidth="2.4" />
            <circle cx="168" cy="38" r="11" fill="#5D688B" stroke="#495373" strokeWidth="2.4" />
            <circle cx="192" cy="62" r="8" fill="#F7A6A6" stroke="#5D688B" strokeWidth="2.2" />
            <circle cx="164" cy="82" r="10" fill="#FFF2EF" stroke="#5D688B" strokeWidth="2.4" />
          </g>

          {/* Kartu Unsur Mini */}
          <g className="lab-anim-tilt-soft">
            <rect x="118" y="94" width="34" height="32" rx="7" fill="#FFDCB7" stroke="#5D688B" strokeWidth="2" />
            <text x="135" y="114" textAnchor="middle" fill="#2B3245" fontSize="12" fontWeight="800" fontFamily="sans-serif">Eₐ</text>
          </g>
        </svg>
      </div>
    );
  }

  if (variant === 'distillation') {
    return (
      <div
        className={`chem-lab-decor-wrap${compact ? ' chem-lab-decor-wrap--compact' : ''}`}
        aria-hidden="true"
      >
        <svg className="chem-lab-svg" viewBox="0 0 320 260" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Dudukan Dasar */}
          <rect x="44" y="214" width="104" height="10" rx="4" fill="#E8EAF2" stroke="#5D688B" strokeWidth="2.5" />
          <line x1="60" y1="202" x2="132" y2="202" stroke="#5D688B" strokeWidth="3" strokeLinecap="round" />

          {/* Labu Kiri Berisi Cairan Soft Coral/Peach */}
          <g className="lab-anim-float-gentle">
            <rect x="82" y="88" width="28" height="36" rx="4" fill="#FFFFFF" stroke="#5D688B" strokeWidth="2.8" />
            <rect x="78" y="84" width="36" height="8" rx="4" fill="#FFF2EF" stroke="#5D688B" strokeWidth="2.5" />
            <circle cx="96" cy="156" r="46" fill="#FFFFFF" stroke="#5D688B" strokeWidth="2.8" />
            <path d="M54 156 A42 42 0 0 0 138 156 Z" fill="#F7A6A6" opacity="0.82" />
            <circle className="lab-bubble lab-bubble-1" cx="82" cy="172" r="5" fill="#FFF2EF" />
            <circle className="lab-bubble lab-bubble-2" cx="108" cy="166" r="4" fill="#FFDCB7" />
          </g>

          {/* Gelas Ukur Tengah Tinggi */}
          <rect x="148" y="42" width="36" height="162" rx="6" fill="#FFFFFF" fillOpacity="0.92" stroke="#5D688B" strokeWidth="2.8" />
          <rect x="151" y="76" width="30" height="125" rx="3" fill="#5D688B" opacity="0.85" />
          <line x1="150" y1="98" x2="163" y2="98" stroke="#FFF2EF" strokeWidth="2" />
          <line x1="150" y1="122" x2="163" y2="122" stroke="#FFF2EF" strokeWidth="2" />
          <line x1="150" y1="146" x2="163" y2="146" stroke="#FFF2EF" strokeWidth="2" />
          <circle className="lab-bubble lab-bubble-3" cx="166" cy="64" r="4" fill="#F7A6A6" />

          {/* Erlenmeyer Kanan + Nyala Api Pembakar */}
          <g className="lab-anim-erlenmeyer">
            <path
              d="M214 82 L248 82 L248 112 L276 196 C279 205, 273 212, 264 212 L198 212 C189 212, 183 205, 186 196 L214 112 Z"
              fill="#FFFFFF"
              fillOpacity="0.92"
              stroke="#5D688B"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M204 142 L258 142 L273 196 C275 202, 270 208, 263 208 L199 208 C192 208, 187 202, 189 196 Z"
              fill="#FFDCB7"
            />
            <circle className="lab-bubble lab-bubble-1" cx="222" cy="176" r="5" fill="#FFF2EF" />
            <circle className="lab-bubble lab-bubble-2" cx="242" cy="162" r="6" fill="#F7A6A6" opacity="0.85" />
          </g>

          {/* Lampu Pembakar Spiritus + Api Berkedip Lembut */}
          <rect x="190" y="196" width="38" height="26" rx="5" fill="#5D688B" stroke="#495373" strokeWidth="2.2" />
          <path
            className="lab-anim-flame"
            d="M209 170 C209 170, 219 182, 215 191 C212 196, 206 196, 203 191 C199 182, 209 170, 209 170 Z"
            fill="#F7A6A6"
            stroke="#5D688B"
            strokeWidth="1.8"
          />
          <rect x="242" y="138" width="12" height="84" rx="2" fill="#E8EAF2" stroke="#5D688B" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  // Default variant="flasks": Terinspirasi ilustrasi 3 labu bergelembung & uap (Image 2) dengan palet warna
  return (
    <div
      className={`chem-lab-decor-wrap${compact ? ' chem-lab-decor-wrap--compact' : ''}`}
      aria-hidden="true"
    >
      <svg
        className="chem-lab-svg"
        viewBox="0 0 340 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="palIndigoGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7581A6" />
            <stop offset="100%" stopColor="#5D688B" />
          </linearGradient>
          <linearGradient id="palCoralGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FBB9B9" />
            <stop offset="100%" stopColor="#F7A6A6" />
          </linearGradient>
          <linearGradient id="palPeachGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFE8CE" />
            <stop offset="100%" stopColor="#FFDCB7" />
          </linearGradient>
        </defs>

        {/* Halo Lembut Di Belakang Labu */}
        <circle cx="170" cy="176" r="122" fill="#FFF2EF" stroke="#F7A6A6" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.9" />
        <circle cx="170" cy="176" r="96" fill="#FFDCB7" opacity="0.22" />

        {/* 1. LABU TENGAH TINGGI — Cairan Coral Blush (#F7A6A6) + Gelembung Naik */}
        <g className="lab-anim-flask-round">
          {/* Mulut & Leher Labu */}
          <rect x="152" y="72" width="36" height="82" rx="6" fill="#FFFFFF" fillOpacity="0.9" stroke="#5D688B" strokeWidth="4.2" />
          <rect x="144" y="66" width="52" height="12" rx="6" fill="#FFF2EF" stroke="#5D688B" strokeWidth="4" />
          {/* Badan Bulat */}
          <circle cx="170" cy="192" r="56" fill="#FFFFFF" fillOpacity="0.92" stroke="#5D688B" strokeWidth="4.5" />
          {/* Cairan Coral */}
          <path
            d="M120 184 Q146 174 170 184 Q194 194 220 184 A51 51 0 0 1 120 184 Z"
            fill="url(#palCoralGrad)"
          />
          <circle cx="156" cy="212" r="9" fill="#E68A8A" opacity="0.65" />
          <circle cx="186" cy="204" r="6" fill="#E68A8A" opacity="0.65" />
          <path d="M132 198 A40 40 0 0 0 156 232" stroke="#FFF2EF" strokeWidth="4.5" strokeLinecap="round" />

          {/* Gelembung keluar ke atas dari labu tengah */}
          <circle className="lab-bubble lab-bubble-1" cx="170" cy="50" r="6.5" fill="#F7A6A6" />
          <circle className="lab-bubble lab-bubble-2" cx="162" cy="26" r="5.5" fill="#F7A6A6" />
          <circle className="lab-bubble lab-bubble-3" cx="186" cy="36" r="3.5" fill="#5D688B" opacity="0.7" />
          <circle className="lab-bubble lab-bubble-2" cx="170" cy="108" r="4.5" fill="#F7A6A6" />
          <circle className="lab-bubble lab-bubble-1" cx="175" cy="136" r="5" fill="#F7A6A6" />
        </g>

        {/* 2. LABU KIRI DEPAN — Cairan Indigo Slate (#5D688B) + Gelembung */}
        <g className="lab-anim-tube-top">
          <rect x="82" y="138" width="28" height="48" rx="5" fill="#FFFFFF" fillOpacity="0.92" stroke="#5D688B" strokeWidth="4" />
          <rect x="75" y="132" width="42" height="11" rx="5.5" fill="#FFF2EF" stroke="#5D688B" strokeWidth="3.8" />
          <circle cx="96" cy="222" r="42" fill="#FFFFFF" fillOpacity="0.94" stroke="#5D688B" strokeWidth="4.4" />
          <path
            d="M58 214 Q77 205 96 214 Q115 223 134 214 A38 38 0 0 1 58 214 Z"
            fill="url(#palIndigoGrad)"
          />
          <circle cx="84" cy="238" r="6.5" fill="#495373" opacity="0.55" />
          <circle cx="110" cy="232" r="5" fill="#495373" opacity="0.55" />
          <path d="M68 228 A30 30 0 0 0 88 250" stroke="#FFF2EF" strokeWidth="4" strokeLinecap="round" />

          {/* Gelembung labu kiri */}
          <circle className="lab-bubble lab-bubble-2" cx="84" cy="112" r="6" fill="#5D688B" opacity="0.8" />
          <circle className="lab-bubble lab-bubble-3" cx="102" cy="96" r="6.5" fill="#F7A6A6" />
          <circle className="lab-bubble lab-bubble-1" cx="96" cy="162" r="4" fill="#5D688B" opacity="0.75" />
        </g>

        {/* 3. LABU ERLENMEYER KANAN — Cairan Warm Peach (#FFDCB7) + Uap Hangat */}
        <g className="lab-anim-erlenmeyer">
          <path
            d="M222 154 L250 154 L250 184 L286 254 C290 264, 282 276, 270 276 L202 276 C190 276, 182 264, 186 254 L222 184 Z"
            fill="#FFFFFF"
            fillOpacity="0.94"
            stroke="#5D688B"
            strokeWidth="4.4"
            strokeLinejoin="round"
          />
          <rect x="214" y="148" width="44" height="11" rx="5.5" fill="#FFF2EF" stroke="#5D688B" strokeWidth="3.8" />
          <path
            d="M204 224 Q236 215 268 224 L282 254 C285 261, 279 270, 269 270 L203 270 C193 270, 187 261, 190 254 Z"
            fill="url(#palPeachGrad)"
          />
          <circle cx="222" cy="248" r="7" fill="#F2BE8A" opacity="0.75" />
          <circle cx="250" cy="242" r="5" fill="#F2BE8A" opacity="0.75" />
          <path d="M198 250 L207 262" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />

          {/* Uap Bergelombang Hangat di atas Erlenmeyer */}
          <path
            className="lab-anim-steam"
            d="M226 138 C220 130, 232 122, 226 114 C220 106, 232 98, 226 90"
            stroke="#F2B880"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            className="lab-anim-steam lab-anim-steam-2"
            d="M244 138 C238 130, 250 122, 244 114 C238 106, 250 98, 244 90"
            stroke="#F7A6A6"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Bintang Kilau Halus */}
        <path className="lab-bubble lab-bubble-3" d="M294 92 L297 99 L304 102 L297 105 L294 112 L291 105 L284 102 L291 99 Z" fill="#F7A6A6" opacity="0.75" />
        <path className="lab-bubble lab-bubble-1" d="M46 138 L48 143 L53 145 L48 147 L46 152 L44 147 L39 145 L44 143 Z" fill="#5D688B" opacity="0.55" />
      </svg>
    </div>
  );
}
