import type { StimulusGroup, SupplySalesDatum } from '../types/quiz';

export const TEKS_4_CHART_DATA: SupplySalesDatum[] = [
  { day: 'Senin', pasokan: 10, terjual: 7 },
  { day: 'Selasa', pasokan: 14, terjual: 9 },
  { day: 'Rabu', pasokan: 8, terjual: 11 },
  { day: 'Kamis', pasokan: 12, terjual: 13 },
  { day: 'Jumat', pasokan: 10, terjual: 8 },
  { day: 'Sabtu', pasokan: 16, terjual: 13 },
  { day: 'Minggu', pasokan: 10, terjual: 12 },
];

export const COVER_MOTIVATION_HEADER =
  'Rumus boleh sesekali lupa, tetapi logika bernalar pantang menyerah!';
export const COVER_MOTIVATION_FOOTER =
  'PTN impian tidak menerima alasan, melainkan menerima bukti perjuanganmu hari ini.';

export const STIMULUS_GROUPS: StimulusGroup[] = [
  {
    id: 'teks-1',
    code: 'TEKS 1',
    title: 'Komite Seleksi Delegasi Riset Sains & Teknologi',
    topic: 'Kombinatorika & Peluang Bersyarat',
    questionRangeLabel: 'Soal 1–4',
    language: 'id',
    paragraphs: [
      'Dalam rapat pleno ekstrakurikuler Sains & Teknologi di SMA Cakrawala, hadir 12 siswa putra dan 8 siswa putri. Setiap peserta adalah perwakilan kelas yang berbeda dan tidak boleh merangkap jabatan dalam satu susunan kepanitiaan.',
      'Dari seluruh peserta yang hadir, tercatat 3 siswa putra dan 2 siswa putri merupakan anggota tim olimpiade sekolah, sedangkan sisanya (9 putra dan 6 putri) merupakan anggota non-olimpiade. Panitia akan memilih pengurus dan delegasi secara acak sesuai ketentuan tiap soal.',
    ],
    visualType: 'none',
    narrationText:
      'Teks satu. Komite Seleksi Delegasi Riset Sains dan Teknologi. Dalam rapat pleno ekstrakurikuler Sains dan Teknologi di SMA Cakrawala, hadir 12 siswa putra dan 8 siswa putri. Setiap peserta adalah perwakilan kelas yang berbeda dan tidak boleh merangkap jabatan dalam satu susunan kepanitiaan. Dari seluruh peserta yang hadir, tercatat 3 siswa putra dan 2 siswa putri merupakan anggota tim olimpiade sekolah, sedangkan sisanya 9 putra dan 6 putri merupakan anggota non-olimpiade. Panitia akan memilih pengurus dan delegasi secara acak sesuai ketentuan tiap soal.',
    headerMotivation: 'Jangan takut soal kombinasi, takutlah kalau asal menebak tanpa analisis kasus!',
    footerMotivation: 'Kepingan soal HOTS itu seperti puzzle — susun syaratnya dulu, baru hitung pelan-pelan.',
    questions: [
      {
        number: 1,
        groupId: 'teks-1',
        topic: 'Kaidah Pencacahan & Permutasi Bersyarat',
        difficultyLabel: 'Tinggi HOTS',
        format: 'single_choice',
        language: 'id',
        prompt:
          'Akan dibentuk struktur inti kepanitiaan riset yang terdiri atas Ketua, Wakil Ketua, Sekretaris, dan Bendahara (tanpa rangkap jabatan). Jika posisi Sekretaris wajib diisi siswa putri dan posisi Ketua wajib diisi anggota tim olimpiade, banyak susunan pengurus yang mungkin adalah ....',
        options: [
          { key: 'A', label: '10.944' },
          { key: 'B', label: '11.628' },
          { key: 'C', label: '12.240' },
          { key: 'D', label: '9.792' },
          { key: 'E', label: '14.688' },
        ],
        correctKey: 'B',
        irt: { a: 1.35, b: 0.55, c: 0.2 },
        narrationText:
          'Soal nomor 1. Akan dibentuk struktur inti kepanitiaan riset yang terdiri atas Ketua, Wakil Ketua, Sekretaris, dan Bendahara tanpa rangkap jabatan. Jika posisi Sekretaris wajib diisi siswa putri dan posisi Ketua wajib diisi anggota tim olimpiade, banyak susunan pengurus yang mungkin adalah? A. 10.944. B. 11.628. C. 12.240. D. 9.792. E. 14.688.',
        explanation: {
          correctKey: 'B',
          stimulusHighlights: [
            'Total peserta = 12 putra + 8 putri = 20 siswa.',
            'Anggota tim olimpiade = 3 putra + 2 putri = 5 siswa.',
            'Irisan krusial: terdapat 2 siswa yang sekaligus putri dan anggota tim olimpiade.',
          ],
          conceptSummary:
            'Aturan Perkalian dengan Pembagian Kasus (Casework) karena dua syarat jabatan saling beririsan (himpunan putri ∩ himpunan olimpiade ≠ ∅).',
          formalSteps: [
            'Bagi pemilihan Sekretaris menjadi 2 kasus yang saling lepas:',
            'Kasus 1 — Sekretaris adalah putri olimpiade (2 pilihan). Maka tersisa 5 - 1 = 4 pilihan anggota olimpiade untuk Ketua. Setelah 2 jabatan terisi, tersisa 18 siswa untuk Wakil Ketua dan 17 siswa untuk Bendahara. Banyak cara = 2 × 4 × 18 × 17 = 8 × 306 = 2.448.',
            'Kasus 2 — Sekretaris adalah putri non-olimpiade (6 pilihan). Maka seluruh 5 anggota olimpiade masih tersedia untuk Ketua. Setelah 2 jabatan terisi, tersisa 18 siswa untuk Wakil Ketua dan 17 siswa untuk Bendahara. Banyak cara = 6 × 5 × 18 × 17 = 30 × 306 = 9.180.',
            'Total susunan = 2.448 + 9.180 = 11.628.',
          ],
          whyCorrect:
            'Pembagian kasus memastikan kita tidak menghitung ganda atau salah mengurangi kandidat Ketua saat posisi Sekretaris ditempati putri yang juga anggota olimpiade.',
          distractorAnalysis: [
            {
              key: 'A',
              reason: 'Terjadi jika salah mengurangi kandidat Ketua menjadi 3 dan 4 (menganggap jumlah anggota olimpiade hanya 4).',
            },
            {
              key: 'C',
              reason: 'Jebakan klasik: langsung mengalikan 8 × 5 × 18 × 17 tanpa mengurangi 1 saat Sekretaris berasal dari tim olimpiade.',
            },
            {
              key: 'D',
              reason: 'Salah mengira kandidat Ketua selalu berkurang menjadi 4, termasuk ketika Sekretaris bukan anggota olimpiade (8 × 4 × 18 × 17).',
            },
            {
              key: 'E',
              reason: 'Salah mengira terdapat 6 anggota tim olimpiade (8 × 6 × 18 × 17).',
            },
          ],
          fastTrick:
            'Hitung dulu tanpa irisan: 8 × 5 × 18 × 17 = 12.240. Lalu kurangi kondisi terlarang yaitu Ketua = Sekretaris = putri olimpiade (2 × 1 × 18 × 17 = 612). Hasil: 12.240 − 612 = 11.628!',
          gacorTips:
            'Setiap kali dua syarat posisi pada permutasi punya irisan (bisa diisi orang yang sama), gunakan strategi: Total Tanpa Irisan − Kasus Rangkap Jabatan. Jauh lebih cepat dan minim salah!',
          narrationText:
            'Pembahasan nomor 1. Kunci jawaban B, 11.628. Karena ada 2 putri yang juga anggota tim olimpiade, kita tidak boleh langsung mengalikan 8 kali 5. Cara tercepatnya, hitung dulu 8 kali 5 kali 18 kali 17 sama dengan 12.240, lalu kurangi kasus rangkap ketika posisi Ketua dan Sekretaris diisi putri olimpiade yang sama, yaitu 2 kali 18 kali 17 sama dengan 612. Sehingga 12.240 dikurangi 612 menghasilkan 11.628.',
        },
      },
      {
        number: 2,
        groupId: 'teks-1',
        topic: 'Peluang Kombinasi & Komplemen',
        difficultyLabel: 'Sangat Tinggi HOTS',
        format: 'single_choice',
        language: 'id',
        prompt:
          'Panitia memilih 4 peserta secara acak untuk menjadi tim presentasi proyek. Peluang bahwa tim tersebut terdiri atas minimal 3 siswa putri sekaligus memuat paling sedikit 1 anggota tim olimpiade adalah ....',
        options: [
          { key: 'A', label: '55/4.845' },
          { key: 'B', label: '492/4.845' },
          { key: 'C', label: '742/4.845' },
          { key: 'D', label: '547/4.845' },
          { key: 'E', label: '562/4.845' },
        ],
        correctKey: 'D',
        irt: { a: 1.55, b: 1.15, c: 0.2 },
        narrationText:
          'Soal nomor 2. Panitia memilih 4 peserta secara acak untuk menjadi tim presentasi proyek. Peluang bahwa tim tersebut terdiri atas minimal 3 siswa putri sekaligus memuat paling sedikit 1 anggota tim olimpiade adalah? A. 55 per 4.845. B. 492 per 4.845. C. 742 per 4.845. D. 547 per 4.845. E. 562 per 4.845.',
        explanation: {
          correctKey: 'D',
          stimulusHighlights: [
            '20 siswa total → 2 putri oli, 6 putri non-oli, 3 putra oli, 9 putra non-oli.',
            'Urutan pemilihan tidak diperhatikan → gunakan kombinasi C(n, r).',
            'Dua syarat sekaligus: (minimal 3 putri) DAN (minimal 1 anggota olimpiade).',
          ],
          conceptSummary:
            'Peluang Majemuk dengan Prinsip Komplemen: untuk menghitung "minimal 1 olimpiade" di dalam setiap komposisi gender, kurangi total komposisi tersebut dengan kasus "0 olimpiade".',
          formalSteps: [
            'Banyak seluruh tim 4 orang (ruang sampel): C(20, 4) = (20 × 19 × 18 × 17) / 24 = 4.845.',
            'Komposisi minimal 3 putri hanya terdiri atas dua kasus: (4 putri, 0 putra) dan (3 putri, 1 putra).',
            'Kasus 1 (4 putri, 0 putra): total C(8, 4) = 70. Yang tanpa olimpiade sama sekali berarti keempatnya putri non-oli: C(6, 4) = 15. Sehingga yang memenuhi = 70 − 15 = 55.',
            'Kasus 2 (3 putri, 1 putra): total C(8, 3) × C(12, 1) = 56 × 12 = 672. Yang tanpa olimpiade sama sekali berarti 3 putri non-oli dan 1 putra non-oli: C(6, 3) × C(9, 1) = 20 × 9 = 180. Sehingga yang memenuhi = 672 − 180 = 492.',
            'Total kejadian menguntungkan = 55 + 492 = 547. Jadi peluangnya = 547/4.845 (sudah paling sederhana karena faktor 4.845 adalah 3, 5, 17, 19 dan tak satu pun membagi 547).',
          ],
          whyCorrect:
            'Menghitung komplemen di masing-masing komposisi gender menghindari duplikasi ketika ada lebih dari 1 anggota olimpiade (misalnya 2 putri oli + 1 putra oli).',
          distractorAnalysis: [
            {
              key: 'A',
              reason: 'Hanya menghitung kasus 4 putri tanpa memasukkan kasus 3 putri 1 putra.',
            },
            {
              key: 'B',
              reason: 'Hanya menghitung kasus 3 putri 1 putra tanpa memasukkan kasus 4 putri.',
            },
            {
              key: 'C',
              reason: 'Menjumlahkan 70 + 672 = 742, yaitu lupa mengecualikan tim yang seluruh anggotanya non-olimpiade.',
            },
            {
              key: 'E',
              reason: 'Hanya mengurangi kasus tanpa olimpiade pada kelompok 3 putri (70 + 492 = 562), padahal kelompok 4 putri juga memiliki 15 susunan non-olimpiade.',
            },
          ],
          fastTrick:
            'Selalu terjemahkan kata "paling sedikit 1 X" menjadi: (Semua) − (Tidak ada X). Bandingkan pembilang C=742, kurangi 15 (4 putri non-oli) dan 180 (3 putri non-oli, 1 putra non-oli) → 742 − 195 = 547.',
          gacorTips:
            'Jika soal SNBT memberikan opsi dengan penyebut sama (4.845), fokuskan 100% energi pada ketepatan pembilang dan jangan buang waktu mengecek penyederhanaan dulu!',
          narrationText:
            'Pembahasan nomor 2. Kunci jawaban D, 547 per 4.845. Total cara memilih 4 dari 20 siswa adalah 4.845. Untuk minimal 3 putri, ada dua kasus. Kasus 4 putri memiliki 70 cara, dikurangi 15 cara tanpa olimpiade tersisa 55. Kasus 3 putri dan 1 putra memiliki 672 cara, dikurangi 180 cara tanpa olimpiade tersisa 492. Jumlahnya 55 tambah 492 sama dengan 547. Jadi peluangnya 547 per 4.845.',
        },
      },
      {
        number: 3,
        groupId: 'teks-1',
        topic: 'Peluang Bersyarat (Conditional Probability)',
        difficultyLabel: 'Tinggi HOTS',
        format: 'single_choice',
        language: 'id',
        prompt:
          'Tiga peserta dipilih secara acak untuk menjadi delegasi lomba debat. Jika diketahui tidak semua delegasi berasal dari jenis kelamin yang sama, peluang bahwa delegasi tersebut memuat tepat 2 siswa putri dan 1 siswa putra adalah ....',
        options: [
          { key: 'A', label: '28/95' },
          { key: 'B', label: '7/18' },
          { key: 'C', label: '11/18' },
          { key: 'D', label: '14/35' },
          { key: 'E', label: '22/95' },
        ],
        correctKey: 'B',
        irt: { a: 1.4, b: 0.75, c: 0.2 },
        narrationText:
          'Soal nomor 3. Tiga peserta dipilih secara acak untuk menjadi delegasi lomba debat. Jika diketahui tidak semua delegasi berasal dari jenis kelamin yang sama, peluang bahwa delegasi tersebut memuat tepat 2 siswa putri dan 1 siswa putra adalah? A. 28 per 95. B. 7 per 18. C. 11 per 18. D. 14 per 35. E. 22 per 95.',
        explanation: {
          correctKey: 'B',
          stimulusHighlights: [
            '12 siswa putra dan 8 siswa putri (total 20).',
            'Kalimat kunci: "Jika diketahui tidak semua delegasi berasal dari jenis kelamin yang sama" → ruang sampel dipersempit!',
          ],
          conceptSummary:
            'Peluang Bersyarat P(A | B) = n(A ∩ B) / n(B). Ruang sampel tidak lagi C(20, 3), melainkan hanya pemilihan 3 orang yang berjenis kelamin campuran.',
          formalSteps: [
            'Hitung total kombinasi 3 orang: C(20, 3) = (20 × 19 × 18) / 6 = 1.140.',
            'Hitung yang sejenis: semua putra C(12, 3) = 220; semua putri C(8, 3) = 56.',
            'Ruang sampel baru n(B) = 1.140 − 220 − 56 = 864.',
            'Kejadian A (tepat 2 putri dan 1 putra): n(A ∩ B) = C(8, 2) × C(12, 1) = 28 × 12 = 336.',
            'P(A | B) = 336 / 864. Bagi pembilang dan penyebut dengan 48 → 7/18.',
          ],
          whyCorrect:
            'Karena syarat "campuran" telah diketahui terjadi, maka kemungkinan 3 putra atau 3 putri dikeluarkan dari penyebut. Di antara 864 tim campuran, 336 tim memuat tepat 2 putri dan 1 putra.',
          distractorAnalysis: [
            {
              key: 'A',
              reason: 'Jebakan terbesar: menghitung 336/1.140 = 28/95 tanpa memperkecil ruang sampel sesuai syarat "jika diketahui".',
            },
            {
              key: 'C',
              reason: 'Itu adalah peluang kebalikannya, yaitu tepat 2 putra dan 1 putri: 528/864 = 11/18.',
            },
            {
              key: 'D',
              reason: 'Kesalahan penyederhanaan pecahan atau menggunakan asumsi perbandingan langsung 8/20.',
            },
            {
              key: 'E',
              reason: 'Salah mengira perbandingan langsung tanpa syarat bersyarat untuk 2 putra 1 putri.',
            },
          ],
          fastTrick:
            'Hanya ada 2 jenis tim campuran untuk 3 orang: (2P, 1L) dan (1P, 2L). Rasio keduanya langsung terlihat: [C(8,2)·12] : [C(12,2)·8] = 336 : 528 = 7 : 11. Maka peluang (2P, 1L) = 7 / (7 + 11) = 7/18!',
          gacorTips:
            'Begitu melihat frasa "Jika diketahui...", langsung coret ruang sampel awal di pikiranmu dan ganti penyebut dengan jumlah kejadian yang diketahui itu!',
          narrationText:
            'Pembahasan nomor 3. Kunci jawaban B, 7 per 18. Karena diketahui tidak semua sejenis, penyebutnya hanya tim campuran: 2 putri 1 putra ditambah 1 putri 2 putra. Banyak 2 putri 1 putra adalah C 8, 2 kali 12 sama dengan 336. Banyak 1 putri 2 putra adalah C 12, 2 kali 8 sama dengan 528. Rasio keduanya 336 banding 528 sama dengan 7 banding 11. Jadi peluangnya 7 dibagi 18.',
        },
      },
      {
        number: 4,
        groupId: 'teks-1',
        topic: 'Peluang Permutasi Terurut',
        difficultyLabel: 'Menengah HOTS',
        format: 'single_choice',
        language: 'id',
        prompt:
          'Dipilih 3 peserta secara acak untuk mengisi tiga jabatan berbeda: Moderator, Notulis, dan Operator. Peluang bahwa Notulis adalah siswa putri non-olimpiade, sementara Moderator dan Operator memiliki jenis kelamin yang berbeda adalah ....',
        options: [
          { key: 'A', label: '7/95' },
          { key: 'B', label: '16/95' },
          { key: 'C', label: '12/95' },
          { key: 'D', label: '4/25' },
          { key: 'E', label: '14/95' },
        ],
        correctKey: 'E',
        irt: { a: 1.25, b: 0.25, c: 0.2 },
        narrationText:
          'Soal nomor 4. Dipilih 3 peserta secara acak untuk mengisi tiga jabatan berbeda: Moderator, Notulis, dan Operator. Peluang bahwa Notulis adalah siswa putri non-olimpiade, sementara Moderator dan Operator memiliki jenis kelamin yang berbeda adalah? A. 7 per 95. B. 16 per 95. C. 12 per 95. D. 4 per 25. E. 14 per 95.',
        explanation: {
          correctKey: 'E',
          stimulusHighlights: [
            'Total siswa = 20 (12 putra, 8 putri).',
            'Jumlah putri non-olimpiade = 6 siswa.',
            'Jabatan bersifat berbeda → urutan (Moderator, Operator) ikut diperhitungkan!',
          ],
          conceptSummary:
            'Peluang pada Permutasi Tanpa Pengembalian: P(kejadian) = (susunan terurut yang memenuhi) / P(20, 3).',
          formalSteps: [
            'Banyak seluruh susunan 3 jabatan berbeda: P(20, 3) = 20 × 19 × 18 = 6.840.',
            'Isi jabatan bersyarat paling ketat terlebih dahulu: Notulis (putri non-olimpiade) = 6 pilihan.',
            'Setelah 1 putri terpilih, tersisa 12 putra dan 7 putri (total 19 siswa).',
            'Moderator dan Operator berbeda jenis kelamin memiliki 2 urutan:',
            '• (Moderator putra, Operator putri) = 12 × 7 = 84 cara.',
            '• (Moderator putri, Operator putra) = 7 × 12 = 84 cara.',
            'Total cara menguntungkan = 6 × (84 + 84) = 6 × 168 = 1.008.',
            'Peluang = 1.008 / 6.840 = 14 / 95 (bagi keduanya dengan 72).',
          ],
          whyCorrect:
            'Satu siswa putri sudah diambil untuk posisi Notulis sehingga tersisa 7 putri untuk pasangan Moderator–Operator, dan kedua urutan (L-P maupun P-L) wajib dihitung.',
          distractorAnalysis: [
            {
              key: 'A',
              reason: 'Lupa mengalikan 2 untuk pertukaran posisi Moderator dan Operator (hanya menghitung 6 × 84 / 6.840).',
            },
            {
              key: 'B',
              reason: 'Lupa mengurangi jumlah siswa putri dari 8 menjadi 7 setelah Notulis terpilih (6 × 2 × 12 × 8 / 6.840).',
            },
            {
              key: 'C',
              reason: 'Salah memakai jumlah putri secara acak atau tertukar angka 6 dengan 5.',
            },
            {
              key: 'D',
              reason: 'Menggunakan asumsi dengan pengembalian (independent draws) sehingga mengabaikan penurunan penyebut 20, 19, 18.',
            },
          ],
          fastTrick:
            'Hitung langsung berantai! Peluang Notulis putri non-oli = 6/20. Setelah itu tersisa 19 orang (12 putra, 7 putri): peluang dua orang berikutnya beda gender = 2 × (12/19) × (7/18) = 168/342. Kalikan: (6/20) × (168/342) = 14/95!',
          gacorTips:
            'Pada soal "A dan B berjenis kelamin berbeda" untuk dua jabatan berbeda, selalu beri tanda × 2 besar di kertas coretan agar tidak pernah lupa menukar posisi!',
          narrationText:
            'Pembahasan nomor 4. Kunci jawaban E, 14 per 95. Isi Notulis dulu dengan 6 pilihan putri non-olimpiade, sehingga peluangnya 6 per 20. Tersisa 12 putra dan 7 putri. Untuk Moderator dan Operator berbeda jenis kelamin ada 2 urutan, yaitu 2 kali 12 kali 7 sama dengan 168 dari 19 kali 18 sama dengan 342. Kalikan keduanya sehingga diperoleh 14 per 95.',
        },
      },
    ],
  },
  {
    id: 'teks-2',
    code: 'TEKS 2',
    title: 'Matriks Kode Memori Server 6 × 6',
    topic: 'Barisan & Deret Geometri Eksponensial',
    questionRangeLabel: 'Soal 5–8',
    language: 'id',
    paragraphs: [
      'Sebuah panel penyimpanan memori server divisualisasikan sebagai kertas berpetak berukuran 6 × 6. Setiap petak diisi sebuah bilangan dari kiri ke kanan mulai baris ke-1 hingga baris ke-6.',
      'Pada baris pertama, petak ke-1 (paling kiri) ditulis bilangan 3, petak ke-2 ditulis 6, petak ke-3 ditulis 12, petak ke-4 ditulis 24, dan seterusnya mengikuti pola perkalian 2 hingga petak ke-6 yang bernilai 96. Baris kedua melanjutkan pola baris pertama dimulai dari bilangan 192 pada petak ke-1 baris ke-2, dan pola ini berlanjut terus tanpa terputus sampai baris ke-6.',
    ],
    visualType: 'none',
    narrationText:
      'Teks dua. Matriks Kode Memori Server 6 kali 6. Sebuah panel penyimpanan memori server divisualisasikan sebagai kertas berpetak berukuran 6 kali 6. Setiap petak diisi sebuah bilangan dari kiri ke kanan mulai baris ke-1 hingga baris ke-6. Pada baris pertama, petak ke-1 ditulis bilangan 3, petak ke-2 ditulis 6, petak ke-3 ditulis 12, petak ke-4 ditulis 24, dan seterusnya mengikuti pola perkalian 2 hingga petak ke-6 bernilai 96. Baris kedua melanjutkan pola baris pertama dimulai dari bilangan 192 pada petak ke-1 baris ke-2, dan pola berlanjut sampai baris ke-6.',
    headerMotivation: 'Pangkat dua bukan musuhmu — salah hitung selisih indeks lah yang diam-diam menjebak!',
    footerMotivation: 'Jangan percaya firasat saat menghadapi eksponen. Uji dengan r = 1 dan r = 2!',
    questions: [
      {
        number: 5,
        groupId: 'teks-2',
        topic: 'Pemodelan Rumus Suku Umum',
        difficultyLabel: 'Tinggi HOTS',
        format: 'single_choice',
        language: 'id',
        prompt:
          'Jika Pᵣ menyatakan jumlah bilangan pada petak ke-1 dan petak ke-3 pada baris ke-r, maka rumus umum Pᵣ adalah ....',
        options: [
          { key: 'A', label: '15 · 2^(6r − 6), untuk r = 1, 2, …, 6' },
          { key: 'B', label: '15 · 2^(6r − 7), untuk r = 1, 2, …, 6' },
          { key: 'C', label: '15 · 2^(6r − 1), untuk r = 1, 2, …, 6' },
          { key: 'D', label: '9 · 2^(6r − 5), untuk r = 1, 2, …, 6' },
          { key: 'E', label: '3 · 2^(6r − 2), untuk r = 1, 2, …, 6' },
        ],
        correctKey: 'A',
        irt: { a: 1.4, b: 0.65, c: 0.2 },
        narrationText:
          'Soal nomor 5. Jika P r menyatakan jumlah bilangan pada petak ke-1 dan petak ke-3 pada baris ke-r, maka rumus umum P r adalah? A. 15 dikali 2 pangkat 6 r kurang 6. B. 15 dikali 2 pangkat 6 r kurang 7. C. 15 dikali 2 pangkat 6 r kurang 1. D. 9 dikali 2 pangkat 6 r kurang 5. E. 3 dikali 2 pangkat 6 r kurang 2.',
        explanation: {
          correctKey: 'A',
          stimulusHighlights: [
            'Ukuran matriks = 6 kolom per baris, suku pertama a₁,₁ = 3, rasio = 2.',
            'Nomor urut global petak baris ke-r kolom ke-k adalah i = 6(r − 1) + k.',
          ],
          conceptSummary:
            'Indeks Linearisasi Matriks ke Barisan Geometri: aᵣ,ₖ = 3 · 2^(6(r − 1) + k − 1) = 3 · 2^(6r + k − 7).',
          formalSteps: [
            'Tentukan suku petak ke-1 baris ke-r (k = 1): aᵣ,₁ = 3 · 2^(6r + 1 − 7) = 3 · 2^(6r − 6).',
            'Tentukan suku petak ke-3 baris ke-r (k = 3): aᵣ,₃ = 3 · 2^(6r + 3 − 7) = 3 · 2^(6r − 4).',
            'Faktorkan keluar 3 · 2^(6r − 6): Pᵣ = 3 · 2^(6r − 6) · (1 + 2²) = 3 · 2^(6r − 6) · 5 = 15 · 2^(6r − 6).',
            'Uji r = 1: P₁ = 15 · 2⁰ = 15. Cocok dengan 3 + 12 = 15. Uji r = 2: P₂ = 15 · 2⁶ = 960. Cocok dengan 192 + 768 = 960.',
          ],
          whyCorrect:
            'Hanya opsi A yang menghasilkan P₁ = 15 dan P₂ = 960 sesuai data langsung dari baris pertama dan kedua.',
          distractorAnalysis: [
            {
              key: 'B',
              reason: 'Salah mengurangkan indeks awal sehingga P₁ menjadi 15 · 2⁻¹ = 7,5.',
            },
            {
              key: 'C',
              reason: 'Salah menyusun formula baris 6(r−1) tanpa mengurangi 1 saat substitusi ke rumus suku ke-n.',
            },
            {
              key: 'D',
              reason: 'Koefisien 9 muncul bila siswa keliru menjumlahkan petak ke-1 dan petak ke-2 (1 + 2 = 3, sehingga 3 × 3 = 9).',
            },
            {
              key: 'E',
              reason: 'Bukan hasil penjumlahan dua petak, melainkan hanya menggandakan faktor 2.',
            },
          ],
          fastTrick:
            'Substitusi balik r = 1! Di soal, petak ke-1 + petak ke-3 baris pertama = 3 + 12 = 15. Langsung uji opsi dengan r = 1: hanya A yang tepat bernilai 15!',
          gacorTips:
            'Setiap soal SNBT yang menanyakan rumus umum barisan, JANGAN selalu menurunkan dari nol — langsung tes nilai n = 1 dan n = 2 ke semua opsi. Dalam 10 detik biasanya tinggal 1 jawaban!',
          narrationText:
            'Pembahasan nomor 5. Kunci jawaban A. Cara paling cepat adalah substitusi r sama dengan 1. Pada baris pertama, petak ke-1 adalah 3 dan petak ke-3 adalah 12, sehingga jumlahnya 15. Saat r sama dengan 1, hanya opsi A yang menghasilkan 15 dikali 2 pangkat 0 sama dengan 15. Uji r sama dengan 2 pun tepat 960.',
        },
      },
      {
        number: 6,
        groupId: 'teks-2',
        topic: 'Evaluasi Pernyataan Kompleks (Tabel Ya/Tidak)',
        difficultyLabel: 'Tinggi HOTS',
        format: 'complex_table_choice',
        language: 'id',
        prompt:
          'Pilihlah jawaban pada kolom Ya atau Tidak untuk setiap pernyataan berikut, kemudian pastikan sesuai dengan kombinasi pilihan A sampai E:',
        statements: [
          {
            id: 1,
            text: 'Bilangan pada petak ke-4 baris ke-2 adalah 1.536.',
            correct: true,
          },
          {
            id: 2,
            text: 'Jumlah bilangan pada petak ke-1 sampai petak ke-5 di baris pertama adalah 96.',
            correct: false,
          },
          {
            id: 3,
            text: 'Rasio antara bilangan pada petak ke-6 baris ke-6 dan bilangan pada petak ke-1 baris ke-2 adalah 2²⁹.',
            correct: true,
          },
        ],
        statementComboMap: {
          A: [true, true, false],
          B: [true, false, false],
          C: [true, false, true],
          D: [false, true, true],
          E: [false, false, true],
        },
        options: [
          { key: 'A', label: 'Ya – Ya – Tidak' },
          { key: 'B', label: 'Ya – Tidak – Tidak' },
          { key: 'C', label: 'Ya – Tidak – Ya' },
          { key: 'D', label: 'Tidak – Ya – Ya' },
          { key: 'E', label: 'Tidak – Tidak – Ya' },
        ],
        correctKey: 'C',
        irt: { a: 1.45, b: 0.85, c: 0.2 },
        narrationText:
          'Soal nomor 6. Tentukan Ya atau Tidak untuk tiga pernyataan berikut. Pernyataan 1: Bilangan pada petak ke-4 baris ke-2 adalah 1.536. Pernyataan 2: Jumlah bilangan pada petak ke-1 sampai petak ke-5 di baris pertama adalah 96. Pernyataan 3: Rasio antara bilangan pada petak ke-6 baris ke-6 dan bilangan pada petak ke-1 baris ke-2 adalah 2 pangkat 29. Pilihan A: Ya, Ya, Tidak. B: Ya, Tidak, Tidak. C: Ya, Tidak, Ya. D: Tidak, Ya, Ya. E: Tidak, Tidak, Ya.',
        explanation: {
          correctKey: 'C',
          stimulusHighlights: [
            'Baris ke-2 dimulai dari a₂,₁ = 192 = 3 · 2⁶.',
            'Baris ke-1 adalah 3, 6, 12, 24, 48, 96.',
            'Petak paling akhir matriks (baris 6, kolom 6) adalah suku ke-36.',
          ],
          conceptSummary:
            'Suku ke-n Barisan Geometri (aᵣ,ₖ = 3 · 2^(6r+k−7)), Jumlah Deret Geometri, dan Sifat Pembagian Eksponen.',
          formalSteps: [
            'Pernyataan 1 (Ya): a₂,₄ = 3 · 2^(6·2 + 4 − 7) = 3 · 2⁹ = 3 × 512 = 1.536. Atau lanjut dari baris 2: 192 → 384 → 768 → 1.536.',
            'Pernyataan 2 (Tidak): S₅ = 3 + 6 + 12 + 24 + 48 = 93 (atau 3(2⁵ − 1) = 3 × 31 = 93), BUKAN 96 (96 adalah nilai petak ke-6 saja).',
            'Pernyataan 3 (Ya): a₆,₆ = 3 · 2³⁵ dan a₂,₁ = 3 · 2⁶. Rasio = (3 · 2³⁵) / (3 · 2⁶) = 2^(35−6) = 2²⁹.',
          ],
          whyCorrect:
            'Kombinasi kebenaran pernyataan secara berurutan adalah Ya – Tidak – Ya (opsi C).',
          distractorAnalysis: [
            {
              key: 'A',
              reason: 'Keliru menyangka jumlah 5 suku pertama baris ke-1 sama dengan suku ke-6 (terkecoh pola 1+2+4+8+16 = 31).',
            },
            {
              key: 'B',
              reason: 'Keliru menghitung selisih pangkat (35 − 6) pada pernyataan 3.',
            },
            {
              key: 'D',
              reason: 'Salah pada pernyataan 1 dan 2 sekaligus.',
            },
            {
              key: 'E',
              reason: 'Salah pada pernyataan 1 ketika menghitung suku ke-4 baris kedua.',
            },
          ],
          fastTrick:
            'Di deret 1, 2, 4, 8, ... berlaku jumlah n suku pertama selalu sama dengan (suku berikutnya − 1). Jadi untuk 3 × (1 + 2 + 4 + 8 + 16), hasilnya 3 × (32 − 1) = 96 − 3 = 93, pasti kurang dari 96!',
          gacorTips:
            'Di tabel Ya/Tidak, cukup cek satu pernyataan yang paling gampang dulu untuk mengeliminasi 2–3 opsi sekaligus. Ini menghemat banyak waktu UTBK.',
          narrationText:
            'Pembahasan nomor 6. Kunci jawaban C, yaitu Ya, Tidak, Ya. Pernyataan 1 bernilai Ya karena baris kedua berturut-turut 192, 384, 768, lalu 1.536. Pernyataan 2 bernilai Tidak karena 3 tambah 6 tambah 12 tambah 24 tambah 48 sama dengan 93, bukan 96. Pernyataan 3 bernilai Ya karena 3 kali 2 pangkat 35 dibagi 3 kali 2 pangkat 6 sama dengan 2 pangkat 29.',
        },
      },
      {
        number: 7,
        groupId: 'teks-2',
        topic: 'Operasi Eksponen Antar-Baris',
        difficultyLabel: 'Tinggi HOTS',
        format: 'single_choice',
        language: 'id',
        prompt:
          'Jika aᵣ,ₖ menyatakan bilangan pada baris ke-r petak ke-k, maka nilai dari (a₄,₂ + a₄,₁) / a₂,₅ adalah ....',
        options: [
          { key: 'A', label: '256' },
          { key: 'B', label: '512' },
          { key: 'C', label: '1.024' },
          { key: 'D', label: '1.536' },
          { key: 'E', label: '768' },
        ],
        correctKey: 'E',
        irt: { a: 1.35, b: 0.9, c: 0.2 },
        narrationText:
          'Soal nomor 7. Jika a r koma k menyatakan bilangan pada baris ke-r petak ke-k, maka nilai dari jumlah a 4 koma 2 dan a 4 koma 1 dibagi a 2 koma 5 adalah? A. 256. B. 512. C. 1.024. D. 1.536. E. 768.',
        explanation: {
          correctKey: 'E',
          stimulusHighlights: [
            'Rumus umum: aᵣ,ₖ = 3 · 2^(6r + k − 7).',
            'Tidak perlu menghitung nilai absolut tiap suku yang besar — gunakan sifat faktorisasi pangkat 2!',
          ],
          conceptSummary:
            'Aljabar Eksponen: memfaktorkan pangkat terkecil pada pembilang sebelum membagi dengan penyebut.',
          formalSteps: [
            'a₄,₁ = 3 · 2^(24 + 1 − 7) = 3 · 2¹⁸.',
            'a₄,₂ = 3 · 2^(24 + 2 − 7) = 3 · 2¹⁹ = 2 · (3 · 2¹⁸).',
            'Pembilang: a₄,₂ + a₄,₁ = (2 + 1) · 3 · 2¹⁸ = 3 · (3 · 2¹⁸) = 9 · 2¹⁸.',
            'Penyebut: a₂,₅ = 3 · 2^(12 + 5 − 7) = 3 · 2¹⁰.',
            'Hasil bagi = (9 · 2¹⁸) / (3 · 2¹⁰) = 3 · 2⁸ = 3 × 256 = 768.',
          ],
          whyCorrect:
            'Faktor (a₄,₂ + a₄,₁) / a₄,₁ selalu bernilai 3 karena suku berikutnya adalah dua kali suku sebelumnya. Rasio a₄,₁ / a₂,₅ adalah selisih jarak petak yaitu 2^(19 − 11) = 2⁸ = 256.',
          distractorAnalysis: [
            {
              key: 'A',
              reason: 'Lupa koefisien faktor 3 dari penjumlahan (a₄,₂ + a₄,₁ = 3 · a₄,₁); hanya menghitung 2⁸ = 256.',
            },
            {
              key: 'B',
              reason: 'Salah mengira a₄,₂ + a₄,₁ = 2 · a₄,₁ atau menghitung 2⁹ = 512.',
            },
            {
              key: 'C',
              reason: 'Salah menghitung selisih indeks menjadi 2¹⁰ = 1.024.',
            },
            {
              key: 'D',
              reason: 'Salah menjumlahkan pangkat atau mengalikan dua kali lipat dari jawaban benar (2 × 768 = 1.536).',
            },
          ],
          fastTrick:
            'Hitung selisih nomor urut petak! a₄,₁ adalah petak ke-(3×6+1) = 19. a₂,₅ adalah petak ke-(1×6+5) = 11. Jaraknya 8 petak → 2⁸ = 256. Karena ditambah suku tepat di kanannya (2× lipat), kalikan (1+2) = 3 → 3 × 256 = 768!',
          gacorTips:
            'Di soal pembagian eksponen berpola, buang faktor awal (angka 3) sedini mungkin di pembilang dan penyebut. Yang tersisa cuma lompatan posisi!',
          narrationText:
            'Pembahasan nomor 7. Kunci jawaban E, 768. Perhatikan posisi petak: a 4 koma 1 adalah petak ke-19, sedangkan a 2 koma 5 adalah petak ke-11. Selisihnya 8 langkah sehingga rasionya 2 pangkat 8 yaitu 256. Karena pembilang menjumlahkan suku ke-19 dan suku ke-20 yang bernilai 2 kali lipatnya, hasilnya dikali 3. Jadi 3 dikali 256 sama dengan 768.',
        },
      },
      {
        number: 8,
        groupId: 'teks-2',
        topic: 'Deret Geometri Pecahan',
        difficultyLabel: 'Sangat Tinggi HOTS',
        format: 'single_choice',
        language: 'id',
        prompt:
          'Jika setiap bilangan pada petak ke-k di baris pertama (k = 1, 2, …, 6) dibagi dengan 3 · 2^(2k − 2), maka jumlah seluruh bilangan baru pada baris pertama adalah ....',
        options: [
          { key: 'A', label: '63/64' },
          { key: 'B', label: '31/16' },
          { key: 'C', label: '63/32' },
          { key: 'D', label: '127/64' },
          { key: 'E', label: '31/32' },
        ],
        correctKey: 'C',
        irt: { a: 1.5, b: 1.1, c: 0.2 },
        narrationText:
          'Soal nomor 8. Jika setiap bilangan pada petak ke-k di baris pertama untuk k sama dengan 1 sampai 6 dibagi dengan 3 dikali 2 pangkat 2 k kurang 2, maka jumlah seluruh bilangan baru pada baris pertama adalah? A. 63 per 64. B. 31 per 16. C. 63 per 32. D. 127 per 64. E. 31 per 32.',
        explanation: {
          correctKey: 'C',
          stimulusHighlights: [
            'Baris pertama terdiri atas tepat 6 petak (k = 1 hingga 6).',
            'Bilangan asli baris pertama: a₁,ₖ = 3 · 2^(k − 1).',
          ],
          conceptSummary:
            'Penyederhanaan Suku Barisan Eksponen menjadi Deret Geometri Rasio r = 1/2 dan Rumus Sₙ = a(1 − rⁿ) / (1 − r).',
          formalSteps: [
            'Sederhanakan suku baru bₖ: bₖ = [3 · 2^(k − 1)] / [3 · 2^(2k − 2)] = 2^((k − 1) − (2k − 2)) = 2^(1 − k) = (1/2)^(k − 1).',
            'Tuliskan 6 sukunya: 1, 1/2, 1/4, 1/8, 1/16, 1/32.',
            'Hitung jumlahnya: S₆ = (32 + 16 + 8 + 4 + 2 + 1) / 32 = 63/32.',
            'Cek dengan rumus geometri: S₆ = 1 · (1 − (1/2)⁶) / (1 − 1/2) = (63/64) / (1/2) = 63/32.',
          ],
          whyCorrect:
            'Angka 3 saling menghilangkan dan pangkat menjadi 1 − k, menghasilkan deret pecahan dengan suku pertama 1 dan penyebut terbesar 2⁵ = 32.',
          distractorAnalysis: [
            {
              key: 'A',
              reason: 'Lupa membagi (1 − r) = 1/2 pada rumus deret geometri sehingga berhenti di 63/64.',
            },
            {
              key: 'B',
              reason: 'Hanya menjumlahkan 5 suku pertama (k = 1 sampai 5) yaitu 31/16.',
            },
            {
              key: 'D',
              reason: 'Menjumlahkan hingga 7 suku pertama (termasuk 1/64) sehingga menghasilkan 127/64.',
            },
            {
              key: 'E',
              reason: 'Salah memakai suku awal 1/2 dan hanya 5 suku.',
            },
          ],
          fastTrick:
            'Jumlah dari 1 + 1/2 + 1/4 + ... + 1/2ⁿ selalu sama dengan 2 − (1/2ⁿ). Untuk 6 suku (n = 5): langsung 2 − 1/32 = 63/32!',
          gacorTips:
            'Hafalkan pola emas ini: 1 + 1/2 + 1/4 + ... selalu mendekati 2, dan kekurangannya persis sama dengan suku terakhirnya!',
          narrationText:
            'Pembahasan nomor 8. Kunci jawaban C, 63 per 32. Bilangan asli 3 kali 2 pangkat k kurang 1 dibagi 3 kali 2 pangkat 2 k kurang 2 menyisakan 2 pangkat 1 kurang k, yaitu deret 1 tambah setengah tambah seperempat sampai sepertiga puluh dua. Jumlahnya selalu 2 dikurangi suku terakhir, jadi 2 kurang 1 per 32 sama dengan 63 per 32.',
        },
      },
    ],
  },
  {
    id: 'teks-3',
    code: 'TEKS 3',
    title: 'Proyeksi Bayangan Lampu Sorot Dinding',
    topic: 'Geometri Kesebangunan & Proyeksi',
    questionRangeLabel: 'Soal 9–12',
    language: 'id',
    paragraphs: [
      'Di sebuah studio desain, sebuah lampu sorot titik L dipasang pada dinding vertikal pada ketinggian 4,8 m di atas permukaan lantai datar. Sebuah meja berbentuk segitiga ABC diletakkan secara mendatar tepat di bawah lampu dengan sisi AB menempel pada dinding. Panjang sisi AB adalah 1,2 m, sedangkan bayangannya pada lantai, yaitu A′B′, memiliki panjang 2,0 m.',
      'Di hadapan dinding tersebut, berdiri sebuah tumpuan patung tegak lurus lantai setinggi 0,8 m pada jarak 2,4 m dari dinding. Seluruh sinar dianggap merambat lurus dari titik lampu L.',
    ],
    visualType: 'geometry_shadow',
    visualCaption:
      'Skema proyeksi lampu sorot L (tinggi 4,8 m), meja segitiga ABC (AB = 1,2 m; bayangan A′B′ = 2,0 m), dan tumpuan patung (jarak 2,4 m; tinggi 0,8 m). Diagram tidak berskala mutlak.',
    narrationText:
      'Teks tiga. Proyeksi Bayangan Lampu Sorot Dinding. Di sebuah studio desain, sebuah lampu sorot titik L dipasang pada dinding vertikal pada ketinggian 4,8 meter di atas lantai datar. Sebuah meja segitiga ABC diletakkan mendatar tepat di bawah lampu dengan sisi AB menempel pada dinding. Panjang sisi AB adalah 1,2 meter, sedangkan bayangannya di lantai A aksen B aksen memiliki panjang 2,0 meter. Di depan dinding terdapat tumpuan patung setinggi 0,8 meter pada jarak 2,4 meter dari dinding. Diagram skematis ditampilkan tanpa menunjukkan jawaban akhir.',
    headerMotivation: 'Kalau gambar geometri bikin pusing, ingat: dua garis sejajar selalu melahirkan kesebangunan!',
    footerMotivation: 'Skala panjang itu k, skala luas itu k kuadrat. Jangan sampai tertukar di garis finis!',
    questions: [
      {
        number: 9,
        groupId: 'teks-3',
        topic: 'Kesebangunan Segitiga Proyeksi',
        difficultyLabel: 'Menengah HOTS',
        format: 'single_choice',
        language: 'id',
        prompt: 'Berdasarkan konfigurasi proyeksi lampu tersebut, tinggi meja segitiga ABC dari permukaan lantai adalah ....',
        options: [
          { key: 'A', label: '1,60 m' },
          { key: 'B', label: '1,80 m' },
          { key: 'C', label: '1,92 m' },
          { key: 'D', label: '2,40 m' },
          { key: 'E', label: '2,88 m' },
        ],
        correctKey: 'C',
        irt: { a: 1.25, b: 0.1, c: 0.2 },
        narrationText:
          'Soal nomor 9. Berdasarkan konfigurasi proyeksi lampu tersebut, tinggi meja segitiga ABC dari permukaan lantai adalah? A. 1,60 meter. B. 1,80 meter. C. 1,92 meter. D. 2,40 meter. E. 2,88 meter.',
        explanation: {
          correctKey: 'C',
          stimulusHighlights: [
            'Tinggi lampu dari lantai H = 4,8 m.',
            'Panjang sisi asli AB = 1,2 m, bayangan A′B′ = 2,0 m.',
          ],
          conceptSummary:
            'Proyeksi Sentral & Kesebangunan: rasio panjang bayangan terhadap benda sama dengan rasio jarak lampu ke lantai terhadap jarak lampu ke benda.',
          formalSteps: [
            'Misalkan tinggi meja dari lantai adalah h meter. Maka jarak vertikal dari lampu ke meja adalah (4,8 − h) meter.',
            'Dari kesebangunan △LAB ∼ △LA′B′, berlaku perbandingan: A′B′ / AB = H / (H − h).',
            'Substitusi nilai: 2,0 / 1,2 = 4,8 / (4,8 − h).',
            'Sederhanakan kiri menjadi 5/3: 5(4,8 − h) = 3 × 4,8 → 24 − 5h = 14,4 → 5h = 9,6.',
            'Jadi h = 9,6 / 5 = 1,92 meter.',
          ],
          whyCorrect:
            'Pengecekan ulang: jarak lampu ke meja = 4,8 − 1,92 = 2,88 m. Rasio 4,8 / 2,88 = 5/3, tepat sama dengan 2,0 / 1,2 = 5/3.',
          distractorAnalysis: [
            {
              key: 'A',
              reason: 'Salah memakai perbandingan langsung h / 4,8 = 1,2 / 3,6.',
            },
            {
              key: 'B',
              reason: 'Hasil pembulatan atau kesalahan proporsi sederhana.',
            },
            {
              key: 'D',
              reason: 'Mengira bayangan 2 kali lipat benda padahal rasionya 5/3.',
            },
            {
              key: 'E',
              reason: 'Jebakan klasik! 2,88 m adalah jarak meja dari lampu (4,8 − h), bukan tinggi meja dari lantai!',
            },
          ],
          fastTrick:
            'Rasio bayangan : benda = 5 : 3. Artinya selisih bagian (5 − 3 = 2 bagian) adalah tinggi meja dari lantai! Jadi langsung: h = (2/5) × 4,8 = 1,92 m!',
          gacorTips:
            'Ingat rumus super cepat lampu sorot: Tinggi benda = [(Bayangan − Benda) / Bayangan] × Tinggi Lampu. Tidak perlu repot memindah ruas!',
          narrationText:
            'Pembahasan nomor 9. Kunci jawaban C, 1,92 meter. Perbandingan bayangan terhadap benda adalah 2,0 banding 1,2 sama dengan 5 banding 3. Selisihnya 2 bagian dari 5 bagian total tinggi lampu. Maka tinggi meja adalah 2 per 5 dikali 4,8 sama dengan 1,92 meter. Hati-hati, 2,88 meter adalah jarak dari lampu ke meja, bukan dari lantai.',
        },
      },
      {
        number: 10,
        groupId: 'teks-3',
        topic: 'Rasio Luas Bangun Sebangun',
        difficultyLabel: 'Tinggi HOTS',
        format: 'single_choice',
        language: 'id',
        prompt:
          'Jika luas permukaan meja segitiga ABC adalah 0,72 m², maka selisih antara luas bayangan meja (A′B′C′) di lantai dan luas meja sebenarnya adalah ....',
        options: [
          { key: 'A', label: '0,48 m²' },
          { key: 'B', label: '1,20 m²' },
          { key: 'C', label: '1,50 m²' },
          { key: 'D', label: '1,28 m²' },
          { key: 'E', label: '2,00 m²' },
        ],
        correctKey: 'D',
        irt: { a: 1.4, b: 0.65, c: 0.2 },
        narrationText:
          'Soal nomor 10. Jika luas permukaan meja segitiga ABC adalah 0,72 meter persegi, maka selisih antara luas bayangan meja A aksen B aksen C aksen di lantai dan luas meja sebenarnya adalah? A. 0,48 meter persegi. B. 1,20 meter persegi. C. 1,50 meter persegi. D. 1,28 meter persegi. E. 2,00 meter persegi.',
        explanation: {
          correctKey: 'D',
          stimulusHighlights: [
            'Faktor skala linear dari meja ke bayangan: k = A′B′ / AB = 2,0 / 1,2 = 5/3.',
            'Yang ditanyakan adalah SELISIH luas, bukan luas bayangan saja!',
          ],
          conceptSummary:
            'Penskalaan Dimensi 2D: jika bidang datar sejajar dengan bidang proyeksi dengan faktor skala k, maka L_bayangan = k² · L_asli.',
          formalSteps: [
            'Hitung faktor skala luas: k² = (5/3)² = 25/9.',
            'Hitung luas bayangan: L′ = (25/9) × 0,72 = 25 × 0,08 = 2,00 m².',
            'Hitung selisih luas: ΔL = L′ − L = 2,00 − 0,72 = 1,28 m².',
          ],
          whyCorrect:
            'Karena meja horizontal sejajar dengan lantai datar, seluruh dimensi panjang dan lebar meja sama-sama diperbesar 5/3 kali, sehingga luas membesar 25/9 kali.',
          distractorAnalysis: [
            {
              key: 'A',
              reason: 'Menggunakan faktor skala linear (5/3) untuk luas: 0,72 × (5/3 − 1) = 0,48 m².',
            },
            {
              key: 'B',
              reason: 'Hanya menghitung 0,72 × 5/3 = 1,20 m² (lupa mengkuadratkan k dan lupa mengurangkan).',
            },
            {
              key: 'C',
              reason: 'Kesalahan taksiran atau salah pembagian angka 0,72 dengan 9.',
            },
            {
              key: 'E',
              reason: 'Jebakan sangat umum! 2,00 m² adalah luas bayangan total, padahal soal meminta selisihnya dengan luas meja asli.',
            },
          ],
          fastTrick:
            'Langsung kalikan dengan (k² − 1)! Selisih luas = [(25/9) − 1] × 0,72 = (16/9) × 0,72 = 16 × 0,08 = 1,28 m²!',
          gacorTips:
            'Setiap kali soal geometri menanyakan "selisih", "pertambahan", atau "lebih besar berapa", langsung garis bawahi kata itu agar tidak berhenti di nilai totalnya!',
          narrationText:
            'Pembahasan nomor 10. Kunci jawaban D, 1,28 meter persegi. Faktor skala linearnya 5 per 3, maka faktor skala luasnya 25 per 9. Luas bayangan sama dengan 25 per 9 dikali 0,72 sama dengan 2,00 meter persegi. Karena yang diminta selisih, kurangkan dengan luas asli 0,72 sehingga hasilnya 1,28 meter persegi.',
        },
      },
      {
        number: 11,
        groupId: 'teks-3',
        topic: 'Kinematika & Proyeksi Gerak',
        difficultyLabel: 'Tinggi HOTS',
        format: 'single_choice',
        language: 'id',
        prompt:
          'Sebuah drone mini terbang lurus sejajar dinding dan sejajar lantai pada ketinggian 1,8 m dari lantai. Jika bayangan drone di lantai menempuh jarak 6,4 m dalam waktu 8 detik, jarak sebenarnya yang ditempuh drone dalam waktu 12 detik adalah ....',
        options: [
          { key: 'A', label: '3,6 m' },
          { key: 'B', label: '4,0 m' },
          { key: 'C', label: '9,6 m' },
          { key: 'D', label: '15,36 m' },
          { key: 'E', label: '6,0 m' },
        ],
        correctKey: 'E',
        irt: { a: 1.45, b: 0.95, c: 0.2 },
        narrationText:
          'Soal nomor 11. Sebuah drone mini terbang lurus sejajar dinding dan sejajar lantai pada ketinggian 1,8 meter dari lantai. Jika bayangan drone di lantai menempuh jarak 6,4 meter dalam waktu 8 detik, jarak sebenarnya yang ditempuh drone dalam waktu 12 detik adalah? A. 3,6 meter. B. 4,0 meter. C. 9,6 meter. D. 15,36 meter. E. 6,0 meter.',
        explanation: {
          correctKey: 'E',
          stimulusHighlights: [
            'Tinggi lampu H = 4,8 m, tinggi terbang drone h_d = 1,8 m.',
            'Perhatikan dua interval waktu yang BERBEDA: bayangan diukur 8 detik, drone ditanyakan untuk 12 detik!',
          ],
          conceptSummary:
            'Kesebangunan Lintasan Gerak Lurus Beraturan (GLB): s_bayangan / s_drone = H / (H − h_d).',
          formalSteps: [
            'Hitung jarak vertikal lampu ke lintasan drone: H − h_d = 4,8 − 1,8 = 3,0 m.',
            'Faktor pembesaran lintasan bayangan: k_d = 4,8 / 3,0 = 8/5 = 1,6.',
            'Kecepatan bayangan: v′ = 6,4 m / 8 detik = 0,8 m/detik.',
            'Kecepatan sebenarnya drone: v = v′ / 1,6 = 0,8 / 1,6 = 0,5 m/detik.',
            'Jarak drone dalam 12 detik: s = 0,5 × 12 = 6,0 m.',
          ],
          whyCorrect:
            'Dalam 8 detik drone menempuh 6,4 / 1,6 = 4,0 m. Dengan kecepatan konstan, dalam 12 detik (1,5 kali lebih lama) drone menempuh 4,0 × 1,5 = 6,0 m.',
          distractorAnalysis: [
            {
              key: 'A',
              reason: 'Salah menggunakan perbandingan tinggi drone terhadap lampu (1,8 / 4,8 × 9,6 = 3,6 m).',
            },
            {
              key: 'B',
              reason: 'Jebakan waktu! 4,0 m adalah jarak drone dalam 8 detik, bukan 12 detik.',
            },
            {
              key: 'C',
              reason: '9,6 m adalah jarak tempuh BAYANGAN dalam 12 detik, bukan drone asli.',
            },
            {
              key: 'D',
              reason: 'Mengalikan jarak bayangan 12 detik dengan 1,6 alih-alih membaginya.',
            },
          ],
          fastTrick:
            'Ubah rasio jarak: s_drone / s_bayangan = (4,8 − 1,8) / 4,8 = 3 / 4,8 = 5/8. Dalam 8 detik: (5/8) × 6,4 = 4,0 m. Jadi tiap 4 detik drone terbang 2 m → dalam 12 detik = 6,0 m!',
          gacorTips:
            'Benda asli yang bergerak sejajar lantai selalu lebih lambat daripada bayangannya. Jadi jawaban akhir pasti lebih kecil dari jarak bayangan pada waktu yang sama!',
          narrationText:
            'Pembahasan nomor 11. Kunci jawaban E, 6,0 meter. Jarak lampu ke drone adalah 4,8 kurang 1,8 sama dengan 3,0 meter, sehingga perbandingan jarak drone terhadap bayangan adalah 3,0 dibagi 4,8 atau 5 per 8. Dalam 8 detik drone menempuh 5 per 8 dikali 6,4 sama dengan 4,0 meter. Karena waktu yang ditanyakan 12 detik, yaitu 1,5 kali lipatnya, jaraknya 4,0 dikali 1,5 sama dengan 6,0 meter.',
        },
      },
      {
        number: 12,
        groupId: 'teks-3',
        topic: 'Geometri Koordinat Sinar & Bayangan',
        difficultyLabel: 'Sangat Tinggi HOTS',
        format: 'single_choice',
        language: 'id',
        prompt:
          'Di atas tumpuan patung (jarak 2,4 m dari dinding, tinggi tumpuan 0,8 m) diletakkan sebuah patung tegak setinggi 1,6 m. Panjang bayangan patung saja (tidak termasuk bayangan tumpuan) yang terbentuk di lantai datar adalah ....',
        options: [
          { key: 'A', label: '0,48 m' },
          { key: 'B', label: '1,92 m' },
          { key: 'C', label: '1,60 m' },
          { key: 'D', label: '2,40 m' },
          { key: 'E', label: '4,80 m' },
        ],
        correctKey: 'B',
        irt: { a: 1.55, b: 1.25, c: 0.2 },
        narrationText:
          'Soal nomor 12. Di atas tumpuan patung yang berjarak 2,4 meter dari dinding dan tinggi tumpuan 0,8 meter diletakkan patung tegak setinggi 1,6 meter. Panjang bayangan patung saja, tidak termasuk bayangan tumpuan, di lantai datar adalah? A. 0,48 meter. B. 1,92 meter. C. 1,60 meter. D. 2,40 meter. E. 4,80 meter.',
        explanation: {
          correctKey: 'B',
          stimulusHighlights: [
            'Koordinat lampu L = (0; 4,8) m.',
            'Alas patung / puncak tumpuan P = (2,4; 0,8) m.',
            'Puncak patung Q = (2,4; 0,8 + 1,6) = (2,4; 2,4) m.',
          ],
          conceptSummary:
            'Geometri Sinar Lurus & Pengurangan Segmen Bayangan pada Lantai: bayangan patung saja = x_puncak − x_alas.',
          formalSteps: [
            'Cari titik jatuh sinar dari L(0; 4,8) melewati alas patung P(2,4; 0,8) ke lantai (y = 0):',
            '4,8 / x_P = (4,8 − 0,8) / 2,4 = 4,0 / 2,4 = 5/3 → x_P = 4,8 × (3/5) = 2,88 m.',
            'Cari titik jatuh sinar dari L(0; 4,8) melewati puncak patung Q(2,4; 2,4) ke lantai (y = 0):',
            '4,8 / x_Q = (4,8 − 2,4) / 2,4 = 2,4 / 2,4 = 1 → x_Q = 4,80 m.',
            'Panjang bayangan patung saja = x_Q − x_P = 4,80 − 2,88 = 1,92 m.',
          ],
          whyCorrect:
            'Bagian lantai dari x = 2,40 m sampai x = 2,88 m adalah bayangan tumpuan (0,48 m). Bayangan patung dimulai di x = 2,88 m dan berakhir di x = 4,80 m.',
          distractorAnalysis: [
            {
              key: 'A',
              reason: '0,48 m adalah panjang bayangan tumpuan saja (2,88 − 2,40).',
            },
            {
              key: 'C',
              reason: '1,60 m adalah tinggi asli patung, bukan panjang bayangannya.',
            },
            {
              key: 'D',
              reason: 'Jebakan sangat kuat! 2,40 m adalah gabungan bayangan tumpuan dan patung (4,80 − 2,40 = 2,40 m).',
            },
            {
              key: 'E',
              reason: '4,80 m adalah jarak total dari dinding ke ujung bayangan puncak patung.',
            },
          ],
          fastTrick:
            'Untuk benda di atas tumpuan, gunakan rumus koordinat: x_jatuh = d × H / (H − y). Di sini d = 2,4 dan H = 4,8. Jadi x_P = 2,4 × 4,8 / 4,0 = 2,88 dan x_Q = 2,4 × 4,8 / 2,4 = 4,80. Selisihnya langsung 1,92 m!',
          gacorTips:
            'Saat benda bertumpuk di atas alas, bayangan total BUKAN bayangan patung. Selalu kurangi dengan ujung bayangan alasnya!',
          narrationText:
            'Pembahasan nomor 12. Kunci jawaban B, 1,92 meter. Sinar melewati puncak tumpuan di ketinggian 0,8 meter jatuh ke lantai pada jarak 2,88 meter dari dinding. Sinar melewati puncak patung di ketinggian 2,4 meter jatuh tepat pada jarak 4,80 meter dari dinding. Maka panjang bayangan patung saja adalah 4,80 dikurangi 2,88 sama dengan 1,92 meter.',
        },
      },
    ],
  },
  {
    id: 'teks-4',
    code: 'TEKS 4',
    title: 'Arus Pasokan dan Penjualan Beras Premium',
    topic: 'Interpretasi Grafik, Stok Kumulatif & Statistika',
    questionRangeLabel: 'Soal 13–16',
    language: 'id',
    paragraphs: [
      'Sebuah distributor bahan pokok mencatat volume pasokan masuk (Pasokan) dan beras premium yang terjual (Terjual) dalam satuan kuintal selama tujuh hari berturut-turut, mulai Senin hingga Minggu. Pada awal hari Senin sebelum pengiriman pertama tiba, stok beras di gudang adalah 0 kuintal.',
      'Data lengkap arus harian pasokan dan penjualan selama satu minggu disajikan pada diagram garis berikut.',
    ],
    visualType: 'dual_line_chart',
    chartData: TEKS_4_CHART_DATA,
    visualCaption:
      'Grafik Pasokan vs Terjual Beras Premium (kuintal). Arahkan kursor atau sentuh titik data untuk melihat angka harian secara akurat.',
    narrationText:
      'Teks empat. Arus Pasokan dan Penjualan Beras Premium. Pada awal hari Senin stok gudang adalah 0 kuintal. Berikut data pasokan dan terjual dalam kuintal setiap hari. Senin: pasokan 10, terjual 7. Selasa: pasokan 14, terjual 9. Rabu: pasokan 8, terjual 11. Kamis: pasokan 12, terjual 13. Jumat: pasokan 10, terjual 8. Sabtu: pasokan 16, terjual 13. Minggu: pasokan 10, terjual 12.',
    headerMotivation: 'Jangan terkecoh puncak tertinggi grafik — stok gudang itu akumulasi, bukan cuma selisih satu hari!',
    footerMotivation: 'Membaca grafik tanpa menghitung selisih kumulatif ibarat berlari marathon tapi lupa arah garis finis.',
    questions: [
      {
        number: 13,
        groupId: 'teks-4',
        topic: 'Stok Kumulatif Harian',
        difficultyLabel: 'Tinggi HOTS',
        format: 'single_choice',
        language: 'id',
        prompt: 'Dari diagram di atas, stok akhir beras premium terbanyak di gudang terjadi pada hari ....',
        options: [
          { key: 'A', label: 'Sabtu' },
          { key: 'B', label: 'Selasa' },
          { key: 'C', label: 'Rabu' },
          { key: 'D', label: 'Senin' },
          { key: 'E', label: 'Minggu' },
        ],
        correctKey: 'A',
        irt: { a: 1.4, b: 0.6, c: 0.2 },
        narrationText:
          'Soal nomor 13. Dari diagram di atas, stok akhir beras premium terbanyak di gudang terjadi pada hari? A. Sabtu. B. Selasa. C. Rabu. D. Senin. E. Minggu.',
        explanation: {
          correctKey: 'A',
          stimulusHighlights: [
            'Stok awal = 0 kuintal. Stok akhir hari ke-n = Stok kemarin + (Pasokan hari ini − Terjual hari ini).',
            'Data (P, T) harian: Sen(10,7), Sel(14,9), Rab(8,11), Kam(12,13), Jum(10,8), Sab(16,13), Min(10,12).',
          ],
          conceptSummary:
            'Deret Akumulasi / Running Total: membedakan laju perubahan harian (Δ = P − T) dengan nilai persediaan kumulatif (S = ∑ Δ).',
          formalSteps: [
            'Senin: Δ = 10 − 7 = +3 → Stok akhir = 3 kuintal.',
            'Selasa: Δ = 14 − 9 = +5 → Stok akhir = 3 + 5 = 8 kuintal.',
            'Rabu: Δ = 8 − 11 = −3 → Stok akhir = 8 − 3 = 5 kuintal.',
            'Kamis: Δ = 12 − 13 = −1 → Stok akhir = 5 − 1 = 4 kuintal.',
            'Jumat: Δ = 10 − 8 = +2 → Stok akhir = 4 + 2 = 6 kuintal.',
            'Sabtu: Δ = 16 − 13 = +3 → Stok akhir = 6 + 3 = 9 kuintal (TERTINGGI).',
            'Minggu: Δ = 10 − 12 = −2 → Stok akhir = 9 − 2 = 7 kuintal.',
          ],
          whyCorrect:
            'Walaupun surplus harian terbesar memang terjadi pada Selasa (+5), stok akhir gudang mencapai puncak tertingginya pada Sabtu sebesar 9 kuintal.',
          distractorAnalysis: [
            {
              key: 'B',
              reason: 'Jebakan klasik nomor satu! Selasa memiliki selisih harian (P − T) terbesar (+5), tetapi stok kumulatifnya 8 kuintal, masih kalah dari Sabtu (9 kuintal).',
            },
            {
              key: 'C',
              reason: 'Pada hari Rabu justru terjadi penurunan stok (−3) sehingga turun menjadi 5 kuintal.',
            },
            {
              key: 'D',
              reason: 'Senin baru memulai akumulasi (3 kuintal).',
            },
            {
              key: 'E',
              reason: 'Pada hari Minggu penjualan melebihi pasokan (−2) sehingga stok akhir turun menjadi 7 kuintal.',
            },
          ],
          fastTrick:
            'Selalu buat baris tabel mini "Δ" dan "S" (Stok) tepat di sebelah grafik pada kertas coretan! Satu kali hitung ini langsung menjawab soal 13, 14, dan 16 sekaligus!',
          gacorTips:
            'Perbedaan antara "surplus harian" dan "stok akhir kumulatif" adalah jebakan favorit pembuat soal Penalaran Matematika SNBT. Waspadai selalu!',
          narrationText:
            'Pembahasan nomor 13. Kunci jawaban A, Sabtu. Jika dihitung stok kumulatif dari Senin hingga Minggu, nilainya berturut-turut: Senin 3, Selasa 8, Rabu 5, Kamis 4, Jumat 6, Sabtu 9, dan Minggu 7 kuintal. Jadi puncak stok terbanyak ada pada hari Sabtu sebesar 9 kuintal, bukan Selasa.',
        },
      },
      {
        number: 14,
        groupId: 'teks-4',
        topic: 'Analisis Pernyataan Grafik (Tabel Ya/Tidak)',
        difficultyLabel: 'Tinggi HOTS',
        format: 'complex_table_choice',
        language: 'id',
        prompt:
          'Pilihlah jawaban pada kolom Ya atau Tidak untuk setiap pernyataan berikut berdasarkan data stok akhir harian gudang:',
        statements: [
          {
            id: 1,
            text: 'Stok akhir beras pada hari Kamis lebih rendah daripada stok akhir pada hari Rabu dan Jumat.',
            correct: true,
          },
          {
            id: 2,
            text: 'Penurunan stok harian terbesar dalam satu minggu terjadi pada hari Kamis.',
            correct: false,
          },
          {
            id: 3,
            text: 'Rata-rata stok akhir harian selama tujuh hari tersebut adalah 6 kuintal.',
            correct: true,
          },
        ],
        statementComboMap: {
          A: [true, true, false],
          B: [true, false, false],
          C: [true, false, true],
          D: [false, true, true],
          E: [false, false, true],
        },
        options: [
          { key: 'A', label: 'Ya – Ya – Tidak' },
          { key: 'B', label: 'Ya – Tidak – Tidak' },
          { key: 'C', label: 'Ya – Tidak – Ya' },
          { key: 'D', label: 'Tidak – Ya – Ya' },
          { key: 'E', label: 'Tidak – Tidak – Ya' },
        ],
        correctKey: 'C',
        irt: { a: 1.35, b: 0.7, c: 0.2 },
        narrationText:
          'Soal nomor 14. Tentukan Ya atau Tidak untuk tiga pernyataan berikut. Pernyataan 1: Stok akhir beras pada hari Kamis lebih rendah daripada stok akhir pada hari Rabu dan Jumat. Pernyataan 2: Penurunan stok harian terbesar dalam satu minggu terjadi pada hari Kamis. Pernyataan 3: Rata-rata stok akhir harian selama tujuh hari tersebut adalah 6 kuintal. Pilihan A: Ya, Ya, Tidak. B: Ya, Tidak, Tidak. C: Ya, Tidak, Ya. D: Tidak, Ya, Ya. E: Tidak, Tidak, Ya.',
        explanation: {
          correctKey: 'C',
          stimulusHighlights: [
            'Stok akhir harian: Sen=3, Sel=8, Rab=5, Kam=4, Jum=6, Sab=9, Min=7.',
            'Perubahan stok (Δ = P − T) bernilai negatif pada: Rabu (−3), Kamis (−1), Minggu (−2).',
          ],
          conceptSummary:
            'Evaluasi Multidimensi Data Runtut Waktu: perbandingan nilai, laju penurunan (gradien), dan rata-rata aritmetika.',
          formalSteps: [
            'Pernyataan 1 (Ya): Stok Kamis = 4 kuintal. Nilai ini lebih rendah dari Rabu (5 kuintal) dan Jumat (6 kuintal).',
            'Pernyataan 2 (Tidak): Penurunan terbesar terjadi pada hari Rabu (−3 kuintal), sedangkan pada hari Kamis hanya turun −1 kuintal (Minggu turun −2 kuintal).',
            'Pernyataan 3 (Ya): Rata-rata = (3 + 8 + 5 + 4 + 6 + 9 + 7) / 7 = 42 / 7 = 6 kuintal.',
          ],
          whyCorrect:
            'Hanya kombinasi Ya – Tidak – Ya (opsi C) yang akurat secara matematis terhadap seluruh seri data.',
          distractorAnalysis: [
            {
              key: 'A',
              reason: 'Terkecoh melihat Kamis sebagai titik stok rendah (4 kuintal) sehingga mengira penurunan terbesarnya terjadi di Kamis.',
            },
            {
              key: 'B',
              reason: 'Salah menjumlahkan stok akhir harian saat mencari rata-rata.',
            },
            {
              key: 'D',
              reason: 'Keliru membandingkan stok Kamis dengan Rabu dan Jumat.',
            },
            {
              key: 'E',
              reason: 'Tidak membaca nilai stok kumulatif hari Kamis dengan tepat.',
            },
          ],
          fastTrick:
            'Untuk mencari penurunan terbesar, cukup cari jarak garis merah (Terjual) di atas garis biru (Pasokan) yang paling lebar: jelas hari Rabu (selisih 3 kotak)!',
          gacorTips:
            'Frasa "penurunan terbesar" melihat besar perubahan (Δ), bukan posisi terendah (minimum). Jangan pernah tertukar antara keduanya!',
          narrationText:
            'Pembahasan nomor 14. Kunci jawaban C, yaitu Ya, Tidak, Ya. Pertama, stok Kamis 4 kuintal memang lebih rendah dari Rabu 5 dan Jumat 6. Kedua, penurunan terbesar terjadi hari Rabu sebesar minus 3 kuintal, bukan Kamis yang hanya minus 1. Ketiga, jumlah stok 42 dibagi 7 tepat sama dengan 6 kuintal.',
        },
      },
      {
        number: 15,
        groupId: 'teks-4',
        topic: 'Aritmetika Sosial & Titik Impas (BEP)',
        difficultyLabel: 'Tinggi HOTS',
        format: 'single_choice',
        language: 'id',
        prompt:
          'Berdasarkan pengalaman distributor, seluruh biaya modal dan operasional dalam seminggu akan tertutup apabila telah terjual minimal 40% dari total pasokan mingguan. Jika harga jual beras premium adalah Rp1.200.000,00 per kuintal, maka keuntungan bersih distributor pada minggu tersebut adalah ....',
        options: [
          { key: 'A', label: 'Rp38,4 juta' },
          { key: 'B', label: 'Rp49,2 juta' },
          { key: 'C', label: 'Rp52,6 juta' },
          { key: 'D', label: 'Rp57,6 juta' },
          { key: 'E', label: 'Rp87,6 juta' },
        ],
        correctKey: 'B',
        irt: { a: 1.3, b: 0.45, c: 0.2 },
        narrationText:
          'Soal nomor 15. Berdasarkan pengalaman distributor, seluruh biaya modal dan operasional dalam seminggu akan tertutup apabila telah terjual minimal 40 persen dari total pasokan mingguan. Jika harga jual beras premium adalah 1.200.000 rupiah per kuintal, maka keuntungan bersih distributor pada minggu tersebut adalah? A. 38,4 juta. B. 49,2 juta. C. 52,6 juta. D. 57,6 juta. E. 87,6 juta.',
        explanation: {
          correctKey: 'B',
          stimulusHighlights: [
            'Total Pasokan (P) = 10 + 14 + 8 + 12 + 10 + 16 + 10 = 80 kuintal.',
            'Total Terjual (T) = 7 + 9 + 11 + 13 + 8 + 13 + 12 = 73 kuintal.',
            'Harga jual = Rp1.200.000/kuintal = Rp1,2 juta/kuintal.',
          ],
          conceptSummary:
            'Analisis Laba & Break-Even Point (BEP): Laba bersih = (Unit Terjual − Unit BEP) × Harga Jual.',
          formalSteps: [
            'Hitung volume titik impas (biaya modal & operasional): 40% × 80 = 32 kuintal.',
            'Hitung sisa volume terjual yang menjadi laba bersih: 73 − 32 = 41 kuintal.',
            'Hitung keuntungan bersih: 41 × Rp1,2 juta = Rp49,2 juta.',
          ],
          whyCorrect:
            'Biaya mingguan setara nilai jual 32 kuintal (Rp38,4 juta), sedangkan omzet penjualan 73 kuintal adalah Rp87,6 juta. Selisihnya tepat Rp49,2 juta.',
          distractorAnalysis: [
            {
              key: 'A',
              reason: '38,4 juta adalah nilai BEP (biaya operasional), bukan keuntungannya.',
            },
            {
              key: 'C',
              reason: 'Salah basis persentase: mengambil 40% dari total terjual (73) alih-alih total pasokan (80).',
            },
            {
              key: 'D',
              reason: 'Mengira seluruh pasokan 80 kuintal habis terjual ((80 − 32) × 1,2 = 57,6 juta).',
            },
            {
              key: 'E',
              reason: '87,6 juta adalah total pendapatan kotor (omzet), lupa dikurangi biaya operasional.',
            },
          ],
          fastTrick:
            'Cukup cek stok akhir (7 kuintal)! Karena pasokan = 80 kuintal, terjual langsung ketahuan = 80 − 7 = 73 kuintal tanpa menjumlahkan 7 titik garis merah! Laba = (73 − 32) × 1,2 = 49,2 juta!',
          gacorTips:
            'Manfaatkan identitas: Total Terjual = Total Pasokan − Stok Akhir. Menghemat waktu sekaligus mengurangi risiko salah penjumlahan!',
          narrationText:
            'Pembahasan nomor 15. Kunci jawaban B, 49,2 juta rupiah. Total pasokan 80 kuintal, sehingga titik impas 40 persennya adalah 32 kuintal. Total beras terjual adalah 80 dikurangi stok akhir 7 yaitu 73 kuintal. Maka margin keuntungan setara 73 dikurangi 32 yaitu 41 kuintal. Kalikan 41 dengan 1,2 juta rupiah menghasilkan 49,2 juta rupiah.',
        },
      },
      {
        number: 16,
        groupId: 'teks-4',
        topic: 'Simpangan Baku & Batas Risiko',
        difficultyLabel: 'Sangat Tinggi HOTS',
        format: 'single_choice',
        language: 'id',
        prompt:
          'Berdasarkan kebijakan manajemen risiko, stok akhir harian dinyatakan aman hanya apabila melebihi rata-rata stok harian ditambah 1/2 simpangan baku populasi (stok > S̄ + ½σ). Hari-hari yang stok akhirnya tergolong aman adalah ....',
        options: [
          { key: 'A', label: 'Selasa dan Sabtu' },
          { key: 'B', label: 'Selasa, Sabtu, dan Minggu' },
          { key: 'C', label: 'Jumat, Sabtu, dan Minggu' },
          { key: 'D', label: 'Senin, Rabu, dan Kamis' },
          { key: 'E', label: 'Rabu, Kamis, dan Minggu' },
        ],
        correctKey: 'A',
        irt: { a: 1.6, b: 1.3, c: 0.2 },
        narrationText:
          'Soal nomor 16. Berdasarkan kebijakan manajemen risiko, stok akhir harian dinyatakan aman hanya apabila melebihi rata-rata stok harian ditambah setengah simpangan baku populasi. Hari-hari yang stok akhirnya tergolong aman adalah? A. Selasa dan Sabtu. B. Selasa, Sabtu, dan Minggu. C. Jumat, Sabtu, dan Minggu. D. Senin, Rabu, dan Kamis. E. Rabu, Kamis, dan Minggu.',
        explanation: {
          correctKey: 'A',
          stimulusHighlights: [
            'Data stok akhir harian: [3, 8, 5, 4, 6, 9, 7] (n = 7).',
            'Rata-rata populasi S̄ = 6 kuintal.',
            'Perhatikan kata batas STRICT: "melebihi" berarti tanda pertidaksamaan ">" (bukan "≥").',
          ],
          conceptSummary:
            'Simpangan Baku Populasi: σ = √[∑(xᵢ − μ)² / n] dan Evaluasi Ambang Batas Ketat.',
          formalSteps: [
            'Hitung simpangan kuadrat terhadap rata-rata S̄ = 6:',
            '• Senin: (3 − 6)² = 9   • Selasa: (8 − 6)² = 4   • Rabu: (5 − 6)² = 1',
            '• Kamis: (4 − 6)² = 4   • Jumat: (6 − 6)² = 0    • Sabtu: (9 − 6)² = 9   • Minggu: (7 − 6)² = 1.',
            'Jumlah kuadrat simpangan = 9 + 4 + 1 + 4 + 0 + 9 + 1 = 28.',
            'Varians populasi σ² = 28 / 7 = 4 → Simpangan baku σ = √4 = 2 kuintal.',
            'Batas aman: S̄ + ½σ = 6 + ½(2) = 7 kuintal.',
            'Cek syarat stok > 7: Selasa (8 > 7, Aman) dan Sabtu (9 > 7, Aman). Minggu bernilai tepat 7 sehingga belum melebihi batas!',
          ],
          whyCorrect:
            'Hanya Selasa (8 kuintal) dan Sabtu (9 kuintal) yang nilainya benar-benar lebih besar dari 7 kuintal.',
          distractorAnalysis: [
            {
              key: 'B',
              reason: 'Jebakan paling halus! Memasukkan Minggu (stok = 7) karena menyamakan kata "melebihi" (>) dengan "minimal" (≥).',
            },
            {
              key: 'C',
              reason: 'Hanya membandingkan dengan rata-rata (≥ 6) tanpa menambahkan ½σ.',
            },
            {
              key: 'D',
              reason: 'Terbalik: itu adalah daftar hari dengan stok terendah (tidak aman).',
            },
            {
              key: 'E',
              reason: 'Daftar hari yang berada di rentang menengah hingga di bawah batas.',
            },
          ],
          fastTrick:
            'Setelah tahu S̄ = 6 dan σ = 2, langsung tandai batas 7. Baca kata kuncinya lagi: "melebihi 7" = wajib ≥ 8! Langsung tereliminasi Minggu (7), tersisa Selasa (8) dan Sabtu (9)!',
          gacorTips:
            'Dalam soal batas statistika SNBT, baca dua kali kata: "melebihi" (>), "kurang dari" (<), "minimal/paling sedikit" (≥), dan "maksimal/tidak lebih dari" (≤). Satu tanda mengubah seluruh jawaban!',
          narrationText:
            'Pembahasan nomor 16. Kunci jawaban A, Selasa dan Sabtu. Rata-rata stok adalah 6 kuintal. Jumlah kuadrat selisihnya 28, dibagi 7 menghasilkan varians 4, sehingga simpangan baku populasi adalah 2 kuintal. Ambang batas adalah 6 tambah setengah kali 2 sama dengan 7 kuintal. Karena syaratnya melebihi 7, hanya Selasa dengan 8 kuintal dan Sabtu dengan 9 kuintal yang aman. Minggu tepat 7 sehingga belum lolos.',
        },
      },
    ],
  },
  {
    id: 'teks-5',
    code: 'TEKS 5',
    title: 'Kawasan Kebun Hidroponik Terpadu',
    topic: 'Geometri Luas, Konversi Satuan & Optimasi Biaya',
    questionRangeLabel: 'Soal 17–20',
    language: 'id',
    paragraphs: [
      'Sebuah lahan agrowisata hidroponik terdiri atas x petak modul kecil berbentuk persegi yang masing-masing berukuran 5 m × 5 m. Seluruh petak dirancang seragam agar memudahkan instalasi pipa nutrisi, saluran drainase, dan perhitungan biaya pemeliharaan.',
    ],
    visualType: 'none',
    narrationText:
      'Teks lima. Kawasan Kebun Hidroponik Terpadu. Sebuah lahan agrowisata hidroponik terdiri atas x petak modul kecil berbentuk persegi yang masing-masing berukuran 5 meter kali 5 meter. Seluruh petak dirancang seragam agar memudahkan instalasi pipa nutrisi, saluran drainase, dan perhitungan biaya pemeliharaan.',
    headerMotivation: 'Ingat hukum pagar & tiang: 16 petak berjejer punya 15 parit di antaranya, bukan 16!',
    footerMotivation: 'Nomor 17–20 adalah sprint terakhir! Jaga fokus, cek nol desimal, dan amankan skor tinggi!',
    questions: [
      {
        number: 17,
        groupId: 'teks-5',
        topic: 'Fungsi & Konversi Satuan Luas',
        difficultyLabel: 'Menengah HOTS',
        format: 'single_choice',
        language: 'id',
        prompt:
          'Jika g adalah fungsi yang menyatakan total luas seluruh petak modul (tanpa saluran air) dalam satuan hektare (ha, di mana 1 ha = 1 hm² = 10.000 m²), maka rumus g(x) adalah ....',
        options: [
          { key: 'A', label: '25x' },
          { key: 'B', label: '0,25x' },
          { key: 'C', label: '0,025x' },
          { key: 'D', label: '0,0025x' },
          { key: 'E', label: '0,00025x' },
        ],
        correctKey: 'D',
        irt: { a: 1.2, b: -0.15, c: 0.2 },
        narrationText:
          'Soal nomor 17. Jika g adalah fungsi yang menyatakan total luas seluruh petak modul dalam satuan hektare, maka rumus g x adalah? A. 25 x. B. 0,25 x. C. 0,025 x. D. 0,0025 x. E. 0,00025 x.',
        explanation: {
          correctKey: 'D',
          stimulusHighlights: [
            'Ukuran 1 petak = 5 m × 5 m = 25 m².',
            '1 hm² = 10⁴ m² = 10.000 m².',
          ],
          conceptSummary:
            'Konversi Satuan Luas Metrik: setiap naik 1 tangga satuan persegi dibagi 100 (m² → dam² → hm² dibagi 10.000).',
          formalSteps: [
            'Luas x petak dalam satuan m² adalah L = 25x m².',
            'Konversi ke hm² (hektare): g(x) = 25x / 10.000 = 0,0025x.',
          ],
          whyCorrect:
            'Menggeser tanda koma 4 digit ke kiri dari 25 menghasilkan 0,0025.',
          distractorAnalysis: [
            {
              key: 'A',
              reason: 'Lupa mengonversi satuan (masih dalam m²).',
            },
            {
              key: 'B',
              reason: 'Hanya membagi 100 (baru sampai satuan dam² atau are).',
            },
            {
              key: 'C',
              reason: 'Hanya menggeser koma 3 digit ke kiri (membagi 1.000).',
            },
            {
              key: 'E',
              reason: 'Berlebihan menggeser koma 5 digit ke kiri (membagi 100.000).',
            },
          ],
          fastTrick:
            'Tulis 25 sebagai 25,0000 lalu geser koma tepat 4 langkah ke kiri: 0,0025. Hitung cepat jumlah angka di belakang koma: wajib 4 digit!',
          gacorTips:
            'Jangan pernah remehkan soal konversi nol desimal! Satu nol yang hilang membuat soal termudah menjadi kehilangan poin paling menyakitkan.',
          narrationText:
            'Pembahasan nomor 17. Kunci jawaban D, 0,0025 x. Satu petak memiliki luas 25 meter persegi. Karena 1 hektare sama dengan 10.000 meter persegi, maka 25 dibagi 10.000 sama dengan 0,0025. Jadi g x sama dengan 0,0025 x.',
        },
      },
      {
        number: 18,
        groupId: 'teks-5',
        topic: 'Tata Letak & Keliling Persegi Panjang',
        difficultyLabel: 'Menengah HOTS',
        format: 'single_choice',
        language: 'id',
        prompt:
          'Apabila kawasan tersebut menampung 48 petak modul yang disusun rapat (tanpa parit) membentuk persegi panjang dengan panjang sisi depan 15 m, maka keliling luar kawasan tersebut adalah ....',
        options: [
          { key: 'A', label: '80 m' },
          { key: 'B', label: '95 m' },
          { key: 'C', label: '160 m' },
          { key: 'D', label: '190 m' },
          { key: 'E', label: '210 m' },
        ],
        correctKey: 'D',
        irt: { a: 1.25, b: 0.2, c: 0.2 },
        narrationText:
          'Soal nomor 18. Apabila kawasan tersebut menampung 48 petak modul yang disusun rapat tanpa parit membentuk persegi panjang dengan panjang sisi depan 15 meter, maka keliling luar kawasan tersebut adalah? A. 80 meter. B. 95 meter. C. 160 meter. D. 190 meter. E. 210 meter.',
        explanation: {
          correctKey: 'D',
          stimulusHighlights: [
            'Total petak = 48 petak, masing-masing 5 m × 5 m.',
            'Sisi depan = 15 m. Yang ditanya adalah KELILING luar, bukan sisi samping!',
          ],
          conceptSummary:
            'Konstruksi Dimensi Persegi Panjang dari Partisi Petak: Luas Total = p × l dan Keliling = 2(p + l).',
          formalSteps: [
            'Banyak petak pada sisi depan = 15 / 5 = 3 petak.',
            'Banyak petak ke arah samping = 48 / 3 = 16 petak.',
            'Panjang sisi samping = 16 × 5 = 80 m.',
            'Keliling luar kawasan = 2 × (15 + 80) = 2 × 95 = 190 m.',
          ],
          whyCorrect:
            'Luas persegi panjang 15 m × 80 m = 1.200 m², tepat sama dengan 48 × 25 m² = 1.200 m². Kelilingnya 2(15 + 80) = 190 m.',
          distractorAnalysis: [
            {
              key: 'A',
              reason: 'Jebakan membaca! 80 m adalah panjang sisi samping saja, belum dihitung keliling.',
            },
            {
              key: 'B',
              reason: '95 m adalah setengah keliling (p + l), lupa dikalikan 2.',
            },
            {
              key: 'C',
              reason: 'Hanya mengalikan sisi samping dengan 2 (2 × 80 = 160 m).',
            },
            {
              key: 'E',
              reason: 'Salah mengira terdapat 18 baris petak ke samping.',
            },
          ],
          fastTrick:
            'Langsung lewat luas total: L = 48 × 25 = 1.200 m². Bagi dengan depan 15 → samping = 1.200 / 15 = 80 m. Keliling = 2(15 + 80) = 190 m!',
          gacorTips:
            'Bila soal menanyakan keliling, langsung tulis K = 2(p + l) sebelum mulai menghitung supaya tidak berhenti di tengah jalan pada nilai l.',
          narrationText:
            'Pembahasan nomor 18. Kunci jawaban D, 190 meter. Sisi depan 15 meter memuat 3 petak, sehingga ke samping terdapat 48 dibagi 3 yaitu 16 petak sepanjang 80 meter. Maka keliling luarnya adalah 2 dikali jumlah 15 dan 80, sama dengan 190 meter.',
        },
      },
      {
        number: 19,
        groupId: 'teks-5',
        topic: 'Pemodelan Geometri & Prinsip Celah (Fencepost)',
        difficultyLabel: 'Tinggi HOTS',
        format: 'single_choice',
        language: 'id',
        prompt:
          'Untuk sistem drainase, di antara setiap dua petak modul yang bersebelahan (baik ke arah lebar depan maupun panjang samping) dibangun parit selebar 0,6 m. Jika disusun 3 baris (arah depan) masing-masing sepanjang 16 petak (arah samping), ukuran luas keseluruhan kawasan beserta parit di dalamnya adalah .... m²',
        options: [
          { key: 'A', label: '16,2 × 89' },
          { key: 'B', label: '16,8 × 89' },
          { key: 'C', label: '16,2 × 89,6' },
          { key: 'D', label: '15,6 × 89,6' },
          { key: 'E', label: '15 × 80' },
        ],
        correctKey: 'A',
        irt: { a: 1.45, b: 0.8, c: 0.2 },
        narrationText:
          'Soal nomor 19. Di antara setiap dua petak modul yang bersebelahan dibangun parit selebar 0,6 meter. Jika disusun 3 baris ke arah depan dan masing-masing 16 petak ke arah samping, ukuran luas keseluruhan kawasan beserta parit di dalamnya adalah? A. 16,2 kali 89. B. 16,8 kali 89. C. 16,2 kali 89,6. D. 15,6 kali 89,6. E. 15 kali 80.',
        explanation: {
          correctKey: 'A',
          stimulusHighlights: [
            'Ukuran 1 petak = 5 m × 5 m; lebar 1 parit = 0,6 m.',
            'Parit hanya ada DI ANTARA petak-petak yang bersebelahan (bukan di pinggir luar).',
          ],
          conceptSummary:
            'Prinsip Celah / Fencepost Problem: n objek yang berjejer memiliki tepat (n − 1) celah di antaranya.',
          formalSteps: [
            'Arah lebar depan (3 petak): banyak parit = 3 − 1 = 2 parit.',
            'Lebar depan total = 3(5) + 2(0,6) = 15 + 1,2 = 16,2 m.',
            'Arah panjang samping (16 petak): banyak parit = 16 − 1 = 15 parit.',
            'Panjang samping total = 16(5) + 15(0,6) = 80 + 9,0 = 89 m.',
            'Luas kawasan beserta seluruh parit = 16,2 × 89 m² (= 1.441,8 m²).',
          ],
          whyCorrect:
            'Kedua dimensi sudah tepat memasukkan jumlah celah (n − 1) ke arah depan (2 celah) dan samping (15 celah).',
          distractorAnalysis: [
            {
              key: 'B',
              reason: 'Salah mengira 3 baris memiliki 3 parit (15 + 1,8 = 16,8 m).',
            },
            {
              key: 'C',
              reason: 'Salah mengira 16 petak memiliki 16 parit (80 + 9,6 = 89,6 m).',
            },
            {
              key: 'D',
              reason: 'Mengurangi satu celah berlebih pada lebar depan dan menambah satu pada panjang samping.',
            },
            {
              key: 'E',
              reason: 'Lupa menghitung parit sama sekali.',
            },
          ],
          fastTrick:
            'Cek 16 × 0,6? Bukan! Ingat 3 jari tanganmu punya 2 celah! Maka 3 baris punya 2 parit (+1,2 m → 16,2 m) dan 16 petak punya 15 parit (+9 m → 89 m)!',
          gacorTips:
            'Bayangkan jari tangan saat menghadapi soal celah, pohon, atau parit: 5 jari = 4 celah. Dijamin tidak pernah terpeleset!',
          narrationText:
            'Pembahasan nomor 19. Kunci jawaban A, 16,2 kali 89. Gunakan prinsip celah: n petak memiliki n kurang 1 parit. Ke arah depan ada 3 petak sehingga terdapat 2 parit: 15 ditambah 1,2 sama dengan 16,2 meter. Ke arah samping ada 16 petak sehingga terdapat 15 parit: 80 ditambah 9 sama dengan 89 meter.',
        },
      },
      {
        number: 20,
        groupId: 'teks-5',
        topic: 'Pemodelan Biaya Tetap & Variabel',
        difficultyLabel: 'Tinggi HOTS',
        format: 'single_choice',
        language: 'id',
        prompt:
          'Biaya instalasi dan pemeliharaan per petak modul dari tahap awal hingga panen adalah Rp850.000,00. Selain itu, terdapat biaya tetap sewa pompa induk dan panel kontrol sebesar Rp2.750.000,00 untuk seluruh kawasan. Jika total anggaran yang dikeluarkan mencapai Rp31.650.000,00, maka luas seluruh petak modul yang aktif ditanami adalah .... m²',
        options: [
          { key: 'A', label: '775 m²' },
          { key: 'B', label: '800 m²' },
          { key: 'C', label: '925 m²' },
          { key: 'D', label: '931 m²' },
          { key: 'E', label: '850 m²' },
        ],
        correctKey: 'E',
        irt: { a: 1.3, b: 0.5, c: 0.2 },
        narrationText:
          'Soal nomor 20. Biaya instalasi dan pemeliharaan per petak modul adalah 850.000 rupiah, ditambah biaya tetap pompa induk sebesar 2.750.000 rupiah. Jika total anggaran mencapai 31.650.000 rupiah, maka luas seluruh petak modul yang aktif ditanami adalah? A. 775 meter persegi. B. 800 meter persegi. C. 925 meter persegi. D. 931 meter persegi. E. 850 meter persegi.',
        explanation: {
          correctKey: 'E',
          stimulusHighlights: [
            'Biaya tetap (Fixed Cost) = Rp2.750.000,00.',
            'Biaya variabel per petak = Rp850.000,00.',
            'Total anggaran = Rp31.650.000,00.',
          ],
          conceptSummary:
            'Persamaan Linear Biaya Total: C(x) = FC + VC · x, lalu konversi banyak petak ke luas (L = 25x).',
          formalSteps: [
            'Susun persamaan: 2.750.000 + 850.000x = 31.650.000.',
            'Kurangkan biaya tetap: 850.000x = 31.650.000 − 2.750.000 = 28.900.000.',
            'Bagi untuk menemukan jumlah petak: x = 28.900.000 / 850.000 = 2.890 / 85 = 34 petak.',
            'Hitung luas seluruh petak modul: L = 34 × 25 m² = 850 m².',
          ],
          whyCorrect:
            'Cek kembali: 34 × Rp850.000 = Rp28.900.000, ditambah biaya tetap Rp2.750.000 tepat sama dengan Rp31.650.000.',
          distractorAnalysis: [
            {
              key: 'A',
              reason: 'Salah mengurangkan biaya tetap sehingga jumlah petak menjadi 31 petak (31 × 25 = 775 m²).',
            },
            {
              key: 'B',
              reason: 'Salah membagi 28.900.000 / 850.000 dan membulatkan ke 32 petak.',
            },
            {
              key: 'C',
              reason: 'Lupa mengurangkan biaya tetap sehingga membagi 31.650 / 850 ≈ 37 petak (37 × 25 = 925 m²).',
            },
            {
              key: 'D',
              reason: 'Mengalikan langsung hasil desimal 37,24 × 25 tanpa mengurangkan biaya tetap.',
            },
          ],
          fastTrick:
            'Hilangkan empat nol di semua angka: 3.165 − 275 = 2.890. Bagi 85: karena 289 = 17², maka 2.890 = 17 × 170 = 34 × 85! Jadi x = 34 dan luas = 34 × 25 = 850 m²!',
          gacorTips:
            'Selalu buang jumlah nol yang sama di kedua ruas saat menghitung uang jutaan rupiah. Otak jauh lebih cepat dan bebas salah ketik nol!',
          narrationText:
            'Pembahasan nomor 20. Kunci jawaban E, 850 meter persegi. Kurangkan dulu total anggaran 31,65 juta dengan biaya tetap 2,75 juta, tersisa 28,9 juta rupiah. Bagi dengan biaya per petak 850 ribu menghasilkan tepat 34 petak. Karena masing-masing petak seluas 25 meter persegi, luas totalnya 34 dikali 25 sama dengan 850 meter persegi.',
        },
      },
    ],
  },
];

export const ALL_QUESTIONS = STIMULUS_GROUPS.flatMap((g) => g.questions);
