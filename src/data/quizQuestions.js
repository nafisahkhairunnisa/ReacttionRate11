/**
 * Bank Soal Kuis Evaluasi Komprehensif ChemVerse - Laju Reaksi Kelas 11 SMA
 * 20 Soal Pilihan Ganda dengan Tingkat Kesulitan C3 (Aplikasi), C4 (Analisis), dan C5 (Evaluasi)
 * Mencakup seluruh materi Modul 1 s.d. Modul 5 beserta pembahasan mendalam.
 * Menggunakan notasi laju reaksi baku "r" (tanpa "v").
 */

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    level: 'C3',
    category: 'Modul 1 • C3 Aplikasi: Stoikiometri Laju',
    module: 'modul-1',
    question: 'Dalam reaktor tertutup bervolume 2,5 liter, reaksi sintesis amonia berlangsung menurut persamaan: N₂(g) + 3H₂(g) → 2NH₃(g). Jika sebanyak 0,50 mol gas N₂ bereaksi habis dalam selang waktu 20 detik, berapakah laju pembentukan gas amonia (NH₃)?',
    options: [
      { id: 'A', text: '0,010 M · s⁻¹' },
      { id: 'B', text: '0,015 M · s⁻¹' },
      { id: 'C', text: '0,020 M · s⁻¹' },
      { id: 'D', text: '0,030 M · s⁻¹' },
      { id: 'E', text: '0,040 M · s⁻¹' }
    ],
    correctAnswer: 'C',
    hint: 'Hitung terlebih dahulu r(N₂) = Δ[N₂]/Δt dengan [N₂] = mol/volume, lalu kalikan rasio koefisien NH₃ : N₂ = 2 : 1.',
    explanation: 'Perubahan konsentrasi N₂: Δ[N₂] = 0,50 mol / 2,5 L = 0,20 M. Laju pengurangan N₂: r(N₂) = 0,20 M / 20 s = 0,010 M · s⁻¹. Berdasarkan perbandingan koefisien 1 : 2, laju pembentukan NH₃ = (2/1) × 0,010 = 0,020 M · s⁻¹.'
  },
  {
    id: 2,
    level: 'C4',
    category: 'Modul 1 • C4 Analisis: Data Perubahan Konsentrasi',
    module: 'modul-1',
    question: 'Pada percobaan kinetika suatu reaksi kimia, konsentrasi zat P, Q, dan R diamati pada t = 0 s dan t = 25 s dengan hasil berikut:\n• [P] berubah dari 0,80 M menjadi 0,50 M\n• [Q] berubah dari 0,50 M menjadi 0,30 M\n• [R] berubah dari 0,00 M menjadi 0,40 M\nBerdasarkan analisis laju perubahan antarzat, persamaan reaksi setara yang paling tepat adalah...',
    options: [
      { id: 'A', text: 'P + Q → R' },
      { id: 'B', text: '2P + 3Q → 4R' },
      { id: 'C', text: '3P + 2Q → 4R' },
      { id: 'D', text: '4R → 3P + 2Q' },
      { id: 'E', text: '3P + 4Q → 2R' }
    ],
    correctAnswer: 'C',
    hint: 'Zat yang konsentrasinya berkurang adalah reaktan (−), zat yang bertambah adalah produk (+). Bandingkan selisih konsentrasi ketiga zat dalam bilangan bulat paling sederhana.',
    explanation: 'P dan Q mengalami penurunan konsentrasi sehingga bertindak sebagai reaktan: Δ[P] = −0,30 M dan Δ[Q] = −0,20 M. R bertambah sebesar +0,40 M sehingga merupakan produk. Rasio perubahan Δ[P] : Δ[Q] : Δ[R] = 0,30 : 0,20 : 0,40 = 3 : 2 : 4. Maka reaksi setaranya adalah 3P + 2Q → 4R.'
  },
  {
    id: 3,
    level: 'C4',
    category: 'Modul 1 • C4 Analisis: Laju Rata-rata vs Sesaat',
    module: 'modul-1',
    question: 'Seorang siswa memplot kurva konsentrasi produk [Z] terhadap waktu t pada reaksi orde positif. Dari grafik diperoleh laju rata-rata pada selang t = 0–10 s sebesar 0,045 M · s⁻¹, sedangkan pada selang t = 30–40 s sebesar 0,012 M · s⁻¹. Analisis fisis yang paling tepat mengenai fenomena tersebut adalah...',
    options: [
      { id: 'A', text: 'Garis singgung kurva pada t = 35 s lebih curam daripada garis singgung pada t = 5 s' },
      { id: 'B', text: 'Reaksi berubah dari eksoterm menjadi endoterm setelah detik ke-10' },
      { id: 'C', text: 'Penurunan konsentrasi reaktan mengurangi frekuensi tumbukan efektif sehingga gradien kurva melandai' },
      { id: 'D', text: 'Produk Z menguap kembali menjadi reaktan pada detik ke-30' },
      { id: 'E', text: 'Laju sesaat pada t = 35 s pasti lebih besar dari laju rata-rata pada t = 0–10 s' }
    ],
    correctAnswer: 'C',
    hint: 'Hubungkan ketersediaan partikel reaktan dengan frekuensi tumbukan dan kemiringan (gradien) kurva [Produk] vs t.',
    explanation: 'Seiring berjalannya waktu, konsentrasi pereaksi terus berkurang akibat bereaksi membentuk produk. Akibatnya, frekuensi tumbukan efektif menurun dan kemiringan kurva (laju reaksi sesaat maupun rata-rata) semakin melandai hingga akhirnya mendatar saat reaksi selesai.'
  },
  {
    id: 4,
    level: 'C3',
    category: 'Modul 2 • C3 Aplikasi: Pengaruh Suhu terhadap Waktu Reaksi',
    module: 'modul-2',
    question: 'Suatu reaksi antara logam seng dan larutan asam sulfat berlangsung tuntas dalam waktu 64 detik pada suhu 25 °C. Jika setiap kenaikan suhu sebesar 10 °C menyebabkan laju reaksi (r) meningkat menjadi 2 kali lebih cepat, berapa lama waktu yang dibutuhkan reaksi agar tuntas pada suhu 55 °C?',
    options: [
      { id: 'A', text: '4 detik' },
      { id: 'B', text: '8 detik' },
      { id: 'C', text: '16 detik' },
      { id: 'D', text: '21 detik' },
      { id: 'E', text: '32 detik' }
    ],
    correctAnswer: 'B',
    hint: 'Ingat waktu reaksi berbanding terbalik dengan laju reaksi: t₂ = t₁ / n^((T₂−T₁)/10).',
    explanation: 'Kenaikan suhu ΔT = 55 − 25 = 30 °C, sehingga terjadi 30/10 = 3 kali pelipatan laju: faktor percepatan = 2³ = 8 kali lebih cepat. Karena waktu berbanding terbalik dengan laju, waktu reaksi menjadi t₂ = 64 detik / 8 = 8 detik.'
  },
  {
    id: 5,
    level: 'C4',
    category: 'Modul 2 • C4 Analisis: Desain Uji Kekeruhan Na₂S₂O₃',
    module: 'modul-2',
    question: 'Dalam eksperimen reaksi Na₂S₂O₃ dengan HCl (uji tanda silang X), dua kelompok mencampur 20 mL Na₂S₂O₃ 0,2 M dengan 10 mL HCl 1 M. Kelompok A langsung mereaksikannya (volume total 30 mL), sedangkan Kelompok B menambahkan 20 mL akuades terlebih dahulu sebelum menuangkan HCl (volume total 50 mL). Analisis dampak penambahan air oleh Kelompok B terhadap hasil pengamatan adalah...',
    options: [
      { id: 'A', text: 'Tanda silang pada Kelompok B hilang lebih cepat karena air bertindak sebagai katalis' },
      { id: 'B', text: 'Kedua kelompok memperoleh waktu reaksi persis sama karena jumlah mol Na₂S₂O₃ tidak berubah' },
      { id: 'C', text: 'Tanda silang pada Kelompok B lebih lama hilang karena pengenceran menurunkan konsentrasi molar efektif dalam campuran' },
      { id: 'D', text: 'Air menaikkan energi aktivasi reaksi sehingga endapan belerang gagal terbentuk' },
      { id: 'E', text: 'Penambahan akuades memperbesar luas permukaan partikel padatan tiosulfat' }
    ],
    correctAnswer: 'C',
    hint: 'Laju reaksi bergantung pada konsentrasi molar (mol/volume total), bukan hanya jumlah mol absolutnya.',
    explanation: 'Penambahan 20 mL akuades memperbesar volume total larutan dari 30 mL menjadi 50 mL. Akibatnya konsentrasi efektif reaktan menurun (jarak antarpartikel makin renggang), frekuensi tumbukan efektif berkurang, dan waktu hilangnya tanda silang menjadi lebih lama.'
  },
  {
    id: 6,
    level: 'C5',
    category: 'Modul 2 • C5 Evaluasi: Kompensasi Faktor Laju Reaksi',
    module: 'modul-2',
    question: 'Dua reaksiidentik CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g) dilakukan dalam dua gelas:\n• Gelas 1: 2 g kepingan pualam besar + 50 mL HCl 1 M pada suhu 45 °C\n• Gelas 2: 2 g serbuk pualam halus + 50 mL HCl 1 M pada suhu 25 °C\nTernyata keduanya habis tepat dalam waktu 24 detik. Evaluasi ilmiah yang paling tepat terhadap fenomena ini adalah...',
    options: [
      { id: 'A', text: 'Suhu dan luas permukaan sama sekali tidak memengaruhi laju reaksi CaCO₃' },
      { id: 'B', text: 'Kenaikan frekuensi tumbukan dari serbuk di Gelas 2 mengimbangi penurunan fraksi partikel berenergi ≥ Eₐ akibat suhu lebih rendah dibanding Gelas 1' },
      { id: 'C', text: 'Gelas 2 menghasilkan gas CO₂ lebih sedikit sehingga lebih cepat habis' },
      { id: 'D', text: 'Kepingan pualam memiliki katalis alami yang hanya aktif di atas 40 °C' },
      { id: 'E', text: 'Energi aktivasi di Gelas 1 otomatis bernilai nol pada suhu 45 °C' }
    ],
    correctAnswer: 'B',
    hint: 'Bandingkan faktor mana yang unggul di Gelas 1 (suhu tinggi → energi kinetik ≥ Eₐ besar) dan mana yang unggul di Gelas 2 (serbuk → luas bidang sentuh sangat besar).',
    explanation: 'Pada Gelas 1, suhu 45 °C memperbesar fraksi tumbukan berenergi melampaui Eₐ, tetapi luas permukaannya kecil. Pada Gelas 2, suhu lebih rendah (25 °C), namun bentuk serbuk memperbesar luas bidang sentuh secara drastis sehingga total tumbukan efektif per detik dapat setara dengan Gelas 1.'
  },
  {
    id: 7,
    level: 'C4',
    category: 'Modul 3 • C4 Analisis: Data Percobaan Non-Sederhana',
    module: 'modul-3',
    question: 'Dari percobaan reaksi A + 2B → C diperoleh data laju awal:\n• Perc. 1: [A] = 0,10 M; [B] = 0,10 M; r = 0,015 M · s⁻¹\n• Perc. 2: [A] = 0,20 M; [B] = 0,10 M; r = 0,060 M · s⁻¹\n• Perc. 3: [A] = 0,20 M; [B] = 0,20 M; r = 0,120 M · s⁻¹\nBerdasarkan analisis data di atas, berapakah nilai laju reaksi pada Percobaan 4 jika [A] = 0,30 M dan [B] = 0,20 M?',
    options: [
      { id: 'A', text: '0,180 M · s⁻¹' },
      { id: 'B', text: '0,225 M · s⁻¹' },
      { id: 'C', text: '0,270 M · s⁻¹' },
      { id: 'D', text: '0,360 M · s⁻¹' },
      { id: 'E', text: '0,540 M · s⁻¹' }
    ],
    correctAnswer: 'C',
    hint: 'Cari orde A (Perc. 1 & 2), cari orde B (Perc. 2 & 3), hitung tetapan k dari Perc. 1, lalu hitung r untuk [A] = 0,30 M dan [B] = 0,20 M.',
    explanation: 'Perc. 1→2 ([B] tetap): [A] × 2 menyebabkan r × 4 (0,060/0,015 = 4), maka orde A = 2. Perc. 2→3 ([A] tetap): [B] × 2 menyebabkan r × 2 (0,120/0,060 = 2), maka orde B = 1. Dari Perc. 1: k = 0,015 / (0,10² × 0,10) = 15 M⁻²·s⁻¹. Untuk Perc. 4: r = 15 × (0,30)² × 0,20 = 15 × 0,09 × 0,20 = 0,270 M · s⁻¹.'
  },
  {
    id: 8,
    level: 'C3',
    category: 'Modul 3 • C3 Aplikasi: Perubahan Volume Reaktor Gas',
    module: 'modul-3',
    question: 'Reaksi gas 2NO(g) + O₂(g) → 2NO₂(g) mengikuti persamaan laju r = k[NO]²[O₂]. Jika pada suhu tetap volume piston wadah diperkecil menjadi 1/2 kali volume semula, maka laju reaksi (r) setelah pemampatan menjadi...',
    options: [
      { id: 'A', text: '1/8 kali semula' },
      { id: 'B', text: '2 kali semula' },
      { id: 'C', text: '4 kali semula' },
      { id: 'D', text: '8 kali semula' },
      { id: 'E', text: '16 kali semula' }
    ],
    correctAnswer: 'D',
    hint: 'Konsentrasi molar M = n / V. Jika volume V diperkecil jadi 1/2, maka [NO] dan [O₂] masing-masing naik menjadi 2 kali semula.',
    explanation: 'Ketika volume menjadi 1/2 V pada jumlah mol tetap, konsentrasi setiap gas menjadi 2 kali lipat ([NO] → 2[NO] dan [O₂] → 2[O₂]). Substitusi ke persamaan laju: r\' = k(2[NO])²(2[O₂]) = 4 × 2 × k[NO]²[O₂] = 8 kali laju semula.'
  },
  {
    id: 9,
    level: 'C4',
    category: 'Modul 3 • C4 Analisis: Orde Reaksi dari Waktu Reaksi',
    module: 'modul-3',
    question: 'Pada penelitian reaksi X + Y → Z dicatat waktu hingga reaksi selesai (t):\n• Perc. 1: [X] = 0,1 M; [Y] = 0,1 M; waktu t = 48 s\n• Perc. 2: [X] = 0,3 M; [Y] = 0,1 M; waktu t = 48 s\n• Perc. 3: [X] = 0,1 M; [Y] = 0,2 M; waktu t = 12 s\nManakah hukum laju reaksi (r) yang paling akurat berdasarkan data waktu tersebut?',
    options: [
      { id: 'A', text: 'r = k [X] [Y]' },
      { id: 'B', text: 'r = k [X]³ [Y]²' },
      { id: 'C', text: 'r = k [Y]²' },
      { id: 'D', text: 'r = k [X]⁰ [Y]⁴' },
      { id: 'E', text: 'r = k [Y]¹/²' }
    ],
    correctAnswer: 'C',
    hint: 'Hati-hati! Data pada tabel adalah WAKTU reaksi (t), dan laju reaksi berbanding terbalik dengan waktu (r = 1/t).',
    explanation: 'Perc. 1→2: [X] naik 3× namun waktu t tetap 48 s (laju tidak berubah), sehingga orde terhadap X = 0. Perc. 1→3: [Y] naik 2× dan waktu turun menjadi 1/4 kali (48 s → 12 s), artinya laju r naik 4× lipat! Maka 2ⁿ = 4 → orde terhadap Y = 2. Jadi hukum lajunya adalah r = k[Y]².'
  },
  {
    id: 10,
    level: 'C4',
    category: 'Modul 3 • C4 Analisis: Identifikasi Orde Melalui Waktu Paruh',
    module: 'modul-3',
    question: 'Dalam suatu percobaan dekomposisi zat A → Produk, konsentrasi awal [A]₀ = 0,80 M berkurang menjadi 0,40 M dalam 15 menit, lalu dari 0,40 M menjadi 0,20 M dalam 15 menit berikutnya, dan dari 0,20 M menjadi 0,10 M juga tepat 15 menit. Pola waktu paruh (t₁/₂) ini membuktikan bahwa reaksi tersebut adalah...',
    options: [
      { id: 'A', text: 'Orde 0, karena laju reaksi konstan sepanjang waktu' },
      { id: 'B', text: 'Orde 1, karena waktu paruh (t₁/₂) konstan dan tidak bergantung pada konsentrasi awal' },
      { id: 'C', text: 'Orde 2, karena waktu paruh memendek setengahnya setiap tahap' },
      { id: 'D', text: 'Orde −1, karena konsentrasi terus berkurang' },
      { id: 'E', text: 'Orde 3, karena laju berubah secara kubik' }
    ],
    correctAnswer: 'B',
    hint: 'Hanya satu jenis orde reaksi yang memiliki nilai waktu paruh t₁/₂ = ln(2)/k yang konstan berapapun konsentrasi awalnya.',
    explanation: 'Ciri khas matematis reaksi Orde 1 adalah waktu paruhnya t₁/₂ = 0,693 / k yang nilainya selalu tetap dan tidak dipengaruhi konsentrasi awal. Sedangkan pada orde 0, t₁/₂ berbanding lurus dengan [A]₀; dan pada orde 2, t₁/₂ berbanding terbalik dengan [A]₀.'
  },
  {
    id: 11,
    level: 'C3',
    category: 'Modul 3 • C3 Aplikasi: Penentuan Nilai & Satuan k',
    module: 'modul-3',
    question: 'Diketahui hukum laju suatu reaksi pada suhu 27 °C adalah r = k[A][B]. Apabila pada saat [A] = 0,20 M dan [B] = 0,50 M laju reaksi terukur sebesar 0,040 M · s⁻¹, maka besar dan satuan tetapan laju (k) adalah...',
    options: [
      { id: 'A', text: 'k = 0,04 M · s⁻¹' },
      { id: 'B', text: 'k = 0,20 s⁻¹' },
      { id: 'C', text: 'k = 0,40 M⁻¹ · s⁻¹' },
      { id: 'D', text: 'k = 0,80 M⁻¹ · s⁻¹' },
      { id: 'E', text: 'k = 2,50 M⁻² · s⁻¹' }
    ],
    correctAnswer: 'C',
    hint: 'k = r / ([A][B]), perhatikan pula orde totalnya adalah 1 + 1 = 2.',
    explanation: 'k = 0,040 / (0,20 × 0,50) = 0,040 / 0,10 = 0,40. Karena orde total = 2, satuan k = (M · s⁻¹) / M² = M⁻¹ · s⁻¹. Jawaban tepat: 0,40 M⁻¹ · s⁻¹.'
  },
  {
    id: 12,
    level: 'C5',
    category: 'Modul 3 • C5 Evaluasi: Ketergantungan Tetapan Laju k',
    module: 'modul-3',
    question: 'Seorang peneliti mengukur tetapan laju (k) reaksi hidrolisis ester pada suhu 25 °C dan memperoleh k = 0,025 M⁻¹·s⁻¹. Ketika konsentrasi ester dinaikkan tiga kali lipat pada suhu tetap, k tetap 0,025 M⁻¹·s⁻¹. Namun ketika suhu dinaikkan menjadi 45 °C, nilai k melonjak menjadi 0,120 M⁻¹·s⁻¹. Evaluasi konseptual yang benar mengenai tetapan laju k adalah...',
    options: [
      { id: 'A', text: 'Tetapan k selalu berubah mengikuti perubahan konsentrasi awal reaktan' },
      { id: 'B', text: 'Tetapan k tidak bergantung pada konsentrasi reaktan, melainkan sangat dipengaruhi oleh suhu dan keberadaan katalis' },
      { id: 'C', text: 'Kenaikan suhu mengubah orde reaksi dari orde 2 menjadi orde 3' },
      { id: 'D', text: 'Data peneliti salah karena k seharusnya konstan mutlak di segala suhu' },
      { id: 'E', text: 'Peningkatan konsentrasi tidak mempercepat laju reaksi hidrolisis' }
    ],
    correctAnswer: 'B',
    hint: 'Ingat persamaan Arrhenius k = A·e^(−Eₐ/RT): variabel apa yang ada di dalam persamaan k?',
    explanation: 'Sesuai persamaan Arrhenius, tetapan laju k tidak dipengaruhi oleh konsentrasi reaktan, tetapi merupakan fungsi dari suhu (T) dan energi aktivasi (Eₐ yang dapat diturunkan oleh katalis). Oleh sebab itu menaikkan suhu menaikkan nilai k secara eksponensial.'
  },
  {
    id: 13,
    level: 'C3',
    category: 'Modul 4 • C3 Aplikasi: Profil Energi Reaksi Berkatalis',
    module: 'modul-4',
    question: 'Sebuah reaksi kimia memiliki tingkat energi Reaktan = 65 kJ, energi Produk = 110 kJ, puncak keadaan transisi tanpa katalis = 195 kJ, dan puncak keadaan transisi dengan katalis = 140 kJ. Berapakah besar energi aktivasi untuk reaksi BALIK (Produk → Reaktan) ketika katalis ditambahkan?',
    options: [
      { id: 'A', text: '30 kJ' },
      { id: 'B', text: '45 kJ' },
      { id: 'C', text: '75 kJ' },
      { id: 'D', text: '85 kJ' },
      { id: 'E', text: '130 kJ' }
    ],
    correctAnswer: 'A',
    hint: 'Untuk reaksi BALIK (dari Produk naik ke Puncak berkatalis), Eₐ(balik) = H(puncak katalis) − H(produk).',
    explanation: 'Energi aktivasi reaksi maju berkatalis adalah 140 − 65 = 75 kJ. Untuk reaksi BALIK (Produk → Reaktan), partikel produk memulai dari tingkat energi 110 kJ dan harus mendaki ke puncak berkatalis 140 kJ, sehingga Eₐ(balik berkatalis) = 140 − 110 = 30 kJ.'
  },
  {
    id: 14,
    level: 'C4',
    category: 'Modul 4 • C4 Analisis: Mekanisme Reaksi Multi-Tahap',
    module: 'modul-4',
    question: 'Reaksi 2NO(g) + 2H₂(g) → N₂(g) + 2H₂O(g) berlangsung melalui tiga tahap elementer:\n• Tahap 1 (Cepat, kesetimbangan): 2NO ⇌ N₂O₂\n• Tahap 2 (Lambat): N₂O₂ + H₂ → N₂O + H₂O\n• Tahap 3 (Cepat): N₂O + H₂ → N₂ + H₂O\nBerdasarkan analisis mekanisme tersebut, spesi yang bertindak sebagai zat antara (intermediet) dan hukum laju yang konsisten berturut-turut adalah...',
    options: [
      { id: 'A', text: 'Intermediet: NO; Hukum laju: r = k[NO]²[H₂]²' },
      { id: 'B', text: 'Intermediet: N₂O₂ dan N₂O; Hukum laju: r = k[NO]²[H₂]' },
      { id: 'C', text: 'Intermediet: H₂O; Hukum laju: r = k[N₂O][H₂]' },
      { id: 'D', text: 'Intermediet: N₂O₂ saja; Hukum laju: r = k[NO][H₂]' },
      { id: 'E', text: 'Intermediet: N₂O saja; Hukum laju: r = k[N₂O₂]²' }
    ],
    correctAnswer: 'B',
    hint: 'Intermediet adalah spesi yang dibuat pada tahap sebelumnya lalu habis terpakai di tahap berikutnya. Substitusikan kesetimbangan [N₂O₂] = K[NO]² ke tahap lambat!',
    explanation: 'N₂O₂ terbentuk di Tahap 1 dan habis di Tahap 2; N₂O terbentuk di Tahap 2 dan habis di Tahap 3, sehingga keduanya adalah intermediet. Tahap penentu laju (Tahap 2) memberikan r = k₂[N₂O₂][H₂]. Dari kesetimbangan cepat Tahap 1, [N₂O₂] = K₁[NO]². Jadi r = k[NO]²[H₂].'
  },
  {
    id: 15,
    level: 'C5',
    category: 'Modul 4 • C5 Evaluasi: Dampak Katalis pada Parameter Termodinamika & Kinetika',
    module: 'modul-4',
    question: 'Ketika suatu katalis homogen ditambahkan ke dalam sistem reaksi eksotermik yang dapat balik (reversibel), seorang siswa membuat empat klaim berikut:\n(1) Energi aktivasi reaksi maju turun\n(2) Energi aktivasi reaksi balik turun dengan selisih yang sama\n(3) Perubahan entalpi reaksi (ΔH) menjadi lebih negatif\n(4) Kompleks teraktivasi jalur alternatif memiliki energi lebih rendah\nEvaluasi manakah kombinasi klaim yang BENAR?',
    options: [
      { id: 'A', text: '(1) dan (3) saja' },
      { id: 'B', text: '(2) dan (3) saja' },
      { id: 'C', text: '(1), (2), dan (4)' },
      { id: 'D', text: '(1) dan (4) saja' },
      { id: 'E', text: 'Semua klaim (1), (2), (3), dan (4) benar' }
    ],
    correctAnswer: 'C',
    hint: 'Periksa klaim (3): apakah katalis mengubah tingkat energi awal reaktan dan akhir produk (ΔH)?',
    explanation: 'Katalis menurunkan energi puncak kompleks teraktivasi (4), sehingga energi aktivasi reaksi maju (1) maupun reaksi balik (2) turun dengan besar penurunan yang sama. Namun energi reaktan dan produk tidak berubah sehingga ΔH TETAP sama (klaim 3 salah). Jadi jawaban benar adalah (1), (2), dan (4).'
  },
  {
    id: 16,
    level: 'C4',
    category: 'Modul 2 & 4 • C4 Analisis: Kurva Distribusi Energi Maxwell-Boltzmann',
    module: 'modul-2',
    question: 'Perhatikan analisis kurva distribusi energi kinetik molekul pada dua suhu (T₁ = 300 K dan T₂ = 350 K) serta dua batas ambang energi aktivasi (Eₐ tanpa katalis dan Eₐ\' berkatalis dengan Eₐ\' < Eₐ). Manakah kondisi yang menghasilkan proporsi molekul terbanyak di sebelah kanan garis ambang energi?',
    options: [
      { id: 'A', text: 'Suhu T₁ = 300 K tanpa katalis (garis Eₐ)' },
      { id: 'B', text: 'Suhu T₁ = 300 K dengan katalis (garis Eₐ\')' },
      { id: 'C', text: 'Suhu T₂ = 350 K tanpa katalis (garis Eₐ)' },
      { id: 'D', text: 'Suhu T₂ = 350 K dengan katalis (garis Eₐ\')' },
      { id: 'E', text: 'Semua kondisi menghasilkan luas area kanan yang persis sama' }
    ],
    correctAnswer: 'D',
    hint: 'Luas daerah di sebelah kanan garis ambang energi makin besar apabila kurva bergeser ke kanan (suhu tinggi) DAN garis batas digeser ke kiri (katalis menurunkan Eₐ).',
    explanation: 'Menaikkan suhu ke T₂ (350 K) menggeser puncak dan ekor distribusi energi ke energi kinetik lebih tinggi. Menambahkan katalis menggeser garis ambang dari Eₐ ke kiri menjadi Eₐ\'. Kombinasi keduanya memaksimalkan luas area di bawah kurva yang melampaui ambang aktivasi.'
  },
  {
    id: 17,
    level: 'C3',
    category: 'Modul 3 • C3 Aplikasi: Pengaruh Tekanan pada Hukum Laju Gas',
    module: 'modul-3',
    question: 'Reaksi gas CO(g) + NO₂(g) → CO₂(g) + NO(g) pada suhu tinggi memiliki hukum laju r = k[CO][NO₂]. Jika tekanan total sistem dinaikkan menjadi 3 kali tekanan semula dengan memperkecil volume reaktor pada suhu konstan, berapakah perbandingan laju reaksi akhir terhadap laju awal?',
    options: [
      { id: 'A', text: '3 : 1' },
      { id: 'B', text: '6 : 1' },
      { id: 'C', text: '9 : 1' },
      { id: 'D', text: '12 : 1' },
      { id: 'E', text: '27 : 1' }
    ],
    correctAnswer: 'C',
    hint: 'Pada suhu tetap, menaikkan tekanan 3× dengan memperkecil volume membuat konsentrasi tiap gas menjadi 3× lipat.',
    explanation: 'Berdasarkan hukum gas ideal (P = MRT), ketika tekanan naik 3× pada suhu tetap maka [CO] dan [NO₂] masing-masing menjadi 3 kali lipat. Dengan hukum laju r = k[CO][NO₂], laju reaksi menjadi r\' = k(3[CO])(3[NO₂]) = 9r. Rasio r akhir : r awal = 9 : 1.'
  },
  {
    id: 18,
    level: 'C4',
    category: 'Modul 1 & 3 • C4 Analisis: Gabungan Hukum Laju & Stoikiometri',
    module: 'modul-3',
    question: 'Reaksi 2A + B → C memiliki persamaan laju pembentukan produk C: r(C) = k[A][B]². Saat [A] = 0,20 M dan [B] = 0,10 M, tercatat laju pembentukan C sebesar 0,008 M · s⁻¹. Berapakah laju pengurangan reaktan A ketika konsentrasi diubah menjadi [A] = 0,40 M dan [B] = 0,20 M?',
    options: [
      { id: 'A', text: '0,032 M · s⁻¹' },
      { id: 'B', text: '0,064 M · s⁻¹' },
      { id: 'C', text: '0,096 M · s⁻¹' },
      { id: 'D', text: '0,128 M · s⁻¹' },
      { id: 'E', text: '0,256 M · s⁻¹' }
    ],
    correctAnswer: 'D',
    hint: 'Langkah 1: Hitung r(C) baru saat [A] × 2 dan [B] × 2. Langkah 2: Gunakan rasio koefisien A : C = 2 : 1 untuk mencari r(A).',
    explanation: 'Pertama, [A] menjadi 2× (0,20→0,40) dan [B] menjadi 2× (0,10→0,20), maka r(C) baru = 0,008 × (2)¹ × (2)² = 0,008 × 8 = 0,064 M · s⁻¹. Kedua, sesuai stoikiometri 2A + B → C, laju pengurangan A adalah 2 kali laju pembentukan C: r(A) = 2 × 0,064 = 0,128 M · s⁻¹.'
  },
  {
    id: 19,
    level: 'C5',
    category: 'Modul 4 & 5 • C5 Evaluasi: Optimasi Desain Reaktor Industri',
    module: 'modul-5',
    question: 'Dalam proses Kontak industri asam sulfat (2SO₂ + O₂ ⇌ 2SO₃), seorang insinyur kimia diminta mempercepat pencapaian produksi SO₃ pada suhu operasional 450 °C tanpa memperbesar ukuran tangki reaktor. Evaluasilah opsi rekayasa berikut dan pilih strategi yang paling efektif berdasarkan prinsip kinetika kimia!',
    options: [
      { id: 'A', text: 'Menggunakan lempengan besar padatan katalis V₂O₅ yang licin dan tidak berpori' },
      { id: 'B', text: 'Menggunakan pelet katalis V₂O₅ berstruktur berpori mikro dan memasukkan oksigen bertekanan tinggi' },
      { id: 'C', text: 'Mengencerkan campuran gas dengan gas argon bertekanan rendah' },
      { id: 'D', text: 'Menurunkan suhu reaktor menjadi 25 °C agar ikatan tidak mudah putus' },
      { id: 'E', text: 'Menambahkan gas inert helium untuk menurunkan tekanan parsial SO₂' }
    ],
    correctAnswer: 'B',
    hint: 'Cari kombinasi yang sekaligus memaksimalkan luas permukaan kontak katalis (heterogen) dan meningkatkan konsentrasi pereaksi per satuan volume.',
    explanation: 'Katalis V₂O₅ berpori mikro menyediakan luas permukaan aktif yang sangat luas untuk menurunkan Eₐ reaksi, sementara tekanan tinggi meningkatkan konsentrasi molar gas SO₂ dan O₂ per volume reaktor sehingga frekuensi tumbukan efektif meningkat tajam.'
  },
  {
    id: 20,
    level: 'C5',
    category: 'Modul 3 & 5 • C5 Evaluasi: Validasi Prosedur Eksperimen Kinetika',
    module: 'modul-5',
    question: 'Sebuah kelompok praktikum menentukan hukum laju reaksi 2P + Q → R menggunakan 3 percobaan. Pada Percobaan 1 ([P]=0,1 M, [Q]=0,1 M) dan Percobaan 2 ([P]=0,2 M, [Q]=0,1 M), suhu dijaga tepat 25 °C. Namun pada Percobaan 3 ([P]=0,1 M, [Q]=0,2 M), larutan dipanaskan secara tidak sengaja hingga 40 °C sehingga lajunya melonjak drastis. Evaluasi ilmiah yang tepat atas data Percobaan 3 adalah...',
    options: [
      { id: 'A', text: 'Data Percobaan 3 tetap valid dipakai menghitung orde Q karena suhu tidak memengaruhi nilai k' },
      { id: 'B', text: 'Data Percobaan 3 harus ditolak dan diulang pada 25 °C, karena kenaikan suhu mengubah nilai tetapan k sehingga menipu perhitungan orde Q' },
      { id: 'C', text: 'Kenaikan suhu cukup dikoreksi dengan membagi laju reaksi dengan angka 40' },
      { id: 'D', text: 'Percobaan 1 dan 2 juga harus dipanaskan hingga 60 °C agar data setara' },
      { id: 'E', text: 'Kesalahan suhu hanya memengaruhi stoikiometri produk R, bukan orde reaksi' }
    ],
    correctAnswer: 'B',
    hint: 'Untuk membandingkan pengaruh [Q] secara adil (variabel bebas tunggal), variabel kontrol apa yang wajib konstan agar k tidak ikut berubah?',
    explanation: 'Dalam penentuan orde reaksi dari data laju awal, suhu wajib dijaga konstan sebagai variabel kontrol karena suhu mengubah nilai tetapan laju k secara eksponensial. Jika suhu Percobaan 3 naik ke 40 °C, lonjakan laju berasal dari gabungan kenaikan [Q] dan kenaikan k, sehingga perhitungan orde Q menjadi tidak valid dan percobaan harus diulang pada 25 °C.'
  }
];
