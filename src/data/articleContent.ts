import type { ExportableArticle } from '../utils/seoLinker';

export interface ArticleImageAsset {
  src: string;
  alt: string;
  caption: string;
  figureNumber: string;
}

export interface TechniqueItem {
  index: string;
  name: string;
  description: string;
  duration: string;
  focusArea: string;
}

export interface BenefitItem {
  index: string;
  title: string;
  detail: string;
  mechanism: string;
}

export interface OilGuideItem {
  id: string;
  name: string;
  base: string;
  texture: string;
  aroma: string;
  suitability: string;
  slipLevel: string;
  description: string;
  tip: string;
}

export type MassageCategory = 'semua' | 'relaksasi' | 'otot' | 'sensorik';

export interface ComparisonRow {
  type: string;
  category: Exclude<MassageCategory, 'semua'>[];
  focus: string;
  pressure: string;
  medium: string;
  duration: string;
  bestFor: string;
}

export interface PreparationStep {
  phase: 'Sebelum Sesi' | 'Saat Sesi' | 'Setelah Sesi';
  title: string;
  detail: string;
}

export interface EtiquetteRule {
  index: string;
  title: string;
  detail: string;
}

export interface TocItem {
  id: string;
  index: string;
  label: string;
}

export interface ArticleData extends ExportableArticle {
  kicker: string;
  issueLabel: string;
  updatedDate: string;
  heroImage: ArticleImageAsset;
  oilImage: ArticleImageAsset;
  ritualImage: ArticleImageAsset;
  etiquetteImage: ArticleImageAsset;
  toc: TocItem[];
  techniques: TechniqueItem[];
  benefits: BenefitItem[];
  oils: OilGuideItem[];
  comparisonRows: ComparisonRow[];
  preparationSteps: PreparationStep[];
  etiquetteRules: EtiquetteRule[];
  seoKeywords: string[];
}

