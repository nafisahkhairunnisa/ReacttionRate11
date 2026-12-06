/**
 * ReactionRateConceptMap Component - ChemVerse
 * Diagram Peta Konsep (Concept Map) hierarkis Laju Reaksi (r)
 * menggunakan konektor SVG ortogonal, panah arah, dan node interaktif yang bersih.
 * Warna disesuaikan dengan Color Palette: #5D688B, #F7A6A6, #FFDCB7, #FFF2EF.
 */
export function ReactionRateConceptMap({ onNavigate }) {
  const go = (pageId) => {
    if (onNavigate) onNavigate(pageId);
  };

  return (
    <div className="cmap-diagram-scroll" role="region" aria-label="Diagram Peta Konsep Laju Reaksi">
      <p className="cmap-mobile-hint">← Geser ke kiri/kanan untuk melihat keseluruhan peta konsep →</p>
      <div className="cmap-diagram-stage">
        {/* LAYER 1: GARIS PENGHUBUNG ORTOGONAL, DIAGONAL, PANAH, & LABEL HUBUNGAN (SVG) */}
        <svg
          className="cmap-svg-lines"
          viewBox="0 0 1120 690"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <marker id="cmapArrowDark" markerWidth="9" markerHeight="9" refX="7.5" refY="4.5" orient="auto">
              <path d="M1 1.5 L8 4.5 L1 7.5 Z" fill="#5D688B" />
            </marker>
            <marker id="cmapArrowStartDark" markerWidth="9" markerHeight="9" refX="1.5" refY="4.5" orient="auto">
              <path d="M8 1.5 L1 4.5 L8 7.5 Z" fill="#5D688B" />
            </marker>
          </defs>

          {/* 1. ROOT (Laju Reaksi) -> 2 CABANG UTAMA (Kiri & Tengah) */}
          <path d="M350 64 L350 88" stroke="#2B3245" strokeWidth="4" strokeLinecap="round" />
          <path d="M185 88 L520 88" stroke="#2B3245" strokeWidth="4" strokeLinecap="round" />
          <path d="M185 88 L185 112" stroke="#2B3245" strokeWidth="4" />
          <path d="M520 88 L520 110" stroke="#2B3245" strokeWidth="4" />

          {/* 2. ALUR CABANG KIRI: Pengertian Laju Reaksi */}
          {/* Garis turun ke 2 kotak sejajar: Perubahan Konsentrasi & Perubahan Waktu */}
          <line x1="185" y1="156" x2="185" y2="198" stroke="#5D688B" strokeWidth="2" />
          <line x1="87" y1="198" x2="283" y2="198" stroke="#5D688B" strokeWidth="2" />
          <line x1="87" y1="198" x2="87" y2="218" stroke="#5D688B" strokeWidth="2" />
          <line x1="283" y1="198" x2="283" y2="218" stroke="#5D688B" strokeWidth="2" />
          <text x="196" y="182" className="cmap-svg-label">berhubungan dengan</text>

          {/* Garis dua arah (↔) antara Perubahan Konsentrasi dan Perubahan Waktu */}
          <line
            x1="165"
            y1="245"
            x2="205"
            y2="245"
            stroke="#5D688B"
            strokeWidth="2"
            markerStart="url(#cmapArrowStartDark)"
            markerEnd="url(#cmapArrowDark)"
          />

          {/* Dari tengah garis ↔ turun ke Persamaan Laju Reaksi */}
          <line
            x1="185"
            y1="245"
            x2="185"
            y2="324"
            stroke="#5D688B"
            strokeWidth="2"
            markerEnd="url(#cmapArrowDark)"
          />
          <text x="195" y="302" className="cmap-svg-label">dinyatakan dalam</text>

          {/* Persamaan Laju -> Hukum Laju Reaksi */}
          <line
            x1="185"
            y1="368"
            x2="185"
            y2="390"
            stroke="#5D688B"
            strokeWidth="2"
            markerEnd="url(#cmapArrowDark)"
          />

          {/* Hukum Laju Reaksi -> Diagonal bercabang 2: Orde Reaksi & Tetapan Laju (k) */}
          <line x1="185" y1="438" x2="88" y2="486" stroke="#5D688B" strokeWidth="2" />
          <line x1="185" y1="438" x2="285" y2="486" stroke="#5D688B" strokeWidth="2" />

          {/* Sub-cabang vertikal di bawah Orde Reaksi */}
          <line x1="42" y1="532" x2="42" y2="652" stroke="#5D688B" strokeWidth="2" />
          <line x1="42" y1="564" x2="64" y2="564" stroke="#5D688B" strokeWidth="2" />
          <line x1="42" y1="608" x2="64" y2="608" stroke="#5D688B" strokeWidth="2" />
          <line x1="42" y1="652" x2="64" y2="652" stroke="#5D688B" strokeWidth="2" />

          {/* 3. ALUR CABANG TENGAH: Faktor yang Memengaruhi Laju Reaksi */}
          {/* Garis tulang vertikal di sisi kiri menghubungkan 4 faktor */}
          <line x1="428" y1="162" x2="428" y2="444" stroke="#5D688B" strokeWidth="2" />
          <line x1="428" y1="212" x2="458" y2="212" stroke="#5D688B" strokeWidth="2" />
          <line x1="428" y1="288" x2="458" y2="288" stroke="#5D688B" strokeWidth="2" />
          <line x1="428" y1="364" x2="458" y2="364" stroke="#5D688B" strokeWidth="2" />
          <line x1="428" y1="444" x2="458" y2="444" stroke="#5D688B" strokeWidth="2" />

          {/* Di bawah Katalis bercabang 2: Katalis Homogen & Katalis Heterogen */}
          <line x1="538" y1="466" x2="538" y2="496" stroke="#5D688B" strokeWidth="2" />
          <line x1="464" y1="496" x2="620" y2="496" stroke="#5D688B" strokeWidth="2" />
          <line x1="464" y1="496" x2="464" y2="520" stroke="#5D688B" strokeWidth="2" />
          <line x1="620" y1="496" x2="620" y2="520" stroke="#5D688B" strokeWidth="2" />

          {/* 4. ALUR CABANG KANAN: Panah Horizontal ke Teori Tumbukan */}
          <line
            x1="640"
            y1="136"
            x2="766"
            y2="136"
            stroke="#5D688B"
            strokeWidth="2.4"
            markerEnd="url(#cmapArrowDark)"
          />
          <text x="703" y="108" textAnchor="middle" className="cmap-svg-label cmap-svg-label--bold">Dapat</text>
          <text x="703" y="123" textAnchor="middle" className="cmap-svg-label cmap-svg-label--bold">dijelaskan oleh</text>

          {/* Dari Teori Tumbukan bercabang ke bawah menjadi 3 bagian */}
          <line x1="895" y1="162" x2="895" y2="204" stroke="#5D688B" strokeWidth="2" />
          <line x1="772" y1="204" x2="1018" y2="204" stroke="#5D688B" strokeWidth="2" />

          {/* Cabang Kiri: Tumbukan Efektif -> maka -> Reaksi Berlangsung */}
          <line x1="772" y1="204" x2="772" y2="232" stroke="#5D688B" strokeWidth="2" />
          <line
            x1="772"
            y1="278"
            x2="772"
            y2="334"
            stroke="#5D688B"
            strokeWidth="2"
            markerEnd="url(#cmapArrowDark)"
          />
          <text x="782" y="311" className="cmap-svg-label">maka</text>

          {/* Cabang Tengah memanjang ke bawah: Energi Aktivasi (Ea) */}
          <line x1="895" y1="204" x2="895" y2="434" stroke="#5D688B" strokeWidth="2" />

          {/* Cabang Kanan: Tumbukan Tidak Efektif -> maka -> Reaksi Tidak Berlangsung */}
          <line x1="1018" y1="204" x2="1018" y2="232" stroke="#5D688B" strokeWidth="2" />
          <line
            x1="1018"
            y1="282"
            x2="1018"
            y2="334"
            stroke="#5D688B"
            strokeWidth="2"
            markerEnd="url(#cmapArrowDark)"
          />
          <text x="1028" y="311" className="cmap-svg-label">maka</text>
        </svg>

        {/* LAYER 2: KOTAK NODE INTERAKTIF YANG DIPOSISIKAN PERSIS SESUAI KOORDINAT SVG */}
        {/* ROOT */}
        <button
          type="button"
          className="cmap-box cmap-box--root"
          style={{ left: '240px', top: '18px', width: '220px', height: '46px' }}
          onClick={() => go('modul-1')}
        >
          Laju Reaksi (r)
        </button>

        {/* CABANG KIRI: PENGERTIAN LAJU REAKSI */}
        <button
          type="button"
          className="cmap-box cmap-box--primary"
          style={{ left: '75px', top: '112px', width: '220px', height: '44px' }}
          onClick={() => go('modul-1')}
        >
          Pengertian Laju Reaksi
        </button>

        <button
          type="button"
          className="cmap-box cmap-box--peach"
          style={{ left: '12px', top: '218px', width: '150px', height: '54px' }}
          onClick={() => go('modul-1')}
        >
          Perubahan Konsentrasi (Δ[Zat])
        </button>

        <button
          type="button"
          className="cmap-box cmap-box--peach"
          style={{ left: '208px', top: '218px', width: '150px', height: '54px' }}
          onClick={() => go('modul-1')}
        >
          Perubahan Waktu (Δt)
        </button>

        <button
          type="button"
          className="cmap-box cmap-box--coral"
          style={{ left: '65px', top: '326px', width: '240px', height: '42px' }}
          onClick={() => go('modul-1')}
        >
          Persamaan Laju Reaksi
        </button>

        <button
          type="button"
          className="cmap-box cmap-box--coral"
          style={{ left: '40px', top: '392px', width: '290px', height: '46px' }}
          onClick={() => go('modul-3')}
        >
          Hukum Laju Reaksi (r = k[A]ᵐ[B]ⁿ)
        </button>

        <button
          type="button"
          className="cmap-box cmap-box--primary"
          style={{ left: '22px', top: '488px', width: '132px', height: '44px' }}
          onClick={() => go('modul-3')}
        >
          Orde Reaksi
        </button>

        <button
          type="button"
          className="cmap-box cmap-box--ivory"
          style={{ left: '64px', top: '547px', width: '126px', height: '34px' }}
          onClick={() => go('modul-3')}
        >
          Orde Nol (0)
        </button>
        <button
          type="button"
          className="cmap-box cmap-box--ivory"
          style={{ left: '64px', top: '591px', width: '126px', height: '34px' }}
          onClick={() => go('modul-3')}
        >
          Orde Satu (1)
        </button>
        <button
          type="button"
          className="cmap-box cmap-box--ivory"
          style={{ left: '64px', top: '635px', width: '126px', height: '34px' }}
          onClick={() => go('modul-3')}
        >
          Orde Dua (2)
        </button>

        <button
          type="button"
          className="cmap-box cmap-box--peach"
          style={{ left: '216px', top: '488px', width: '138px', height: '44px' }}
          onClick={() => go('modul-3')}
        >
          Tetapan Laju (k)
        </button>

        {/* CABANG TENGAH: FAKTOR YANG MEMENGARUHI LAJU REAKSI */}
        <button
          type="button"
          className="cmap-box cmap-box--primary"
          style={{ left: '400px', top: '110px', width: '240px', height: '52px' }}
          onClick={() => go('modul-2')}
        >
          Faktor yang Memengaruhi Laju Reaksi
        </button>

        <button
          type="button"
          className="cmap-box cmap-box--peach"
          style={{ left: '458px', top: '190px', width: '160px', height: '44px' }}
          onClick={() => go('modul-2')}
        >
          Suhu
        </button>
        <button
          type="button"
          className="cmap-box cmap-box--peach"
          style={{ left: '458px', top: '266px', width: '160px', height: '44px' }}
          onClick={() => go('modul-2')}
        >
          Konsentrasi
        </button>
        <button
          type="button"
          className="cmap-box cmap-box--peach"
          style={{ left: '458px', top: '342px', width: '160px', height: '44px' }}
          onClick={() => go('modul-2')}
        >
          Luas Permukaan
        </button>
        <button
          type="button"
          className="cmap-box cmap-box--coral"
          style={{ left: '458px', top: '422px', width: '160px', height: '44px' }}
          onClick={() => go('modul-4')}
        >
          Katalis
        </button>

        <button
          type="button"
          className="cmap-box cmap-box--ivory"
          style={{ left: '396px', top: '520px', width: '136px', height: '48px' }}
          onClick={() => go('modul-4')}
        >
          Katalis Homogen
        </button>
        <button
          type="button"
          className="cmap-box cmap-box--ivory"
          style={{ left: '552px', top: '520px', width: '136px', height: '48px' }}
          onClick={() => go('modul-4')}
        >
          Katalis Heterogen
        </button>

        {/* CABANG KANAN: TEORI TUMBUKAN */}
        <button
          type="button"
          className="cmap-box cmap-box--primary"
          style={{ left: '768px', top: '110px', width: '254px', height: '52px' }}
          onClick={() => go('modul-2')}
        >
          Teori Tumbukan
        </button>

        <button
          type="button"
          className="cmap-box cmap-box--effective"
          style={{ left: '694px', top: '232px', width: '156px', height: '46px' }}
          onClick={() => go('modul-2')}
        >
          Tumbukan Efektif
        </button>
        <button
          type="button"
          className="cmap-box cmap-box--effective-soft"
          style={{ left: '694px', top: '336px', width: '156px', height: '48px' }}
          onClick={() => go('modul-2')}
        >
          Reaksi Berlangsung
        </button>

        <button
          type="button"
          className="cmap-box cmap-box--coral"
          style={{ left: '795px', top: '434px', width: '200px', height: '48px' }}
          onClick={() => go('modul-4')}
        >
          Energi Aktivasi (Eₐ)
        </button>

        <button
          type="button"
          className="cmap-box cmap-box--ineffective"
          style={{ left: '940px', top: '232px', width: '156px', height: '50px' }}
          onClick={() => go('modul-2')}
        >
          Tumbukan Tidak Efektif
        </button>
        <button
          type="button"
          className="cmap-box cmap-box--ineffective-soft"
          style={{ left: '940px', top: '336px', width: '156px', height: '48px' }}
          onClick={() => go('modul-2')}
        >
          Reaksi Tidak Berlangsung
        </button>
      </div>
    </div>
  );
}
