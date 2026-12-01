/**
 * Bank Soal Kuis Per Modul (Masing-masing 5 Soal Pilihan Ganda)
 * Mencakup Modul 1, Modul 2, Modul 3, Modul 4, dan Modul 5.
 * Menggunakan notasi baku laju reaksi "r" (tanpa "v").
 */

export const MODULE_QUIZZES = {
  'modul-1': [
    {
      id: 'm1-q1',
      question: 'Dalam wadah bervolume 2 liter, sebanyak 0,60 mol gas A habis bereaksi menjadi zat B dalam waktu 30 detik. Berapakah laju pengurangan rata-rata zat A?',
      options: [
        { id: 'A', text: '0,010 M · s⁻¹' },
        { id: 'B', text: '0,020 M · s⁻¹' },
        { id: 'C', text: '0,030 M · s⁻¹' },
        { id: 'D', text: '0,100 M · s⁻¹' },
        { id: 'E', text: '0,200 M · s⁻¹' }
      ],
      correctAnswer: 'A',
      hint: 'Hitung dulu molaritas Δ[A] = mol / volume = 0,60 / 2,0 L, lalu bagi dengan Δt = 30 detik.',
      explanation: 'Perubahan konsentrasi zat A: Δ[A] = 0,60 mol / 2 L = 0,30 M. Maka laju pengurangan rata-rata r(A) = Δ[A] / Δt = 0,30 M / 30 s = 0,010 M · s⁻¹.'
    },
    {
      id: 'm1-q2',
      question: 'Pada persamaan reaksi 2SO₂(g) + O₂(g) → 2SO₃(g), makna fisis dari tanda (−) pada penulisan r = −Δ[SO₂]/(2Δt) adalah...',
      options: [
        { id: 'A', text: 'Gas SO₂ memiliki laju reaksi bernilai negatif secara mutlak' },
        { id: 'B', text: 'Konsentrasi reaktan SO₂ terus berkurang seiring bertambahnya waktu' },
        { id: 'C', text: 'Reaksi berjalan secara endotermik menyerap kalor' },
        { id: 'D', text: 'Produk SO₃ terurai kembali menjadi gas belerang' },
        { id: 'E', text: 'Satuan konsentrasi berubah dari molaritas menjadi molalitas' }
      ],
      correctAnswer: 'B',
      hint: 'Ingat konvensi tanda (−) untuk reaktan dan (+) untuk produk dalam persamaan laju.',
      explanation: 'Tanda minus (−) menunjukkan konsentrasi pereaksi (SO₂) berkurang selama reaksi berlangsung, sehingga nilai laju reaksi (r) secara keseluruhan tetap bernilai positif.'
    },
    {
      id: 'm1-q3',
      question: 'Untuk reaksi: 4NH₃(g) + 5O₂(g) → 4NO(g) + 6H₂O(g), jika laju pembentukan uap air (H₂O) adalah 0,120 M · s⁻¹, maka laju pengurangan gas O₂ adalah...',
      options: [
        { id: 'A', text: '0,080 M · s⁻¹' },
        { id: 'B', text: '0,100 M · s⁻¹' },
        { id: 'C', text: '0,120 M · s⁻¹' },
        { id: 'D', text: '0,144 M · s⁻¹' },
        { id: 'E', text: '0,240 M · s⁻¹' }
      ],
      correctAnswer: 'B',
      hint: 'Gunakan rasio koefisien: r(O₂) / 5 = r(H₂O) / 6.',
      explanation: 'Perbandingan laju sama dengan perbandingan koefisien reaksi: r(O₂) = (5/6) × r(H₂O) = (5/6) × 0,120 = 0,100 M · s⁻¹.'
    },
    {
      id: 'm1-q4',
      question: 'Mengapa laju reaksi sesaat (r sesaat) pada t = 40 s biasanya berbeda dengan laju reaksi rata-rata pada rentang t = 0 s sampai t = 40 s?',
      options: [
        { id: 'A', text: 'Karena suhu reaksi selalu turun menuju nol mutlak' },
        { id: 'B', text: 'Karena konsentrasi pereaksi berubah terus sehingga kemiringan kurva tidak selalu linear' },
        { id: 'C', text: 'Karena satuan laju sesaat berbeda dengan satuan laju rata-rata' },
        { id: 'D', text: 'Karena koefisien stoikiometri berubah setiap 10 detik' },
        { id: 'E', text: 'Karena massa zat produk lebih kecil dari massa pereaksi' }
      ],
      correctAnswer: 'B',
      hint: 'Amati bentuk kurva [Zat] vs t: sebagian besar kurva kinetika melengkung karena konsentrasi reaktan menurun.',
      explanation: 'Seiring berlangsungnya reaksi, konsentrasi reaktan menipis sehingga laju berkurang perlahan. Laju sesaat adalah gradien garis singgung di satu titik waktu tertentu, sedangkan laju rata-rata adalah gradien garis sekan di rentang waktu Δt.'
    },
    {
      id: 'm1-q5',
      question: 'Dalam reaksi penguraian 2N₂O₅(g) → 4NO₂(g) + O₂(g), apabila laju pembentukan gas NO₂ sebesar (+) 0,080 M · s⁻¹, berapakah laju pembentukan O₂ dan laju pengurangan N₂O₅?',
      options: [
        { id: 'A', text: 'r(O₂) = +0,020 M/s dan r(N₂O₅) = −0,040 M/s' },
        { id: 'B', text: 'r(O₂) = +0,040 M/s dan r(N₂O₅) = −0,020 M/s' },
        { id: 'C', text: 'r(O₂) = +0,160 M/s dan r(N₂O₅) = −0,080 M/s' },
        { id: 'D', text: 'r(O₂) = +0,020 M/s dan r(N₂O₅) = −0,160 M/s' },
        { id: 'E', text: 'r(O₂) = +0,080 M/s dan r(N₂O₅) = −0,040 M/s' }
      ],
      correctAnswer: 'A',
      hint: 'Rasio koefisien N₂O₅ : NO₂ : O₂ adalah 2 : 4 : 1.',
      explanation: 'Dengan perbandingan koefisien 2 : 4 : 1, jika NO₂ = 0,080 M/s, maka r(O₂) = (1/4) × 0,080 = (+) 0,020 M/s dan r(N₂O₅) = (2/4) × 0,080 = (−) 0,040 M/s.'
    }
  ],

  'modul-2': [
    {
      id: 'm2-q1',
      question: 'Dua molekul gas bertumbukan dengan energi kinetik melebihi energi aktivasi (E ≥ Eₐ), namun ternyata tidak menghasilkan produk. Kegagalan ini disebabkan oleh...',
      options: [
        { id: 'A', text: 'Tekanan ruangan terlalu tinggi' },
        { id: 'B', text: 'Orientasi/arah tumbukan antarmolekul tidak tepat' },
        { id: 'C', text: 'Konsentrasi gas masih terlalu pekat' },
        { id: 'D', text: 'Suhu sistem melebihi suhu kamar' },
        { id: 'E', text: 'Volume wadah dibuat konstan' }
      ],
      correctAnswer: 'B',
      hint: 'Ingat 2 syarat mutlak tumbukan efektif dalam Teori Tumbukan.',
      explanation: 'Tumbukan efektif mensyaratkan DUA hal sekaligus: (1) energi kinetik E ≥ Eₐ, dan (2) orientasi ruang yang tepat saat bertumbukan agar ikatan dapat putus dan terbentuk ikatan baru.'
    },
    {
      id: 'm2-q2',
      question: 'Pada percobaan tablet effervescent dalam air dengan suhu sama, tablet yang digerus menjadi serbuk bereaksi lebih cepat daripada tablet utuh karena...',
      options: [
        { id: 'A', text: 'Energi aktivasi (Eₐ) serbuk turun setengah kali lipat' },
        { id: 'B', text: 'Massa molekul relatif tablet berubah saat digerus' },
        { id: 'C', text: 'Luas bidang sentuh antarpereaksi meningkat tajam sehingga frekuensi tumbukan bertambah' },
        { id: 'D', text: 'Serbuk menghasilkan katalis alami ketika dilarutkan' },
        { id: 'E', text: 'Suhu air otomatis naik 20 °C saat serbuk ditaburkan' }
      ],
      correctAnswer: 'C',
      hint: 'Hubungkan ukuran partikel padatan dengan luas permukaan sentuh.',
      explanation: 'Menggerus padatan memperbesar luas permukaan kontak dengan molekul air secara signifikan, sehingga jumlah tumbukan per satuan waktu meningkat drastis.'
    },
    {
      id: 'm2-q3',
      question: 'Pada uji kekeruhan natrium tiosulfat (Na₂S₂O₃) dengan HCl, larutan Na₂S₂O₃ 0,4 M membuat tanda silang (X) hilang dalam 12 detik, sedangkan 0,1 M memakan waktu 48 detik. Faktor utama penyebab perbedaan ini adalah...',
      options: [
        { id: 'A', text: 'Perbedaan jenis katalis yang digunakan' },
        { id: 'B', text: 'Peningkatan konsentrasi memperbanyak jumlah partikel per satuan volume sehingga peluang tumbukan lebih tinggi' },
        { id: 'C', text: 'Larutan encer memiliki viskositas jauh lebih tinggi daripada larutan pekat' },
        { id: 'D', text: 'HCl hanya bereaksi pada larutan bervolume kecil' },
        { id: 'E', text: 'Endapan belerang terbentuk lebih banyak pada suhu rendah' }
      ],
      correctAnswer: 'B',
      hint: 'Bandingkan jumlah partikel terlarut pada 0,4 M vs 0,1 M dalam volume yang sama.',
      explanation: 'Semakin tinggi molaritas pereaksi, semakin rapat jarak antarpartikel dalam ruang reaksi sehingga frekuensi tumbukan efektif per detik meningkat dan waktu hilangnya tanda silang semakin singkat.'
    },
    {
      id: 'm2-q4',
      question: 'Ketika suhu dinaikkan dari 20 °C menjadi 40 °C, laju reaksi meningkat sangat tajam bukan hanya karena partikel bergerak lebih cepat, melainkan terutama karena...',
      options: [
        { id: 'A', text: 'Massa pereaksi bertambah dua kali lipat' },
        { id: 'B', text: 'Fraksi partikel yang memiliki energi kinetik ≥ Eₐ meningkat jauh lebih besar' },
        { id: 'C', text: 'Katalis homogen terbentuk secara spontan' },
        { id: 'D', text: 'Energi aktivasi reaksi menurun hingga menjadi nol' },
        { id: 'E', text: 'Reaksi berubah dari orde 1 menjadi orde 0' }
      ],
      correctAnswer: 'B',
      hint: 'Ingat kurva distribusi energi Maxwell-Boltzmann saat suhu meningkat.',
      explanation: 'Kenaikan suhu menggeser kurva distribusi energi Maxwell-Boltzmann ke kanan, sehingga persentase/fraksi molekul yang energinya melampaui ambang Eₐ melonjak drastis.'
    },
    {
      id: 'm2-q5',
      question: 'Pada penguraian H₂O₂ dengan penambahan katalis KI atau MnO₂, setelah reaksi selesai sempurna dan gelembung O₂ berhenti keluar, keadaan katalis adalah...',
      options: [
        { id: 'A', text: 'Habis bereaksi seluruhnya menjadi gas oksigen' },
        { id: 'B', text: 'Berubah permanen menjadi senyawa kompleks baru' },
        { id: 'C', text: 'Diperoleh kembali dengan massa dan sifat kimia tetap seperti semula' },
        { id: 'D', text: 'Menguap bersama kalor reaksi' },
        { id: 'E', text: 'Menambah jumlah mol H₂O₂ yang terurai' }
      ],
      correctAnswer: 'C',
      hint: 'Katalis terlibat sementara pada tahap antara namun terbentuk kembali di akhir siklus reaksi.',
      explanation: 'Katalis mempercepat reaksi dengan menyediakan rute berenergi aktivasi rendah tanpa dikonsumsi secara permanen; di akhir reaksi katalis terbentuk kembali.'
    }
  ],

  'modul-3': [
    {
      id: 'm3-q1',
      question: 'Suatu reaksi memiliki hukum laju r = k[X]²[Y]. Apabila konsentrasi [X] diperbesar 3 kali dan konsentrasi [Y] dibuat tetap, maka laju reaksi (r) akan menjadi...',
      options: [
        { id: 'A', text: '3 kali semula' },
        { id: 'B', text: '6 kali semula' },
        { id: 'C', text: '9 kali semula' },
        { id: 'D', text: '12 kali semula' },
        { id: 'E', text: '27 kali semula' }
      ],
      correctAnswer: 'C',
      hint: 'Substitusikan faktor pengali ke pangkat orde X: (3)² × (1)¹.',
      explanation: 'Karena reaksi berorde 2 terhadap X, perubahan [X] menjadi 3× menghasilkan peningkatan laju sebesar 3² = 9 kali lipat.'
    },
    {
      id: 'm3-q2',
      question: 'Grafik hubungan antara laju reaksi (r) pada sumbu Y terhadap konsentrasi [A] pada sumbu X berupa garis horizontal datar sejajar sumbu X. Hal ini menunjukkan bahwa reaksi tersebut...',
      options: [
        { id: 'A', text: 'Berorde 0 terhadap [A] (laju tidak dipengaruhi [A])' },
        { id: 'B', text: 'Berorde 1 terhadap [A]' },
        { id: 'C', text: 'Berorde 2 terhadap [A]' },
        { id: 'D', text: 'Berorde −1 terhadap [A]' },
        { id: 'E', text: 'Reaksi telah berhenti total' }
      ],
      correctAnswer: 'A',
      hint: 'Jika [A] berubah tetapi r konstan (r = k[A]⁰ = k), berapakah pangkat ordenya?',
      explanation: 'Pada reaksi orde 0 terhadap A, r = k[A]⁰ = k (konstan), sehingga grafik r vs [A] berupa garis mendatar lurus.'
    },
    {
      id: 'm3-q3',
      question: 'Berdasarkan persamaan reaksi 2P + Q → R + 2S, apakah kita boleh langsung menyimpulkan bahwa hukum lajunya adalah r = k[P]²[Q]?',
      options: [
        { id: 'A', text: 'Boleh, karena orde reaksi selalu sama dengan koefisien reaksi setara' },
        { id: 'B', text: 'Tidak boleh, karena orde reaksi harus ditentukan dari data eksperimen, bukan koefisien stoikiometri' },
        { id: 'C', text: 'Boleh, asalkan semua reaktan berwujud gas' },
        { id: 'D', text: 'Tidak boleh, karena produk R dan S juga masuk ke dalam hukum laju' },
        { id: 'E', text: 'Boleh hanya jika reaksi berlangsung pada suhu 25 °C' }
      ],
      correctAnswer: 'B',
      hint: 'Ingat hukum empiris penentuan orde reaksi.',
      explanation: 'Orde reaksi (m dan n) merupakan besaran empiris yang hanya dapat diperoleh melalui percobaan laboratorium, bukan disalin langsung dari koefisien persamaan reaksi keseluruhan.'
    },
    {
      id: 'm3-q4',
      question: 'Diketahui reaksi 2NO(g) + Br₂(g) → 2NOBr(g) memiliki persamaan laju r = k[NO]²[Br₂]. Jika pada suhu tertentu nilai tetapan laju k = 12 M⁻²·s⁻¹, berapakah laju reaksi saat [NO] = 0,10 M dan [Br₂] = 0,20 M?',
      options: [
        { id: 'A', text: '0,012 M · s⁻¹' },
        { id: 'B', text: '0,024 M · s⁻¹' },
        { id: 'C', text: '0,048 M · s⁻¹' },
        { id: 'D', text: '0,120 M · s⁻¹' },
        { id: 'E', text: '0,240 M · s⁻¹' }
      ],
      correctAnswer: 'B',
      hint: 'Hitung r = 12 × (0,10)² × (0,20).',
      explanation: 'r = 12 × (0,10)² × (0,20) = 12 × 0,01 × 0,20 = 12 × 0,002 = 0,024 M · s⁻¹.'
    },
    {
      id: 'm3-q5',
      question: 'Suatu reaksi berorde total 3 memiliki laju reaksi r = 0,054 M · s⁻¹ ketika [A] = 0,30 M dan [B] = 0,10 M dengan hukum laju r = k[A]²[B]. Berapakah nilai dan satuan tetapan laju k?',
      options: [
        { id: 'A', text: 'k = 3 M⁻¹ · s⁻¹' },
        { id: 'B', text: 'k = 6 M⁻² · s⁻¹' },
        { id: 'C', text: 'k = 9 M⁻² · s⁻¹' },
        { id: 'D', text: 'k = 18 M⁻¹ · s⁻¹' },
        { id: 'E', text: 'k = 60 s⁻¹' }
      ],
      correctAnswer: 'B',
      hint: 'k = r / ([A]²[B]) = 0,054 / (0,09 × 0,10).',
      explanation: 'k = 0,054 / ((0,30)² × 0,10) = 0,054 / (0,09 × 0,10) = 0,054 / 0,009 = 6. Satuan untuk orde total 3 adalah M⁻² · s⁻¹.'
    }
  ],

  'modul-4': [
    {
      id: 'm4-q1',
      question: 'Pada diagram profil energi potensial, suatu reaksi memiliki tingkat energi Reaktan = 80 kJ, Kompleks Teraktivasi = 210 kJ, dan Produk = 50 kJ. Berapakah besar Energi Aktivasi (Eₐ) dan ΔH reaksi maju?',
      options: [
        { id: 'A', text: 'Eₐ = 130 kJ dan ΔH = −30 kJ (Eksoterm)' },
        { id: 'B', text: 'Eₐ = 160 kJ dan ΔH = +30 kJ (Endoterm)' },
        { id: 'C', text: 'Eₐ = 210 kJ dan ΔH = −30 kJ (Eksoterm)' },
        { id: 'D', text: 'Eₐ = 130 kJ dan ΔH = +30 kJ (Endoterm)' },
        { id: 'E', text: 'Eₐ = 30 kJ dan ΔH = −130 kJ (Eksoterm)' }
      ],
      correctAnswer: 'A',
      hint: 'Eₐ = E(puncak) − E(reaktan), sedangkan ΔH = E(produk) − E(reaktan).',
      explanation: 'Eₐ(maju) = 210 − 80 = 130 kJ. Perubahan entalpi ΔH = H(produk) − H(reaktan) = 50 − 80 = −30 kJ (tanda negatif berarti reaksi eksoterm).'
    },
    {
      id: 'm4-q2',
      question: 'Jika ke dalam sistem reaksi pada soal sebelumnya ditambahkan katalis sehingga puncak kompleks teraktivasi turun menjadi 155 kJ, maka pernyataan yang benar adalah...',
      options: [
        { id: 'A', text: 'ΔH reaksi ikut turun dari −30 kJ menjadi −85 kJ' },
        { id: 'B', text: 'Eₐ turun menjadi 75 kJ, sedangkan ΔH tetap −30 kJ' },
        { id: 'C', text: 'Energi reaktan ikut turun menjadi 25 kJ' },
        { id: 'D', text: 'Energi produk naik menyamai energi reaktan' },
        { id: 'E', text: 'Katalis mempercepat hanya reaksi maju dan menghentikan reaksi balik' }
      ],
      correctAnswer: 'B',
      hint: 'Katalis hanya menurunkan puncak transisi; posisi energi awal (reaktan) dan akhir (produk) tetap.',
      explanation: 'Eₐ berkatalis = 155 − 80 = 75 kJ (turun 55 kJ). Nilai ΔH = 50 − 80 = −30 kJ tidak berubah sama sekali.'
    },
    {
      id: 'm4-q3',
      question: 'Diketahui mekanisme reaksi dua tahap:\nTahap 1 (Lambat): NO₂ + F₂ → NO₂F + F\nTahap 2 (Cepat): NO₂ + F → NO₂F\nBerdasarkan teori mekanisme reaksi, spesi F dalam mekanisme ini berperan sebagai...',
      options: [
        { id: 'A', text: 'Katalis' },
        { id: 'B', text: 'Zat antara (intermediet reaksi)' },
        { id: 'C', text: 'Produk akhir reaksi' },
        { id: 'D', text: 'Inhibitor reaksi' },
        { id: 'E', text: 'Pereaksi berlebih' }
      ],
      correctAnswer: 'B',
      hint: 'Spesi yang dihasilkan di tahap awal lalu dikonsumsi habis di tahap berikutnya disebut apa?',
      explanation: 'Atom F dihasilkan pada Tahap 1 dan langsung habis dikonsumsi pada Tahap 2 sehingga tidak muncul di persamaan reaksi bersih; itulah definisi zat antara (intermediet).'
    },
    {
      id: 'm4-q4',
      question: 'Pada mekanisme reaksi soal sebelumnya (Tahap 1 lambat, Tahap 2 cepat), manakah persamaan laju reaksi (r) yang paling sesuai menurut Tahap Penentu Laju (RDS)?',
      options: [
        { id: 'A', text: 'r = k [NO₂]² [F₂]' },
        { id: 'B', text: 'r = k [NO₂] [F₂]' },
        { id: 'C', text: 'r = k [NO₂] [F]' },
        { id: 'D', text: 'r = k [NO₂F]²' },
        { id: 'E', text: 'r = k [F₂]' }
      ],
      correctAnswer: 'B',
      hint: 'Hukum laju ditentukan oleh tahap elementer yang paling lambat (Tahap 1).',
      explanation: 'Tahap paling lambat (RDS) adalah Tahap 1: NO₂ + F₂ → NO₂F + F. Karena merupakan tahap elementer, orde tahap lambat mengikuti koefisien tahap tersebut: r = k[NO₂][F₂].'
    },
    {
      id: 'm4-q5',
      question: 'Pada industri amonia (Proses Haber-Bosch): N₂(g) + 3H₂(g) ⇌ 2NH₃(g), katalis serbuk besi (Fe) digunakan dengan tujuan utama...',
      options: [
        { id: 'A', text: 'Mengubah ΔH reaksi menjadi sangat positif' },
        { id: 'B', text: 'Menurunkan energi aktivasi agar produksi amonia berlangsung cepat secara ekonomis' },
        { id: 'C', text: 'Menggantikan gas nitrogen sebagai sumber atom N' },
        { id: 'D', text: 'Menaikkan energi aktivasi agar reaktor tidak mudah meledak' },
        { id: 'E', text: 'Mendinginkan sistem reaksi hingga suhu 0 °C' }
      ],
      correctAnswer: 'B',
      hint: 'Tanpa katalis Fe, reaksi N₂ dan H₂ sangat lambat karena ikatan rangkap tiga N≡N sangat kuat.',
      explanation: 'Katalis serbuk besi (Fe) menurunkan energi aktivasi pemutusan ikatan kuat N≡N sehingga laju pembentukan NH₃ meningkat pesat pada suhu operasional ~450 °C.'
    }
  ],

  'modul-5': [
    {
      id: 'm5-q1',
      question: 'Seorang siswa mengukur laju penguraian H₂O₂ tanpa katalis (r = 0,004 M/s) dan dengan katalis Fe³⁺ (r = 0,120 M/s) pada suhu sama. Untuk mempercepat pengawetan makanan secara aman, tindakan manakah yang paling tepat menerapkan prinsip berkebalikan dari percobaan tersebut?',
      options: [
        { id: 'A', text: 'Menyimpan makanan di lemari pendingin dan menambahkan antioksidan (inhibitor) agar laju reaksi oksidasi melambat' },
        { id: 'B', text: 'Memotong makanan sekecil mungkin di udara terbuka bersuhu 40 °C' },
        { id: 'C', text: 'Menambahkan enzim pengoksidasi agar pembusukan cepat selesai' },
        { id: 'D', text: 'Meningkatkan kadar oksigen murni di sekitar makanan' },
        { id: 'E', text: 'Mengganti wadah kedap udara dengan piring terbuka' }
      ],
      correctAnswer: 'A',
      hint: 'Pengawetan bertujuan MEMPERLAMBAT reaksi pembusukan/oksidasi.',
      explanation: 'Pendinginan (menurunkan suhu) menurunkan energi kinetik molekul, sementara inhibitor/antioksidan menghambat jalur reaksi oksidasi sehingga makanan jauh lebih awet.'
    },
    {
      id: 'm5-q2',
      question: 'Untuk menguji efektivitas pelarutan obat maag, dua tablet antasida identik dimasukkan ke dalam larutan HCl dengan perlakuan berbeda:\n(1) Utuh, suhu 25 °C\n(2) Digerus halus, suhu 37 °C\nMengapa kondisi (2) jauh lebih relevan bagi kerja obat di lambung manusia?',
      options: [
        { id: 'A', text: 'Karena pengunyahan memperbesar luas permukaan dan suhu tubuh ~37 °C meningkatkan tumbukan efektif' },
        { id: 'B', text: 'Karena suhu 37 °C membekukan asam lambung' },
        { id: 'C', text: 'Karena menggerus tablet mengubahnya menjadi basa kuat NaOH' },
        { id: 'D', text: 'Karena HCl tidak dapat bereaksi di bawah suhu 50 °C' },
        { id: 'E', text: 'Karena luas permukaan lebih kecil mempercepat reaksi penetralan' }
      ],
      correctAnswer: 'A',
      hint: 'Gabungkan dua faktor laju reaksi: luas permukaan sentuh + suhu fisiologis tubuh.',
      explanation: 'Mengunyah/menggerus tablet memperbesar luas bidang sentuh dengan HCl lambung, dan suhu tubuh 37 °C memperbesar fraksi tumbukan efektif untuk menetralkan asam lambung lebih cepat.'
    },
    {
      id: 'm5-q3',
      question: 'Seorang siswa melakukan percobaan Mg + 2HCl → MgCl₂ + H₂ dan memperoleh kesimpulan: "Karena koefisien HCl adalah 2, maka reaksi pasti berorde 2 terhadap HCl." Evaluasi yang paling tepat terhadap pernyataan tersebut adalah...',
      options: [
        { id: 'A', text: 'Benar, karena hukum laju selalu mengikuti koefisien stoikiometri' },
        { id: 'B', text: 'Keliru, karena orde reaksi hanya dapat dipastikan melalui data eksperimen variasi konsentrasi' },
        { id: 'C', text: 'Benar, asalkan logam Mg digunakan dalam bentuk pita' },
        { id: 'D', text: 'Keliru, karena padatan Mg seharusnya memiliki orde 2' },
        { id: 'E', text: 'Benar hanya jika gas H₂ ditampung dalam balon' }
      ],
      correctAnswer: 'B',
      hint: 'Bedakan makna koefisien reaksi stoikiometri dengan orde reaksi kinetika.',
      explanation: 'Pernyataan tersebut keliru secara konseptual karena koefisien persamaan reaksi setara tidak menentukan orde reaksi; orde hanya bisa ditentukan secara eksperimental.'
    },
    {
      id: 'm5-q4',
      question: 'Jika hasil kuis evaluasi akhir komprehensif seorang siswa adalah 65/100 (KKM = 70), langkah diagnostik dan tindak lanjut paling tepat sesuai alur Modul 5 adalah...',
      options: [
        { id: 'A', text: 'Langsung mencetak sertifikat resmi berpredikat Master Kinetika Kimia' },
        { id: 'B', text: 'Meninjau pembahasan butir soal yang salah, mengulang subbab terkait di Modul 1–4, lalu mengikuti ulang evaluasi' },
        { id: 'C', text: 'Mengubah kunci jawaban agar skor menjadi 100' },
        { id: 'D', text: 'Menghapus seluruh progres modul 1 sampai 4' },
        { id: 'E', text: 'Mengabaikan nilai dan berhenti belajar kimia' }
      ],
      correctAnswer: 'B',
      hint: 'Ingat fungsi Analisis Diagnostik Remedial dan syarat KKM sertifikat pada Modul 5.',
      explanation: 'Jika skor belum mencapai KKM (≥ 70), sertifikat belum diterbitkan. Siswa menggunakan analisis diagnostik di Modul 5 untuk mengulang konsep yang masih lemah lalu mengulang kuis.'
    },
    {
      id: 'm5-q5',
      question: 'Dalam sebuah sistem konverter katalitik knalpot kendaraan bermotor digunakan logam Pt/Pd/Rh berbentuk sarang lebah berpori halus. Kombinasi konsep laju reaksi yang diterapkan pada desain ini adalah...',
      options: [
        { id: 'A', text: 'Penurunan suhu dan peningkatan konsentrasi' },
        { id: 'B', text: 'Penggunaan katalis heterogen dengan luas permukaan kontak sangat besar' },
        { id: 'C', text: 'Penambahan inhibitor untuk memperlambat pembakaran' },
        { id: 'D', text: 'Pengubahan reaksi eksoterm menjadi endoterm' },
        { id: 'E', text: 'Peningkatan energi aktivasi gas buang CO dan NOₓ' }
      ],
      correctAnswer: 'B',
      hint: 'Perhatikan dua fitur utamanya: logam Pt/Pd/Rh (katalis) + struktur sarang lebah berpori (luas permukaan).',
      explanation: 'Struktur sarang lebah memaksimalkan luas permukaan kontak, sementara logam Pt/Pd/Rh bertindak sebagai katalis heterogen yang menurunkan Eₐ perubahan gas beracun CO/NOₓ menjadi gas aman CO₂ dan N₂.'
    }
  ]
};