export const ARTICLE_DATA: ArticleData = {
  kicker: 'Panduan Wellness & Terapi Holistik',
  issueLabel: 'Edisi Desember 2026',
  category: 'Jurnal Massage Spa',
  title: 'Body to Body Massage',
  subtitle:
    'Panduan lengkap pijat tubuh ke tubuh (body to body): teknik aliran menyeluruh, pemilihan minyak alami, regulasi sistem saraf, hingga cara memilih layanan massage spa profesional yang aman dan terpercaya.',
  author: 'Dr. Nadia Pramudita',
  authorRole: 'Praktisi Wellness Holistik & Editor Kesehatan',
  publishedDate: '23 Desember 2026',
  updatedDate: 'Diperbarui 23 Desember 2026',

  heroImage: {
    src: './src/assets/images/hero_spa_sanctuary_1798067138372.jpg',
    alt: 'Ruang perawatan massage spa mewah dengan ranjang kayu jati berlapis linen gading, mangkuk keramik berisi minyak botani hangat, dan cahaya matahari pagi alami',
    caption:
      'Suasana ruang massage spa modern dengan pencahayaan alami dan material organik untuk mendukung ketenangan sistem saraf sebelum terapi body to body.',
    figureNumber: 'Fig. 1',
  },
  oilImage: {
    src: './src/assets/images/botanical_massage_oil_1798067137686.jpg',
    alt: 'Botol kaca amber berisi minyak pijat alami, batu basal hangat, handuk katun organik, dan daun kayu putih di atas batu travertine',
    caption:
      'Pemilihan minyak botani hangat berbahan dasar jojoba, almond, atau gel rumput laut menentukan kelancaran ritme dalam sesi body to body.',
    figureNumber: 'Fig. 2',
  },
  ritualImage: {
    src: './src/assets/images/wellness_tea_ritual_1798067140412.jpg',
    alt: 'Cangkir keramik berisi teh jahe dan serai hangat di atas baki kayu jati bersama jubah linen dan lilin lebah yang menyala tenang',
    caption:
      'Ritual pasca-terapi berupa teh herbal hangat dan istirahat hening membantu mempertahankan manfaat relaksasi seusai kunjungan ke massage spa.',
    figureNumber: 'Fig. 3',
  },
  etiquetteImage: {
    src: './src/assets/images/aromatherapy_linen_table_1798067139046.jpg',
    alt: 'Tumpukan handuk katun waffle bersih berwarna krem, vas keramik berisi kamomil dan lavender kering, serta alat pijat kayu halus di ruang spa',
    caption:
      'Standar higienitas linen sekali ganti dan kebersihan perlengkapan menjadi penanda utama layanan massage spa profesional.',
    figureNumber: 'Fig. 4',
  },

  toc: [
    { id: 'mengenal', index: '01', label: 'Mengenal Body to Body' },
    { id: 'teknik', index: '02', label: 'Teknik & Aliran Gerakan' },
    { id: 'manfaat', index: '03', label: 'Manfaat Fisik & Mental' },
    { id: 'media-pijat', index: '04', label: 'Panduan Minyak & Gel' },
    { id: 'perbandingan', index: '05', label: 'Perbandingan Terapi' },
    { id: 'persiapan', index: '06', label: 'Persiapan & Pasca-Sesi' },
    { id: 'etika-keamanan', index: '07', label: 'Etika & Memilih Spa' },
    { id: 'faq', index: '08', label: 'Pertanyaan Umum' },
  ],

  introParagraphs: [
    'Di tengah ritme kehidupan perkotaan yang serba cepat, kebutuhan akan pemulihan fisik dan ketenangan batin semakin tinggi. Berbagai modalitas terapi hadir di dunia massage spa modern—salah satu yang paling banyak menarik perhatian adalah pijat tubuh ke tubuh atau body to body massage. Berbeda dari terapi konvensional yang bertumpu pada tekanan ujung jari atau siku, teknik ini mengedepankan aliran sentuhan luas, ritmis, dan tanpa jeda untuk mengundang tubuh memasuki fase istirahat yang sangat dalam.',
    'Secara historis, filosofi kontak menyeluruh dalam body to body berkembang dari tradisi relaksasi Timur, termasuk pendekatan pijat Nuru dari Jepang yang memadukan kehangatan suhu tubuh dan gel berbahan rumput laut alami. Saat diterapkan secara profesional di lingkungan massage spa berstandar tinggi, metode ini berfokus penuh pada keseimbangan sistem saraf, penurunan ketegangan emosional, serta peningkatan kesadaran sensorik tubuh secara menyeluruh.',
    'Artikel ini mengupas secara jernih dan ilmiah tentang cara kerja body to body, ragam teknik utamanya, manfaat kesehatan yang terukur, panduan pemilihan minyak terbaik bagi jenis kulit berbeda, hingga etika dan kriteria penting sebelum Anda memesan sesi massage spa.',
  ],

  pullQuote: {
    text: 'Kekuatan sejati dari body to body bukan terletak pada kerasnya tekanan otot, melainkan pada kesinambungan ritme sentuhan hangat yang memberi sinyal rasa aman kepada sistem saraf.',
    attribution: 'Catatan Editorial Svara Wellness',
  },

  techniques: [
    {
      index: '01',
      name: 'Kontak Luas & Aliran Berkesinambungan',
      description:
        'Prinsip paling mendasar dari pijat tubuh ke tubuh adalah mengganti tekanan titik kecil dengan permukaan kontak yang lebar dan lembut—menggunakan tangan, lengan bawah, hingga distribusi berat tubuh yang terukur. Gerakan mengalir dari bahu menuju punggung bawah lalu tungkai tanpa terputus, sehingga pikiran tidak terusik oleh perubahan ritme yang mendadak.',
      duration: '20 – 30 menit',
      focusArea: 'Punggung, bahu & tungkai belakang',
    },
    {
      index: '02',
      name: 'Teknik Luncuran Pelumas Hangat (Warm Glide)',
      description:
        'Dalam praktik body to body maupun sesi massage spa berinspirasi Nuru, pengurangan gesekan adalah kunci utama. Terapis memanaskan minyak botani atau gel rumput laut sesuai suhu kulit tubuh agar setiap gerakan luncur terasa mulus, ringan, dan menyelimuti. Transisi halus inilah yang menciptakan efek menenangkan hampir menyerupai sensasi mengapung di air hangat.',
      duration: '25 – 35 menit',
      focusArea: 'Seluruh garis otot panjang tubuh',
    },
    {
      index: '03',
      name: 'Distribusi Tekanan Bertahap & Grounding',
      description:
        'Tidak seluruh bagian sesi body to body bersifat ringan. Terapis profesional di massage spa tepercaya memadukan sapuan lembut dengan tekanan penjangkaran (grounding pressure) yang tenang dan mantap pada area yang rentan menahan stres—seperti pangkal leher, belikat, dan pinggul. Keseimbangan intensitas ini membantu melepaskan ketegangan laten tanpa memicu rasa nyeri.',
      duration: '15 – 20 menit',
      focusArea: 'Leher, belikat & panggul',
    },
    {
      index: '04',
      name: 'Sinkronisasi Pernapasan & Ritme Melambat',
      description:
        'Menjelang penutupan sesi pijat tubuh ke tubuh, tempo gerakan diperpanjang secara bertahap mengikuti irama tarikan dan embusan napas penerima. Teknik ini mengajak denyut jantung melambat secara alami, memperkuat transisi dari ketegangan harian menuju rasa rileks yang bertahan jauh setelah Anda meninggalkan ruang massage spa.',
      duration: '10 – 15 menit',
      focusArea: 'Transisi relaksasi seluruh tubuh',
    },
  ],

  benefits: [
    {
      index: '01',
      title: 'Regulasi Sistem Saraf Parasimpatis',
      mechanism: 'Mekanisme Fisiologis',
      detail:
        'Sentuhan luas, hangat, dan konsisten pada body to body mengirim sinyal keamanan ke otak melalui reseptor kulit C-tactile afferents. Sinyal ini membantu menggeser tubuh dari mode siaga stres (simpatis) menuju fase pemulihan alami (parasimpatis) sehingga detak jantung dan ketegangan bahu mereda.',
    },
    {
      index: '02',
      title: 'Pelepasan Hormon Oksitosin & Endorfin',
      mechanism: 'Keseimbangan Neurokimia',
      detail:
        'Riset terapi sentuh menunjukkan bahwa sesi massage spa yang terstruktur mampu merangsang peningkatan hormon kenyamanan seperti oksitosin dan serotonin sekaligus menurunkan kadar hormon kortisol. Kombinasi ini efektif meredakan kecemasan ringan dan memperbaiki suasana hati secara alami.',
    },
    {
      index: '03',
      title: 'Peningkatan Kesadaran Sensorik & Mindfulness',
      mechanism: 'Fokus Somatik',
      detail:
        'Berbeda dari aktivitas digital yang menuntut perhatian terus-menerus, pengalaman body to body membawa kesadaran kembali ke sensasi fisik masa kini. Distribusi tekanan yang luas membantu menghentikan arus pikiran berlebih (overthinking) dan menghadirkan ketenangan mental mendalam.',
    },
    {
      index: '04',
      title: 'Mendukung Sirkulasi Darah & Kualitas Tidur',
      mechanism: 'Pemulihan Sirkulasi',
      detail:
        'Sapuan memanjang yang teratur dalam massage spa membantu melancarkan peredaran darah tepi serta aliran limfatik di bawah permukaan kulit. Banyak pelanggan merasakan tubuh terasa lebih hangat, ringan, dan tidur malam menjadi jauh lebih nyenyak seusai menjalani terapi pijat tubuh ke tubuh.',
    },
  ],

  oils: [
    {
      id: 'jojoba',
      name: 'Minyak Jojoba Organik',
      base: 'Ester lilin nabati alami',
      texture: 'Ringan, tidak lengket, daya luncur seimbang',
      aroma: 'Netral sangat lembut',
      suitability: 'Kulit sensitif dan mudah berjerawat',
      slipLevel: 'Sedang – Tinggi',
      description:
        'Secara struktur kimia, minyak jojoba paling menyerupai sebum alami kulit manusia sehingga sangat aman untuk terapi body to body jangka panjang. Minyak ini memberi kelicinan halus tanpa menyumbat pori dan sangat mudah dibilas seusai sesi massage spa.',
      tip: 'Hangatkan di mangkuk keramik sekitar 37°C sebelum diaplikasikan untuk kenyamanan maksimal.',
    },
    {
      id: 'nuru-gel',
      name: 'Gel Nuru Rumput Laut Alami',
      base: 'Ekstrak alga nori & air murni',
      texture: 'Sangat licin, transparan, berbasis air',
      aroma: 'Tanpa aroma (hypoallergenic)',
      suitability: 'Sesi body to body intensif & kulit kering',
      slipLevel: 'Sangat Tinggi',
      description:
        'Dirancang khusus untuk tradisi pijat tubuh ke tubuh ala Jepang, gel rumput laut menghadirkan tingkat luncuran tertinggi dengan rasa ringan di kulit. Karena berbasis air, gel ini melembapkan kulit secara alami dan tidak meninggalkan residu berminyak pada handuk massage spa.',
      tip: 'Gunakan semprotan air hangat tipis bila diperlukan selama sesi agar tingkat luncur tetap konsisten.',
    },
    {
      id: 'coconut',
      name: 'Minyak Kelapa Fraksinasi',
      base: 'Trigliserida rantai menengah kelapa',
      texture: 'Sangat halus, tidak cepat mengental',
      aroma: 'Hampir tidak beraroma',
      suitability: 'Kulit normal hingga kering di massage spa tropis',
      slipLevel: 'Tinggi',
      description:
        'Berbeda dengan minyak kelapa dapur, versi fraksinasi tetap cair pada suhu ruangan dan tidak berbau tajam. Produk ini banyak dipilih oleh pusat massage spa modern karena stabil untuk terapi body to body berdurasi 90 menit serta melembapkan kulit tanpa meninggalkan noda.',
      tip: 'Padukan 2 tetes minyak esensial lavender atau sandalwood bila menyukai nuansa aromaterapi lembut.',
    },
    {
      id: 'almond',
      name: 'Minyak Almond Manis',
      base: 'Ekstrak kacang almond peras dingin',
      texture: 'Kaya nutrisi, lembut dan menghangatkan',
      aroma: 'Kacang manis yang hangat',
      suitability: 'Kulit kering & kusam (hindari bila alergi kacang)',
      slipLevel: 'Sedang – Tinggi',
      description:
        'Kaya akan vitamin E dan asam lemak esensial, minyak almond manis menjadi favorit di berbagai layanan massage spa klasik. Daya serapnya yang bertahap menjadikannya sangat ideal untuk transisi teknik body to body sekaligus merawat elastisitas kulit.',
      tip: 'Selalu konfirmasikan tidak adanya riwayat alergi kacang kepada terapis sebelum perawatan dimulai.',
    },
  ],

  comparisonRows: [
    {
      type: 'Body to Body Massage',
      category: ['relaksasi', 'sensorik'],
      focus: 'Aliran sentuhan menyeluruh & regulasi saraf',
      pressure: 'Ringan – Sedang',
      medium: 'Gel rumput laut / minyak hangat',
      duration: '90 – 120 menit',
      bestFor: 'Stres kerja tinggi, kelelahan mental & relaksasi dalam',
    },
    {
      type: 'Swedish Massage',
      category: ['relaksasi'],
      focus: 'Sirkulasi darah & relaksasi otot permukaan',
      pressure: 'Ringan – Sedang',
      medium: 'Minyak aromaterapi ringan',
      duration: '60 – 90 menit',
      bestFor: 'Pemula di massage spa & ketegangan harian ringan',
    },
    {
      type: 'Deep Tissue Massage',
      category: ['otot'],
      focus: 'Mengurai simpul otot dalam & fasia',
      pressure: 'Kuat – Dalam',
      medium: 'Sedikit minyak / balsem hangat',
      duration: '60 – 90 menit',
      bestFor: 'Kaku leher kronis, pemulihan olahraga & postur kerja',
    },
    {
      type: 'Balinese Massage',
      category: ['relaksasi', 'otot', 'sensorik'],
      focus: 'Perpaduan akupresur, peregangan & minyak',
      pressure: 'Sedang – Kuat',
      medium: 'Minyak rempah & bunga tropis',
      duration: '75 – 120 menit',
      bestFor: 'Keseimbangan tubuh total & pengalaman massage spa klasik',
    },
  ],

  preparationSteps: [
    {
      phase: 'Sebelum Sesi',
      title: 'Mandi Air Hangat & Hindari Makan Berat',
      detail:
        'Mandilah dengan air hangat sekitar 30 menit sebelum jadwal massage spa untuk membuka pori-pori sekaligus melemaskan otot awal. Hindari makan besar setidaknya satu jam sebelumnya agar tubuh merasa ringan selama posisi telungkup saat sesi body to body.',
    },
    {
      phase: 'Sebelum Sesi',
      title: 'Sampaikan Preferensi & Riwayat Alergi',
      detail:
        'Komunikasikan secara terbuka kepada staf massage spa jika Anda memiliki alergi kacang, kulit sensitif, cedera bahu, atau preferensi tingkat tekanan tertentu. Konsultasi singkat ini memastikan terapi body to body berlangsung aman dan tepat sasaran.',
    },
    {
      phase: 'Saat Sesi',
      title: 'Atur Pernapasan Panjang & Lepaskan Ketegangan',
      detail:
        'Selama pijat tubuh ke tubuh berlangsung, fokuslah pada napas perut yang perlahan. Jangan ragu memberi tahu terapis bila suhu ruangan terasa terlalu dingin atau tekanan perlu disesuaikan agar manfaat relaksasi dapat dicapai optimal.',
    },
    {
      phase: 'Setelah Sesi',
      title: 'Rehidrasi dengan Air Putih atau Teh Herbal',
      detail:
        'Seusai meninggalkan ruang perawatan massage spa, luangkan waktu 10 hingga 15 menit untuk duduk tenang sambil menikmati air putih atau teh jahe hangat. Hindari langsung mengemudi jauh atau berolahraga berat agar efek tenang dari body to body bertahan hingga waktu tidur.',
    },
  ],

  etiquetteRules: [
    {
      index: '01',
      title: 'Prioritaskan Legalitas & Reputasi Spa',
      detail:
        'Pilih penyedia massage spa yang memiliki informasi layanan transparan, profil bisnis jelas, serta ulasan pelanggan autentik. Tempat profesional selalu menempatkan kenyamanan, keamanan, dan privasi tamu sebagai standar utama dalam layanan body to body.',
    },
    {
      index: '02',
      title: 'Periksa Standar Higienitas Linen & Ruangan',
      detail:
        'Pastikan sprei, handuk katun, dan alas ranjang selalu diganti baru untuk setiap tamu. Pada sesi body to body yang menggunakan minyak hangat atau gel rumput laut, kebersihan kamar mandi dalam suite dan kualitas sanitasi permukaan merupakan syarat mutlak.',
    },
    {
      index: '03',
      title: 'Batasan Profesional & Persetujuan Jelas',
      detail:
        'Setiap layanan massage spa berkualitas menjunjung tinggi etika komunikasi dan batas profesionalisme yang tegas. Tamu maupun terapis memiliki hak yang setara untuk merasa dihormati sepanjang durasi pijat tubuh ke tubuh.',
    },
    {
      index: '04',
      title: 'Perhatikan Kondisi Kesehatan Khusus',
      detail:
        'Tunda sesi body to body jika Anda sedang mengalami demam tinggi, peradangan kulit terbuka, infeksi menular, atau kondisi medis tertentu yang memerlukan rekomendasi dokter. Konsultasikan riwayat kesehatan terlebih dahulu dengan pihak massage spa.',
    },
  ],

  faqs: [
    {
      question:
        'Apa perbedaan utama pijat body to body dengan pijat tradisional atau Swedish?',
      answer:
        'Pijat tradisional dan Swedish berfokus pada tekanan jari, telapak tangan, serta siku untuk mengurai ketegangan otot secara spesifik. Sebaliknya, body to body menggunakan permukaan tubuh yang lebih luas dengan gerakan meluncur berkesinambungan dan media pelumas hangat untuk memberikan sensasi relaksasi menyeluruh bagi sistem saraf.',
    },
    {
      question:
        'Berapa lama durasi ideal untuk satu sesi massage spa body to body?',
      answer:
        'Durasi paling ideal untuk sesi body to body di massage spa profesional adalah 90 hingga 120 menit. Rentang waktu ini memberi ruang yang cukup untuk tahap pemanasan, transisi gerakan berirama, pelepasan ketegangan tanpa tergesa-gesa, serta waktu istirahat pasca-terapi dengan teh herbal hangat.',
    },
    {
      question: 'Jenis minyak atau gel apa yang paling aman untuk kulit sensitif?',
      answer:
        'Untuk kulit sensitif, minyak jojoba organik atau gel berbahan dasar rumput laut murni tanpa pewangi sintetis sangat direkomendasikan. Keduanya bersifat hipoalergenik, mudah dibersihkan dengan air hangat, dan tidak menyumbat pori-pori selama sesi body to body.',
    },
    {
      question:
        'Bagaimana cara memastikan tempat massage spa yang dipilih aman dan profesional?',
      answer:
        'Pastikan tempat massage spa memiliki izin operasional jelas, standar sanitasi linen sekali ganti, ulasan pelanggan yang terverifikasi, serta konsultasi kesehatan awal mengenai riwayat alergi dan batasan kenyamanan sebelum sesi body to body dimulai.',
    },
    {
      question:
        'Apakah pijat tubuh ke tubuh cocok untuk mengatasi kelelahan akibat stres kerja?',
      answer:
        'Ya. Sentuhan ritmis dan luas pada terapi body to body membantu merangsang respons sistem saraf parasimpatis, menurunkan kadar kortisol, serta mendorong pelepasan hormon oksitosin dan endorfin yang sangat efektif meredakan kelelahan mental.',
    },
    {
      question: 'Apa yang sebaiknya dilakukan setelah menyelesaikan sesi massage spa?',
      answer:
        'Minumlah air putih atau teh jahe hangat dalam jumlah cukup untuk membantu hidrasi, hindari aktivitas fisik berat selama beberapa jam, dan beri tubuh waktu beristirahat tenang agar manfaat relaksasi dari massage spa bertahan lebih lama.',
    },
  ],

  conclusionParagraphs: [
    'Pada akhirnya, pijat tubuh ke tubuh adalah seni merawat tubuh melalui ritme, kehangatan, dan kehadiran penuh. Ketika dilakukan dengan teknik yang terlatih, minyak botani berkualitas, serta standar etika yang tinggi, pengalaman body to body di sebuah massage spa profesional mampu menjadi jeda pemulihan yang sangat berharga bagi fisik maupun pikiran.',
    'Jika Anda sedang mencari inspirasi, informasi layanan, atau kemudahan menjadwalkan pengalaman massage spa serta perawatan body to body secara praktis melalui ponsel, jelajahi aplikasi rekomendasi kami di Google Play Store dan mulailah merancang rutinitas relaksasi yang lebih seimbang hari ini.',
  ],

  seoKeywords: [
    'body to body massage',
    'pijat tubuh ke tubuh',
    'massage spa',
    'manfaat body to body',
    'teknik pijat body to body',
    'minyak pijat alami',
    'gel nuru rumput laut',
    'etika massage spa',
    'spa relaksasi indonesia',
  ],
};
