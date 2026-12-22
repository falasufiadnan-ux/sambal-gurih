export type VariantId = 'bawang-klasik' | 'terasi-bakar' | 'cabai-hijau';

export interface ProductVariant {
  id: VariantId;
  name: string;
  price: number;
  volume: string;
  spiceLevel: number;
  spiceLabel: string;
  character: string;
  description: string;
  pairings: string[];
  accentHex: string;
  /** Ganti URL ini jika ingin memakai foto produk asli sendiri */
  imageUrl: string;
  imageAlt: string;
  assetSlotHint: string;
}

export interface ProductPackage {
  id: string;
  name: string;
  priceLabel: string;
  detailLine: string;
  description: string;
  waMessage: string;
}

export interface AdvantageItem {
  number: string;
  title: string;
  text: string;
}

export interface ProductionStep {
  step: number;
  title: string;
  desc: string;
}

export interface RecipeItem {
  slug: string;
  code: string;
  title: string;
  mainIngredient: string;
  spiceLevel: number;
  spiceLabel: string;
  cookTimeMinutes: number;
  cookTimeLabel: string;
  dishType: string;
  dietTags: string[];
  recommendedVariantId: VariantId;
  recommendedVariant: string;
  servings: string;
  summary: string;
  ingredients: string[];
  steps: string[];
  /** Opsional: ganti atau isi URL foto resep asli jika sudah tersedia */
  imageUrl?: string;
  imageAlt?: string;
  cardTone: 'warm-red' | 'deep-crimson' | 'fresh-leaf';
}

export const HERO_IMAGE_URL = '/src/assets/images/hero_sambal_collection_1797904937996.jpg';

export const PRODUCTS: ProductVariant[] = [
  {
    id: 'bawang-klasik',
    name: 'Bawang Klasik',
    price: 25000,
    volume: '100 ml',
    spiceLevel: 3,
    spiceLabel: 'Pedas Sedang',
    character: 'Gurih aromatik, seimbang untuk makan harian',
    description:
      'Sambal bawang matang dengan cita rasa gurih yang seimbang dan pedas sedang (level 3/5). Cocok untuk nasi hangat, ayam goreng, dan mi.',
    pairings: ['Nasi hangat', 'Ayam goreng', 'Mi goreng / mi kuah', 'Telur ceplok'],
    accentHex: '#D62D1B',
    imageUrl: '/src/assets/images/variant_bawang_klasik_1797904939885.jpg',
    imageAlt: 'Botol 100 ml Sambal Gurih Enyoy varian Bawang Klasik dengan bawang merah dan cabai merah segar',
    assetSlotHint: 'produk-bawang-klasik.jpg',
  },
  {
    id: 'terasi-bakar',
    name: 'Terasi Bakar',
    price: 25000,
    volume: '100 ml',
    spiceLevel: 4,
    spiceLabel: 'Pedas Tinggi',
    character: 'Aroma terasi kuat, gurih umami yang dalam',
    description:
      'Perpaduan cabai pilihan, bawang, dan terasi bakar beraroma kuat dengan pedas tinggi (level 4/5). Pas untuk lalapan, ikan goreng, dan tumisan.',
    pairings: ['Lalapan & ikan goreng', 'Tumis kangkung', 'Nasi goreng kampung', 'Lele penyet'],
    accentHex: '#8B1A10',
    imageUrl: '/src/assets/images/variant_terasi_bakar_1797904940402.jpg',
    imageAlt: 'Botol 100 ml Sambal Gurih Enyoy varian Terasi Bakar dengan sendok kayu dan cabai bakar',
    assetSlotHint: 'produk-terasi-bakar.jpg',
  },
  {
    id: 'cabai-hijau',
    name: 'Cabai Hijau',
    price: 25000,
    volume: '100 ml',
    spiceLevel: 4,
    spiceLabel: 'Pedas Tajam',
    character: 'Segar cabai hijau dengan pedas tajam yang bersih',
    description:
      'Diolah dari cabai hijau segar tanpa pewarna buatan untuk sensasi pedas tajam (level 4/5). Paling cocok untuk gorengan dan bakso.',
    pairings: ['Gorengan (mendoan, tahu isi)', 'Bakso kuah', 'Cah sayuran'],
    accentHex: '#2E7D32',
    imageUrl: '/src/assets/images/variant_cabai_hijau_1797904939426.jpg',
    imageAlt: 'Botol 100 ml Sambal Gurih Enyoy varian Cabai Hijau dengan daun jeruk dan cabai hijau segar',
    assetSlotHint: 'produk-cabai-hijau.jpg',
  },
];

