/* ============================================================
   DATA — Arief Surya Aditya (navy + gold, Aditya Apps)
   Edit file ini untuk mengubah isi portofolio.
   CONFIG: email, LinkedIn, foto, link dokumen/situs live.
   PROJECTS: 9 proyek — tiap kartu membuka case study lengkap.
   Tipe section overlay: stats, steps, compare, table, cards,
   features, okr, callout, note, split, gallery.
   ============================================================ */

window.CONFIG = {
  email: 'ariefsuryaaditya@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ariefsaditya/',
  photo: 'assets/photo.jpg',
  docs: {
    sisa: 'https://vinasabrina.github.io/sisa/',
    undangan: 'https://new-we.github.io/undangan-demo/',
    edukasi: 'https://ruparupaid.pages.dev/',
    video: 'https://youtu.be/z2SEz616RE8',
  },
};

window.PROJECTS = [
  {
    id: 'vlookup',
    no: '01',
    tag: 'Excel Automation',
    title: 'Automated Material Specification Lookup',
    short: 'Lookup spesifikasi material di dalam sheet atas ribuan log transaksi harian — hasil keluar kurang dari 1 detik, akurasi 100%.',
    thumb: 'assets/work-vlookup.jpg',
    highlight: { v: '< 1 detik', l: 'per lookup' },
    chips: ['Advanced Excel', 'VLOOKUP', 'Absolute References', 'Data Cleansing'],
    meta: [
      ['Role', 'Excel Automation · Data Specialist'],
      ['Periode', '2024 — Present'],
      ['Skala', 'Ribuan log / hari'],
      ['Stack', 'Excel · VLOOKUP · PivotTables'],
    ],
    problem: 'Setiap hari ribuan baris log transaksi masuk — dan setiap baris butuh spesifikasi material yang benar. Lookup manual makan waktu, rawan salah ketik, dan satu kode yang salah bisa merusak laporan yang sampai ke manajemen.',
    sections: [
      {
        type: 'stats',
        title: 'Hasil yang terukur',
        items: [
          { v: '<1 detik', l: 'Waktu lookup', d: 'dari ketik kode sampai spesifikasi muncul' },
          { v: '100%', l: 'Akurasi', d: 'validasi silang terhadap log asli' },
          { v: '1.000+', l: 'Baris / hari', d: 'log transaksi yang diproses' },
          { v: '0', l: 'Salah ketik', d: 'setelah kunci referensi absolut' },
        ],
      },
      {
        type: 'steps',
        title: 'Cara saya membangunnya',
        items: [
          { t: 'Petakan struktur log', d: 'Pelajari dulu format log harian: kolom apa yang selalu ada, mana yang sering kotor, dan di mana letak spesifikasi yang dicari.' },
          { t: 'Bangun tabel referensi', d: 'Satu tabel referensi bersih berisi semua kode material dan spesifikasinya — satu sumber kebenaran, bukan rumus yang tersebar.' },
          { t: 'Rumus VLOOKUP + kunci absolut', d: 'VLOOKUP dengan referensi absolut supaya rumusnya tidak bergeser saat di-copy ke ribuan baris. Validasi silang di ujungnya.' },
          { t: 'Uji silang & kunci sheet', d: 'Bandingkan hasil lookup dengan log asli baris demi baris, lalu kunci sheet supaya rumusnya tidak berubah tanpa sengaja.' },
        ],
      },
      {
        type: 'callout',
        title: 'Prinsip saya',
        text: 'Satu kode material yang salah di hulu = laporan yang salah di hilir. Makanya rumusnya saya kunci — bukan cuma dibuat.',
      },
    ],
    next: 'Berikutnya: jadikan lookup ini template yang bisa dipakai tim lain tanpa saya.',
  },
  {
    id: 'reports',
    no: '02',
    tag: 'Excel Automation',
    title: 'Transaction Logs → Executive Reports',
    short: 'Ribuan baris log transaksi yang kotor dibersihkan dan diolah jadi laporan siap baca — volume dan berat material per kategori, siap untuk dashboard eksekutif.',
    thumb: 'assets/work-reports.jpg',
    highlight: { v: 'Ribuan baris', l: 'jadi 1 laporan' },
    chips: ['PivotTables', 'Data Cleansing', 'Executive Dashboard', 'Reporting'],
    meta: [
      ['Role', 'Inventory Control & Report Specialist'],
      ['Periode', '2024 — Present'],
      ['Skala', 'Ribuan baris / laporan'],
      ['Stack', 'Excel · PivotTables'],
    ],
    problem: 'Manajemen butuh jawaban cepat — berapa volume dan berat material per kategori minggu ini? — tapi datanya tersebar di ribuan baris log mentah yang kotor, tidak seragam, dan tidak bisa langsung dibaca.',
    sections: [
      {
        type: 'compare',
        title: 'Sebelum vs sesudah',
        head: ['Pekerjaan', 'Sebelum', 'Sesudah'],
        rows: [
          ['Volume per kategori', 'Hitung manual berjam-jam', 'PivotTable dinamis, hitungan menit'],
          ['Berat material', 'Rekap satu-satu dari log', 'Otomatis per kategori'],
          ['Laporan ke manajemen', 'Tabel mentah, sulit dibaca', 'Tabel rapi siap presentasi'],
          ['Koreksi data salah', 'Cari manual di ribuan baris', 'Ketahuan di tahap cleansing'],
        ],
      },
      {
        type: 'steps',
        title: 'Alurnya',
        items: [
          { t: 'Cleansing dulu', d: 'Samakan format, buang duplikat, perbaiki kode yang salah ketik — sebelum rumus apa pun menyentuh datanya.' },
          { t: 'PivotTables dinamis', d: 'Volume dan berat material per kategori dihitung otomatis; ganti periode, angkanya ikut berubah.' },
          { t: 'Tabel siap baca', d: 'Hasilnya disusun jadi laporan yang bisa dibaca manajemen tanpa penjelasan panjang.' },
        ],
      },
      {
        type: 'callout',
        title: 'Yang saya pegang',
        text: 'Laporan yang bagus bukan yang rumusnya rumit — tapi yang jawabannya bisa dipercaya dan dibaca dalam satu menit.',
      },
    ],
    next: 'Berikutnya: dashboard yang update sendiri setiap log baru masuk.',
  },
  {
    id: 'extrafooding',
    no: '03',
    tag: 'Web Application',
    title: 'Employee Extra-Fooding Recap System',
    short: 'Rekap makan tambahan karyawan per shift berbasis ID — data terkunci saat submit, koreksi lewat admin, riwayat audit lengkap, ekspor CSV/Excel.',
    thumb: 'assets/work-extrafooding.jpg',
    highlight: { v: 'Audit trail', l: 'penuh per shift' },
    chips: ['Web App', 'ID Karyawan', 'Admin Panel', 'CSV / Excel Export'],
    meta: [
      ['Role', 'Developer · Web Application'],
      ['Pengguna', 'Karyawan per shift'],
      ['Fitur kunci', 'Kunci data · Audit trail'],
      ['Stack', 'Web App · Export CSV/Excel'],
    ],
    problem: 'Rekap makan tambahan karyawan per shift dicatat manual — rawan dobel, rawan diubah diam-diam, dan sulit diaudit saat ada selisih di akhir bulan.',
    sections: [
      {
        type: 'features',
        title: 'Yang sistem ini lakukan',
        items: [
          { t: 'Rekap per shift berbasis ID', d: 'Setiap karyawan tercatat dengan ID-nya — tidak ada lagi nama dobel atau salah orang.', o: 'Rekap per shift akurat tanpa pencocokan manual.' },
          { t: 'Data terkunci saat submit', d: 'Begitu disubmit, data tidak bisa diubah sembarangan — mencegah koreksi diam-diam.', o: 'Angka akhir bulan bisa dipercaya.' },
          { t: 'Koreksi lewat admin', d: 'Kalau memang ada yang salah, hanya admin yang bisa mengoreksi — dan koreksinya tercatat.', o: 'Fleksibel tapi tetap terkontrol.' },
          { t: 'Riwayat audit + ekspor', d: 'Setiap perubahan punya jejak, dan rekap bisa diekspor ke CSV/Excel untuk laporan.', o: 'Audit selesai dalam hitungan menit.' },
        ],
      },
      {
        type: 'callout',
        title: 'Kenapa ini penting',
        text: 'Sistem yang bagus bukan yang paling banyak fiturnya — tapi yang membuat orang jujur tanpa harus diawasi.',
      },
    ],
    next: 'Berikutnya: notifikasi otomatis saat rekap shift belum disubmit.',
  },
  {
    id: 'qasirqu',
    no: '04',
    tag: 'Flutter · POS App',
    title: 'Qasirqu — Offline POS for Small Shops',
    short: 'Aplikasi kasir Android yang jalan 100% offline — tanpa internet, tanpa biaya bulanan. Dibangun untuk warung dan toko kecil yang butuh kasir simpel dan bisa diandalkan.',
    thumb: 'assets/thumb-qasirqu.jpg',
    highlight: { v: '100% offline', l: 'tanpa internet' },
    chips: ['Flutter', 'Dart', 'sqflite', 'Receipt Printing'],
    meta: [
      ['Role', 'Solo Developer · Aditya Apps'],
      ['Platform', 'Android'],
      ['Status', 'Live — dijual di Shopee'],
      ['Stack', 'Flutter · sqflite'],
    ],
    problem: 'Warung dan toko kecil butuh kasir yang jalan tanpa internet, tanpa biaya bulanan, dan tanpa ribet — tapi aplikasi kasir yang ada umumnya online dan berlangganan.',
    sections: [
      {
        type: 'cards',
        title: 'Isi aplikasinya',
        items: [
          { t: 'Kasir & produk', d: 'Jualan, keranjang, dan katalog produk — semua tersimpan lokal di HP.' },
          { t: 'Login owner + karyawan', d: 'Owner dan karyawan punya akses berbeda; karyawan tidak bisa mengubah pengaturan toko.' },
          { t: 'Backup & restore database', d: 'Seluruh data bisa dicadangkan ke file .db dan dipulihkan kapan pun — ganti HP pun data aman.' },
          { t: 'Cetak struk & laporan', d: 'Struk belanja dan laporan penjualan bisa dicetak langsung dari aplikasi.' },
        ],
      },
      {
        type: 'callout',
        title: 'Kenapa offline',
        text: 'Toko kecil tidak boleh berhenti jualan cuma karena sinyal hilang. Makanya Qasirqu tidak butuh internet sama sekali.',
      },
    ],
    next: 'Berikutnya: varian kasir untuk usaha lain — laundry sudah jadi, kuliner menyusul.',
  },
  {
    id: 'laundriqu',
    no: '05',
    tag: 'Flutter · POS App',
    title: 'LaundriQu — Laundry POS, Offline',
    short: 'Aplikasi kasir laundry kiloan: order per kg atau pcs, jatuh tempo, status bayar, konfirmasi WhatsApp, dan laporan owner — semuanya offline.',
    thumb: 'assets/thumb-laundriqu.jpg',
    highlight: { v: 'Kg & pcs', l: 'order fleksibel' },
    chips: ['Flutter', 'Dart', 'sqflite', 'WhatsApp Confirm'],
    meta: [
      ['Role', 'Solo Developer · Aditya Apps'],
      ['Platform', 'Android'],
      ['Status', 'Live — dijual di Shopee'],
      ['Stack', 'Flutter · sqflite'],
    ],
    problem: 'Laundry kiloan mencatat order di buku — jatuh tempo kelewat, status bayar kabur, dan pelanggan bertanya "udah selesai belum?" tanpa jawaban pasti.',
    sections: [
      {
        type: 'cards',
        title: 'Isi aplikasinya',
        items: [
          { t: 'Order kg / pcs + jatuh tempo', d: 'Order dicatat lengkap dengan berat atau jumlah, harga, dan tanggal selesai.' },
          { t: 'Status bayar', d: 'Lunas atau belum — jelas di setiap order, tidak ada lagi yang lupa ditagih.' },
          { t: 'Konfirmasi WhatsApp', d: 'Pelanggan dikabari saat order selesai, langsung dari aplikasi.' },
          { t: 'Pelanggan + riwayat', d: 'Data pelanggan tersimpan beserta seluruh riwayat ordernya.' },
          { t: 'Price list & laporan owner', d: 'Daftar harga yang bisa diubah, plus laporan pemasukan dan pengeluaran untuk owner.' },
          { t: 'Karyawan & printer', d: 'Login karyawan terpisah, dan struk/nota bisa dicetak ke printer thermal.' },
        ],
      },
      {
        type: 'callout',
        title: 'Dibangun dari kebutuhan nyata',
        text: 'LaundriQu bukan tebakan — setiap fiturnya menjawab satu masalah yang benar-benar dialami pemilik laundry.',
      },
    ],
    next: 'Berikutnya: pengingat otomatis untuk order yang melewati jatuh tempo.',
  },
  {
    id: 'sisa',
    no: '06',
    tag: 'Web Application',
    title: 'Sisa — Perencana Gajian dengan Jatah Harian',
    short: 'Aplikasi pencatat pengeluaran anak kos: gaji dikurangi tagihan dan target tabungan, sisanya dibagi jatah harian — supaya uang cukup sampai gajian berikutnya.',
    thumb: 'assets/shot-sisa-landing.jpg',
    highlight: { v: 'Jatah harian', l: 'uang aman tiap hari' },
    chips: ['Supabase', 'Google Login', 'Offline-first', 'Responsive'],
    meta: [
      ['Role', 'Developer'],
      ['Jenis', 'Client project'],
      ['Stack', 'HTML / CSS / JS · Supabase'],
      ['Live', 'vinasabrina.github.io/sisa'],
    ],
    problem: 'Anak kos sering kehabisan uang sebelum gajian — bukan karena boros, tapi karena tidak tahu uangnya habis untuk apa, dan berapa yang aman dipakai hari ini.',
    sections: [
      {
        type: 'features',
        title: 'Yang aplikasi ini lakukan',
        items: [
          { t: 'Jatah Harian', d: 'Uang bebas = gaji − tagihan tetap − target tabungan, dibagi sisa hari sampai gajian. Satu angka yang jelas setiap pagi.', o: 'Pengguna tahu persis berapa yang boleh dipakai hari ini.' },
          { t: 'Periode kustom + snapshot gaji', d: 'Periode bisa dipilih sendiri tanggalnya, dan angka gaji tiap periode dibekukan — ganti gaji bulan depan tidak mengubah periode lama.', o: 'Riwayat keuangan tetap akurat, bulan demi bulan.' },
          { t: 'Peta Uang & diagram analitik', d: 'Donut alokasi gaji dan grafik uang bebas per kategori — pengeluaran terlihat sekilas, bukan dari tabel panjang.', o: 'Pola boros ketahuan tanpa harus menghitung.' },
          { t: 'Sinkron Supabase + login Google', d: 'Data tersimpan di server dan tersinkron antar perangkat; login cukup dengan akun Google.', o: 'Ganti HP, data tetap ada.' },
        ],
      },
      {
        type: 'gallery',
        title: 'Tampilan asli aplikasi',
        items: [
          { src: 'assets/shot-sisa-landing.jpg', cap: 'Halaman depan — daftar tunggu & penjelasan produk' },
          { src: 'assets/shot-sisa-app.jpg', cap: 'Beranda aplikasi — Jatah Hari Ini Rp85.000 (data contoh)' },
        ],
      },
    ],
    docs: [{ label: 'Visit live site', key: 'sisa' }],
    next: 'Selanjutnya: magic link dan uji sinkron lintas perangkat.',
  },
  {
    id: 'undangan',
    no: '07',
    tag: 'Web · 67 Templates',
    title: 'Undangan Digital — 67 Desain Interaktif',
    short: 'Katalog 67 desain undangan pernikahan digital yang dibuka dari HP: musik latar, hitung mundur, galeri, amplop digital, dan RSVP WhatsApp — tanpa install aplikasi.',
    thumb: 'assets/shot-undangan.jpg',
    highlight: { v: '67', l: 'desain siap pakai' },
    chips: ['HTML / CSS / JS', 'Auto-scroll', 'RSVP WhatsApp', 'Amplop Digital'],
    meta: [
      ['Role', 'Developer · Aditya Apps'],
      ['Katalog', '67 desain'],
      ['Klien', 'Hendi & Istiq — 6 Des 2026'],
      ['Live', 'new-we.github.io/undangan-demo'],
    ],
    problem: 'Undangan kertas mahal, lambat, dan tidak interaktif. Pengantin butuh undangan yang dibuka dari HP — ada musik, hitung mundur, galeri, peta, dan RSVP — tanpa install aplikasi apa pun.',
    sections: [
      {
        type: 'cards',
        title: 'Setiap desain sudah lengkap',
        items: [
          { t: 'Musik latar', d: 'Lagu pilihan pengantin, otomatis berbunyi saat sampul dibuka.' },
          { t: 'Hitung mundur', d: 'Countdown otomatis ke hari dan jam acara.' },
          { t: 'Galeri foto', d: 'Momen prewedding atau foto keluarga, tampil rapi di halaman galeri.' },
          { t: 'Amplop digital', d: 'Nomor rekening dengan tombol salin, plus alamat kirim kado.' },
          { t: 'RSVP WhatsApp', d: 'Tamu konfirmasi kehadiran langsung via WhatsApp.' },
          { t: 'Animasi bergerak', d: 'Setiap desain hidup dengan animasi khasnya masing-masing — auto-scroll 40px/detik setelah sampul dibuka.' },
        ],
      },
      {
        type: 'gallery',
        title: 'Katalog demo',
        items: [
          { src: 'assets/shot-undangan.jpg', cap: 'Katalog demo — 67 desain dalam kategori Premium, Adat & Islami, Bunga & Taman, Alam & Langit, Modern & Ceria' },
        ],
      },
    ],
    docs: [{ label: 'Lihat katalog demo', key: 'undangan' }],
    next: 'Berikutnya: builder supaya pengantin bisa merakit undangannya sendiri.',
  },
  {
    id: 'edukasi',
    no: '08',
    tag: 'Web · Education',
    title: 'RupaRupaID — Perpustakaan Skill AI',
    short: 'Perpustakaan 27 skill AI gratis dalam bahasa Indonesia — dari motion graphics sampai CV dan integrasi pembayaran. Gratis, tanpa daftar.',
    thumb: 'assets/shot-edukasi.jpg',
    highlight: { v: '27', l: 'skill gratis' },
    chips: ['Cloudflare Pages', 'Free Content', '9 Kategori', 'Referral Muse'],
    meta: [
      ['Role', 'Creator · RupaRupaID'],
      ['Stack', 'HTML · Cloudflare Pages'],
      ['Live', 'ruparupaid.pages.dev'],
      ['Model', 'Gratis — tanpa daftar'],
    ],
    problem: 'Skill AI berserakan di mana-mana — berbayar, berbahasa Inggris, dan tidak jelas mana yang benar-benar bisa dipakai. Saya kumpulkan yang gratis dan langsung bisa dipakai, dalam bahasa Indonesia.',
    sections: [
      {
        type: 'stats',
        title: 'Isinya',
        items: [
          { v: '27', l: 'Skill AI gratis', d: 'siap dipakai, format SKILL.md' },
          { v: '9', l: 'Kategori', d: 'dari video sampai pembayaran' },
          { v: '100%', l: 'Gratis', d: 'tanpa daftar, tanpa paywall' },
          { v: '7', l: 'Tutorial video', d: 'seri Skill Muse di Instagram' },
        ],
      },
      {
        type: 'cards',
        title: 'Contoh skill di dalamnya',
        items: [
          { t: 'Motion Graphic Otomatis', d: 'Bikin motion graphic dari naskah, tanpa software berat.' },
          { t: 'CV & Surat Lamaran', d: 'Susun CV dan surat lamaran yang rapi dan meyakinkan.' },
          { t: 'Caption Produk', d: 'Caption jualan yang menjual, bukan sekadar deskripsi.' },
          { t: 'Integrasi Pembayaran Indonesia', d: 'Pasang QRIS dan payment gateway lokal ke aplikasi.' },
        ],
      },
      {
        type: 'gallery',
        title: 'Tampilan situs',
        items: [
          { src: 'assets/shot-edukasi.jpg', cap: 'Beranda Perpustakaan Skill — 27 skill, 9 kategori' },
        ],
      },
    ],
    docs: [{ label: 'Kunjungi situsnya', key: 'edukasi' }],
    next: 'Berikutnya: skill baru tiap ada yang terbukti berguna di kerjaan saya sendiri.',
  },
  {
    id: 'video',
    no: '09',
    tag: 'Video · Animation',
    title: 'Kata & Tutorial — Animated Video Series',
    short: 'Dua seri video animasi flat yang dibuat lewat kode: "Kata yang Tak Terucap" (7 episode) dan "Tutorial Skill Muse" (7 episode) — plus satu video panjang 10 menit berbahasa Inggris.',
    thumb: 'assets/shot-video-kata.jpg',
    highlight: { v: '14', l: 'episode tayang' },
    chips: ['Flat Animation', 'Multi-voice TTS', 'Motion with Code', 'YouTube · IG · FB'],
    meta: [
      ['Role', 'Creator · RupaRupaID'],
      ['Seri', 'Kata 7 ep · Tutorial 7 ep'],
      ['Format', 'Vertical 1080×1920'],
      ['Stack', 'Pillow · ffmpeg · TTS'],
    ],
    problem: 'Video animasi yang relate tidak harus mahal — tapi harus hidup: setiap gambar bergerak, setiap gerakan ada suaranya, dan ceritanya punya satu momen "oh!" yang nempel di kepala.',
    sections: [
      {
        type: 'stats',
        title: 'Yang sudah tayang',
        items: [
          { v: '7', l: 'Episode "Kata yang Tak Terucap"', d: 'momen sehari-hari yang relate' },
          { v: '7', l: 'Episode Tutorial Skill Muse', d: 'cara pakai Muse, langkah demi langkah' },
          { v: '10 mnt', l: 'Video panjang Inggris', d: '"What If the Thoughts You Hear Aren\'t Theirs?"' },
          { v: '3', l: 'Platform', d: 'Instagram · Facebook · YouTube' },
        ],
      },
      {
        type: 'steps',
        title: 'Cara saya membuat satu episode',
        items: [
          { t: 'Naskah dulu', d: 'Satu momen relate, satu kata tak terucap, satu momen "oh!" — dan akhir yang mengena.' },
          { t: 'Voiceover multi-suara', d: 'Setiap karakter punya suara sendiri; kata mulai tepat di detik subtitle-nya.' },
          { t: 'Animasi per frame lewat kode', d: 'Gerakan, kamera, dan cahaya dihitung frame demi frame — bukan drag-and-drop.' },
          { t: 'Musik & SFX', d: 'Setiap gerakan ada suaranya; audio asli dipertahankan penuh sebagai latar.' },
          { t: 'Verifikasi frame per frame', d: 'Angka di naskah harus sama persis dengan angka di kode — dicek sebelum tayang.' },
        ],
      },
      {
        type: 'callout',
        title: 'Aturan saya',
        text: 'Dunia tidak boleh kosong, tidak ada momen diam — dan setiap gambar harus bergerak, setiap gerakan harus ada suaranya.',
      },
    ],
    docs: [{ label: 'Tonton video 10 menit', key: 'video' }],
    next: 'Berikutnya: seri baru — kalau ada cerita yang layak diceritakan.',
  },
];