export const PACKAGES: ProductPackage[] = [
  {
    id: 'paket-3-varian',
    name: 'Paket 3 Varian',
    priceLabel: 'Rp70.000',
    detailLine: 'Hemat Rp5.000 · 3 botol x 100 ml',
    description:
      'Berisi 1 botol Bawang Klasik, 1 botol Terasi Bakar, dan 1 botol Cabai Hijau. Cara paling pas untuk mengenal seluruh karakter pedas Enyoy.',
    waMessage:
      'Halo Sambal Gurih Enyoy, saya ingin pesan Paket 3 Varian (Rp70.000). Mohon info ketersediaan dan cara pembayarannya.',
  },
  {
    id: 'paket-enyoy-bulanan',
    name: 'Paket Enyoy Bulanan',
    priceLabel: 'Rp65.000 / bulan',
    detailLine: 'Langganan 3 botol · Varian bergilir',
    description:
      'Langganan rutin setiap bulan berisi 3 botol kemasan 100 ml dengan kombinasi varian bergilir agar stok lauk kos atau rumah selalu aman.',
    waMessage:
      'Halo Sambal Gurih Enyoy, saya tertarik mendaftar langganan Paket Enyoy Bulanan (Rp65.000/bulan, 3 botol varian bergilir). Mohon informasi jadwal pengirimannya.',
  },
  {
    id: 'preorder-hampers',
    name: 'Pre-Order & Hampers Hari Raya',
    priceLabel: 'Sesuai pesanan',
    detailLine: 'Batch musiman · Kartu resep literasi',
    description:
      'Layanan pre-order batch produksi maupun bingkisan hampers hari raya dengan kemasan rapi dan sisipan kartu resep pilihan untuk keluarga atau kolega.',
    waMessage:
      'Halo Sambal Gurih Enyoy, saya ingin menanyakan jadwal Pre-Order atau pemesanan Hampers Hari Raya.',
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    number: '01',
    title: 'Label Informatif & Skala Pedas 1–5',
    text: 'Setiap botol mencantumkan level kepedasan, saran pasangan lauk, tanggal produksi, dan kode batch agar rasa pedas mudah dipahami sebelum dibeli.',
  },
  {
    number: '02',
    title: 'Katalog Resep Ber-Metadata',
    text: 'Terhubung dengan 12 resep rumahan terindeks berdasarkan bahan utama, tingkat pedas, waktu masak, jenis hidangan, dan kebutuhan diet.',
  },
  {
    number: '03',
    title: 'Tanya Enyoy Berbasis Katalog',
    text: 'Asisten AI membantu mencocokkan bahan di dapur dan selera pedasmu hanya dari data produk dan katalog resep resmi di situs ini.',
  },
  {
    number: '04',
    title: 'Bahan Segar Tanpa Pengawet Buatan',
    text: 'Dimasak dari bahan segar tanpa pengawet dan pewarna buatan, dikemas praktis dalam botol 100 ml yang pas untuk mahasiswa dan keluarga kecil.',
  },
  {
    number: '05',
    title: 'Berdampak Lewat Rak Aksara',
    text: 'Rp1.000 dari setiap botol terjual disisihkan secara transparan untuk pengadaan buku taman baca komunitas.',
  },
];

export const PRODUCTION_STEPS: ProductionStep[] = [
  { step: 1, title: 'Seleksi & Pengadaan Bahan', desc: 'Memilih cabai, bawang, dan bumbu segar berkualitas dari pemasok pasar induk di Jakarta Timur.' },
  { step: 2, title: 'Sortasi & Pencucian', desc: 'Memisahkan bahan terbaik lalu mencucinya hingga bersih dari kotoran sebelum diolah.' },
  { step: 3, title: 'Pengupasan, Penirisan & Pemotongan', desc: 'Mengupas bawang dan meniriskan bahan sampai kering agar kadar air terkendali.' },
  { step: 4, title: 'Penghalusan Kasar Bahan', desc: 'Menghaluskan bahan dengan tekstur kasar seimbang agar karakter sambal bawang tetap terasa.' },
  { step: 5, title: 'Penumisan Bumbu Hingga Matang', desc: 'Menumis hingga bumbu tanak, harum, dan lebih terjaga mutunya secara alami.' },
  { step: 6, title: 'Uji Rasa & Pengendalian Kebersihan', desc: 'Pengecekan konsistensi rasa, tingkat kepedasan, dan kebersihan alat sebelum dikemas.' },
  { step: 7, title: 'Pengisian Panas (Hot Filling)', desc: 'Mengisi sambal ke dalam botol 100 ml yang bersih dan telah dipersiapkan.' },
  { step: 8, title: 'Penutupan & Penyegelan', desc: 'Menutup rapat botol dan memasang segel pelindung agar aman selama pengiriman.' },
  { step: 9, title: 'Pelabelan, QR Resep & Kode Batch', desc: 'Menempelkan label skala pedas, tanggal produksi, kode batch, dan tautan katalog resep.' },
  { step: 10, title: 'Penyimpanan & Distribusi', desc: 'Menyimpan di ruang bersih lalu mengemas paket secara aman sebelum dikirim ke pelanggan.' },
];

export const RECIPES: RecipeItem[] = [
  {
    slug: 'ayam-goreng-lengkuas-bawang-klasik',
    code: 'RES-01',
    title: 'Ayam Goreng Lengkuas & Sambal Bawang Klasik',
    mainIngredient: 'Ayam',
    spiceLevel: 3,
    spiceLabel: 'Pedas Sedang',
    cookTimeMinutes: 40,
    cookTimeLabel: '> 30 Menit',
    dishType: 'Lauk Utama',
    dietTags: ['Tinggi Protein', 'Reguler'],
    recommendedVariantId: 'bawang-klasik',
    recommendedVariant: 'Bawang Klasik',
    servings: '3–4 porsi',
    summary: 'Ayam ungkep berbumbu lengkuas gurih dengan serundeng renyah yang berjodoh dengan pedas sedang Bawang Klasik.',
    ingredients: [
      '500 gr daging ayam potong',
      '100 gr lengkuas muda parut',
      '4 siung bawang putih & 2 butir kemiri halus',
      '1 sdt ketumbar bubuk & 1 batang serai',
      'Garam dan air secukupnya',
      '2–3 sdm Sambal Gurih Enyoy Bawang Klasik',
    ],
    steps: [
      'Ungkep ayam bersama bumbu halus, lengkuas parut, serai, dan garam hingga air menyusut dan bumbu meresap.',
      'Goreng ayam dan remah lengkuas secara terpisah hingga kuning keemasan.',
      'Sajikan ayam goreng hangat dengan taburan serundeng lengkuas dan cocolan Sambal Bawang Klasik.',
    ],
    imageUrl: '/src/assets/images/recipe_ayam_lengkuas_1797904940697.jpg',
    imageAlt: 'Ayam goreng lengkuas dengan taburan serundeng, nasi hangat, lalapan, dan Sambal Bawang Klasik',
    cardTone: 'warm-red',
  },
  {
    slug: 'nasi-telur-ceplok-krispi-anak-kos',
    code: 'RES-02',
    title: 'Nasi Telur Ceplok Krispi Anak Kos',
    mainIngredient: 'Telur',
    spiceLevel: 3,
    spiceLabel: 'Pedas Sedang',
    cookTimeMinutes: 10,
    cookTimeLabel: '≤ 15 Menit',
    dishType: 'Sarapan & Mi',
    dietTags: ['Hemat Anak Kos', 'Tinggi Protein', 'Tanpa Daging Merah'],
    recommendedVariantId: 'bawang-klasik',
    recommendedVariant: 'Bawang Klasik',
    servings: '1 porsi',
    summary: 'Menu andalan 10 menit: telur pinggir garing, kecap manis tipis, dan sambal bawang gurih di atas nasi hangat.',
    ingredients: [
      '1 piring nasi putih hangat',
      '2 butir telur ayam',
      '1 sdm kecap manis',
      '1 batang daun bawang iris (opsional)',
      '1–2 sdt Sambal Gurih Enyoy Bawang Klasik',
    ],
    steps: [
      'Panaskan sedikit minyak dengan api sedang-besar, ceplok telur hingga bagian pinggirnya renyah.',
      'Letakkan telur di atas nasi hangat, beri sedikit kecap manis dan irisan daun bawang.',
      'Tambahkan Sambal Bawang Klasik di sampingnya dan siap disantap.',
    ],
    cardTone: 'warm-red',
  },
  {
    slug: 'mi-goreng-tek-tek-rumahan',
    code: 'RES-03',
    title: 'Mi Goreng Tek-Tek Rumahan',
    mainIngredient: 'Mi & Nasi',
    spiceLevel: 3,
    spiceLabel: 'Pedas Sedang',
    cookTimeMinutes: 20,
    cookTimeLabel: '15–30 Menit',
    dishType: 'Sarapan & Mi',
    dietTags: ['Hemat Anak Kos', 'Tanpa Daging Merah'],
    recommendedVariantId: 'bawang-klasik',
    recommendedVariant: 'Bawang Klasik',
    servings: '2 porsi',
    summary: 'Mi goreng manis-gurih ala gerobak malam yang makin kaya rasa saat diaduk bersama Sambal Bawang Klasik.',
    ingredients: [
      '2 keping mi telur, rebus setengah matang',
      '2 butir telur orak-arik',
      'Segenggam sawi hijau & kol iris',
      '2 sdm kecap manis & 1 sdm saus tiram',
      '2 sdm Sambal Gurih Enyoy Bawang Klasik',
    ],
    steps: [
      'Tumis telur orak-arik, masukkan sawi dan kol hingga sedikit layu.',
      'Masukkan mi rebus, kecap manis, saus tiram, dan 1 sdm Sambal Bawang Klasik lalu aduk rata dengan api besar.',
      'Sajikan hangat dengan tambahan 1 sdm Sambal Bawang Klasik di pinggir piring.',
    ],
    cardTone: 'warm-red',
  },
  {
    slug: 'tempe-mendoan-hangat-cabai-hijau',
    code: 'RES-04',
    title: 'Tempe Mendoan Hangat Cocol Cabai Hijau',
    mainIngredient: 'Tahu & Tempe',
    spiceLevel: 4,
    spiceLabel: 'Pedas Tajam',
    cookTimeMinutes: 15,
    cookTimeLabel: '≤ 15 Menit',
    dishType: 'Gorengan & Camilan',
    dietTags: ['Vegetarian/Nabati', 'Hemat Anak Kos'],
    recommendedVariantId: 'cabai-hijau',
    recommendedVariant: 'Cabai Hijau',
    servings: '3–4 porsi',
    summary: 'Tempe lembut berbalut tepung daun bawang yang segar dicocol pedas tajam Sambal Cabai Hijau.',
    ingredients: [
      '1 papan tempe iris tipis lebar',
      '5 sdm tepung terigu & 1 sdm tepung beras',
      '2 batang daun bawang iris halus',
      '1/2 sdt ketumbar bubuk, garam, dan air secukupnya',
      '2 sdm Sambal Gurih Enyoy Cabai Hijau',
    ],
    steps: [
      'Campurkan tepung, ketumbar, garam, daun bawang, dan air hingga menjadi adonan agak encer.',
      'Celupkan tempe ke adonan lalu goreng sebentar di minyak panas hingga bagian luar matang namun tetap empuk.',
      'Tiriskan dan sajikan segera bersama Sambal Cabai Hijau.',
    ],
    imageUrl: '/src/assets/images/recipe_tempe_mendoan_1797904942939.jpg',
    imageAlt: 'Tempe mendoan hangat bertabur daun bawang dengan Sambal Cabai Hijau di mangkuk kecil',
    cardTone: 'fresh-leaf',
  },
  {
    slug: 'bakso-kuah-bening-pedas-segar',
    code: 'RES-05',
    title: 'Bakso Kuah Bening Pedas Segar',
    mainIngredient: 'Daging/Bakso',
    spiceLevel: 4,
    spiceLabel: 'Pedas Tajam',
    cookTimeMinutes: 20,
    cookTimeLabel: '15–30 Menit',
    dishType: 'Hidangan Berkuah',
    dietTags: ['Tinggi Protein', 'Reguler'],
    recommendedVariantId: 'cabai-hijau',
    recommendedVariant: 'Cabai Hijau',
    servings: '2 porsi',
    summary: 'Kuah kaldu bening gurih berubah segar dan tajam pedasnya begitu bertemu Sambal Cabai Hijau.',
    ingredients: [
      '12 butir bakso sapi siap olah',
      '600 ml air atau kaldu sapi',
      '2 siung bawang putih goreng memarkan, garam, dan merica',
      'Mi kuning/bihun rebus, seledri, dan bawang goreng',
      '2 sdt Sambal Gurih Enyoy Cabai Hijau',
    ],
    steps: [
      'Rebus air bersama bawang putih memar, garam, dan merica hingga mendidih.',
      'Masukkan bakso dan masak hingga mengapung serta kuah harum.',
      'Tuang ke mangkuk berisi mi/bihun, taburi seledri & bawang goreng, lalu aduk dengan Sambal Cabai Hijau.',
    ],
    cardTone: 'fresh-leaf',
  },
  {
    slug: 'tahu-isi-crispy-cabai-hijau',
    code: 'RES-06',
    title: 'Tahu Isi Crispy Pedas Cabai Hijau',
    mainIngredient: 'Tahu & Tempe',
    spiceLevel: 4,
    spiceLabel: 'Pedas Tajam',
    cookTimeMinutes: 25,
    cookTimeLabel: '15–30 Menit',
    dishType: 'Gorengan & Camilan',
    dietTags: ['Vegetarian/Nabati', 'Tanpa Daging Merah'],
    recommendedVariantId: 'cabai-hijau',
    recommendedVariant: 'Cabai Hijau',
    servings: '4 porsi',
    summary: 'Tahu pong isi tumisan wortel-tauge yang renyah di luar, pas sekali dengan sensasi pedas tajam Cabai Hijau.',
    ingredients: [
      '8 buah tahu pong/tahu cokelat, belah satu sisi',
      '100 gr tauge & 1 buah wortel serut',
      '2 siung bawang putih cincang, garam, dan lada',
      '6 sdm tepung bumbu serbaguna & air dingin',
      '3 sdm Sambal Gurih Enyoy Cabai Hijau',
    ],
    steps: [
      'Tumis bawang putih, wortel, dan tauge sebentar dengan garam dan lada, lalu isikan ke dalam tahu.',
      'Celupkan tahu isi ke adonan tepung encer dan goreng hingga keemasan renyah.',
      'Sajikan hangat dengan cocolan Sambal Cabai Hijau.',
    ],
    cardTone: 'fresh-leaf',
  },
  {
    slug: 'tumis-kangkung-terasi-bakar',
    code: 'RES-07',
    title: 'Tumis Kangkung Terasi Bakar',
    mainIngredient: 'Sayuran',
    spiceLevel: 4,
    spiceLabel: 'Pedas Tinggi',
    cookTimeMinutes: 12,
    cookTimeLabel: '≤ 15 Menit',
    dishType: 'Lauk Utama',
    dietTags: ['Vegetarian/Nabati', 'Hemat Anak Kos', 'Tanpa Daging Merah'],
    recommendedVariantId: 'terasi-bakar',
    recommendedVariant: 'Terasi Bakar',
    servings: '2 porsi',
    summary: 'Cah kangkung renyah cepat saji yang langsung wangi berkat satu sendok Sambal Terasi Bakar.',
    ingredients: [
      '1 ikat kangkung segar, siangi',
      '2 siung bawang putih iris tipis',
      '1 sdm saus tiram (opsional) & sedikit air',
      '1–2 sdm Sambal Gurih Enyoy Terasi Bakar',
    ],
    steps: [
      'Tumis bawang putih dan Sambal Terasi Bakar dengan api besar hingga harum.',
      'Masukkan kangkung dan sedikit air, aduk cepat sekitar 2 menit agar tetap hijau dan renyah.',
      'Tambahkan saus tiram bila suka, aduk rata, dan sajikan segera.',
    ],
    cardTone: 'deep-crimson',
  },
  {
    slug: 'ikan-kembung-goreng-lalapan-terasi',
    code: 'RES-08',
    title: 'Ikan Kembung Goreng & Lalapan Segar',
    mainIngredient: 'Ikan & Seafood',
    spiceLevel: 4,
    spiceLabel: 'Pedas Tinggi',
    cookTimeMinutes: 25,
    cookTimeLabel: '15–30 Menit',
    dishType: 'Lauk Utama',
    dietTags: ['Tinggi Protein', 'Tanpa Daging Merah'],
    recommendedVariantId: 'terasi-bakar',
    recommendedVariant: 'Terasi Bakar',
    servings: '2 porsi',
    summary: 'Ikan kembung gurih bumbu kunyit dipadu timun, kemangi, dan aroma kuat Sambal Terasi Bakar.',
    ingredients: [
      '2 ekor ikan kembung, bersihkan dan kerat',
      '1 sdt kunyit bubuk, 1 sdt ketumbar, bawang putih halus & garam',
      'Lalapan: timun, kol, dan daun kemangi',
      '3 sdm Sambal Gurih Enyoy Terasi Bakar',
    ],
    steps: [
      'Lumuri ikan dengan bumbu marinasi selama 10 menit.',
      'Goreng ikan dalam minyak panas hingga garing merata.',
      'Tata bersama lalapan segar dan Sambal Terasi Bakar.',
    ],
    cardTone: 'deep-crimson',
  },
  {
    slug: 'nasi-goreng-kampung-terasi-bakar',
    code: 'RES-09',
    title: 'Nasi Goreng Kampung Terasi Bakar',
    mainIngredient: 'Mi & Nasi',
    spiceLevel: 4,
    spiceLabel: 'Pedas Tinggi',
    cookTimeMinutes: 15,
    cookTimeLabel: '≤ 15 Menit',
    dishType: 'Sarapan & Mi',
    dietTags: ['Hemat Anak Kos', 'Tanpa Daging Merah'],
    recommendedVariantId: 'terasi-bakar',
    recommendedVariant: 'Terasi Bakar',
    servings: '2 porsi',
    summary: 'Nasi goreng praktis tanpa mengulek bumbu — cukup tumis dengan Sambal Terasi Bakar untuk aroma sedap.',
    ingredients: [
      '2 piring nasi putih dingin',
      '2 butir telur kocok lepas',
      '2 sdm Sambal Gurih Enyoy Terasi Bakar',
      '1 batang daun bawang iris & sedikit garam',
    ],
    steps: [
      'Buat telur orak-arik di wajan panas, lalu masukkan Sambal Terasi Bakar.',
      'Masukkan nasi dingin dan garam, aduk dengan api besar hingga nasi beraroma sedap.',
      'Taburkan daun bawang, aduk sebentar, dan sajikan hangat.',
    ],
    cardTone: 'deep-crimson',
  },
  {
    slug: 'telur-dadar-padang-tebal-praktis',
    code: 'RES-10',
    title: 'Telur Dadar Padang Tebal Praktis',
    mainIngredient: 'Telur',
    spiceLevel: 3,
    spiceLabel: 'Pedas Sedang',
    cookTimeMinutes: 20,
    cookTimeLabel: '15–30 Menit',
    dishType: 'Lauk Utama',
    dietTags: ['Hemat Anak Kos', 'Tinggi Protein', 'Tanpa Daging Merah'],
    recommendedVariantId: 'bawang-klasik',
    recommendedVariant: 'Bawang Klasik',
    servings: '3 porsi',
    summary: 'Dadar tebal berempah daun jeruk dan daun bawang yang nikmat disandingkan dengan Sambal Bawang Klasik.',
    ingredients: [
      '4 butir telur ayam',
      '2 sdm tepung beras larutkan dengan 2 sdm air',
      '2 batang daun bawang & 2 lembar daun jeruk iris halus',
      '1 sdt Sambal Bawang Klasik (campur ke kocokan) + 2 sdm untuk cocolan',
    ],
    steps: [
      'Kocok telur bersama larutan tepung beras, daun bawang, daun jeruk, garam, dan 1 sdt Sambal Bawang Klasik.',
      'Goreng dengan api kecil di wajan kecil tertutup hingga bagian dalam matang tebal dan luar garing.',
      'Potong-potong dan sajikan bersama Sambal Bawang Klasik.',
    ],
    cardTone: 'warm-red',
  },
  {
    slug: 'cah-tauge-tahu-putih-kilat',
    code: 'RES-11',
    title: 'Cah Tauge Tahu Putih Kilat',
    mainIngredient: 'Sayuran',
    spiceLevel: 4,
    spiceLabel: 'Pedas Tajam',
    cookTimeMinutes: 12,
    cookTimeLabel: '≤ 15 Menit',
    dishType: 'Lauk Utama',
    dietTags: ['Vegetarian/Nabati', 'Hemat Anak Kos', 'Tanpa Daging Merah'],
    recommendedVariantId: 'cabai-hijau',
    recommendedVariant: 'Cabai Hijau',
    servings: '2 porsi',
    summary: 'Sayuran segar dengan tahu putih lembut yang diberi aksen pedas segar Cabai Hijau.',
    ingredients: [
      '150 gr tauge segar',
      '2 buah tahu putih potong dadu, goreng setengah matang',
      '2 siung bawang putih & 1 batang daun bawang',
      '1,5 sdm Sambal Gurih Enyoy Cabai Hijau & sejumput garam',
    ],
    steps: [
      'Tumis bawang putih hingga harum, masukkan tahu dan Sambal Cabai Hijau.',
      'Masukkan tauge dan daun bawang, aduk cepat 1–2 menit hingga tauge layu ringan namun tetap renyah.',
      'Koreksi rasa dan sajikan dengan nasi hangat.',
    ],
    cardTone: 'fresh-leaf',
  },
  {
    slug: 'lele-goreng-sambal-terasi-penyet',
    code: 'RES-12',
    title: 'Lele Goreng Sambal Terasi Penyet',
    mainIngredient: 'Ikan & Seafood',
    spiceLevel: 4,
    spiceLabel: 'Pedas Tinggi',
    cookTimeMinutes: 25,
    cookTimeLabel: '15–30 Menit',
    dishType: 'Lauk Utama',
    dietTags: ['Tinggi Protein', 'Tanpa Daging Merah'],
    recommendedVariantId: 'terasi-bakar',
    recommendedVariant: 'Terasi Bakar',
    servings: '2 porsi',
    summary: 'Ikan lele goreng renyah dipenyet ringan bersama Sambal Terasi Bakar — menu rumahan klasik yang mantap.',
    ingredients: [
      '2 ekor ikan lele, bersihkan',
      'Bumbu marinasi: bawang putih, kunyit, ketumbar, garam',
      '3 sdm Sambal Gurih Enyoy Terasi Bakar',
      'Kemangi dan irisan timun secukupnya',
    ],
    steps: [
      'Marinasi lele selama 15 menit lalu goreng dalam minyak panas hingga garing.',
      'Letakkan lele di atas piring saji, beri Sambal Terasi Bakar di atasnya lalu tekan perlahan.',
      'Lengkapi dengan kemangi dan irisan timun segar.',
    ],
    cardTone: 'deep-crimson',
  },
];
