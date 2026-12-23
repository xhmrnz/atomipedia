import { elements } from './elements.js';
import { t } from './i18n.js';
import { english } from './reactions.en.js';

// Each entry describes one possible outcome under the stated conditions.
// An element selection describes species, not amounts. Never infer a reaction
// from just a subset of a selection or treat missing data as evidence of safety.
const textbook = 'https://openstax.org/books/chemistry-2e/pages/';
const webElements = element => 'https://www.webelements.com/' + element + '/chemistry.html';
const guide = 'https://www.chemguide.co.uk/';
const sources = {
  hydrogen: textbook + '18-5-occurrence-preparation-and-compounds-of-hydrogen',
  oxygen: textbook + '18-9-occurrence-preparation-and-compounds-of-oxygen',
  nitrogen: 'https://openstax.org/books/chemistry/pages/18-7-occurrence-preparation-and-properties-of-nitrogen',
  noble: textbook + '18-12-occurrence-preparation-and-properties-of-the-noble-gases',
  nonmetals: textbook + '18-4-structure-and-general-properties-of-the-nonmetals',
  fuelCell: textbook + '17-5-batteries-and-fuel-cells',
  catalysis: 'https://openstax.org/books/chemistry-atoms-first-2e/pages/17-7-catalysis',
  equilibrium: 'https://openstax.org/books/chemistry-atoms-first/pages/13-3-shifting-equilibria-le-chateliers-principle',
  period3: guide + 'inorganic/period3/elementsreact.html',
  alkali: guide + 'inorganic/group1/reacto2.html',
  alkaline: guide + 'inorganic/group2/reacto2.html',
  burn: guide + '14to16/air/burning.html',
  copper: guide + 'igcse/homeschooling/extras2010/chapter7extras.html',
  ironCatalyst: guide + 'inorganic/transition/iron.html',
  ironSulfide: 'https://edu.rsc.org/representing-chemical-reactions/iron-and-sulfur-reaction/713.article',
  zincSulfide: 'https://edu.rsc.org/properties-of-elements-and-compounds/the-reaction-between-zinc-powder-and-sulfur/714.article',
  passivation: 'https://edu.rsc.org/experiments/anodising-aluminium/1918.article',
  alloys: 'https://chem.libretexts.org/Bookshelves/Introductory_Chemistry/Introductory_Chemistry_%28CK-12%29/08%3A_Ionic_and_Metallic_Bonding/8.12%3A_Alloys',
  stainless: 'https://worldstainless.org/wp-content/uploads/2025/02/What_is_Stainless_Steel_EN.pdf#page=2',
  gold: 'https://www.gold.org/about-gold/about-gold-jewellery',
};

const base = {
  kind: 'mixture', equation: '', source: '', effect: 'none', color: '#9cbedc',
  requiresActivation: false, condition: t('Room temperature, atmospheric pressure', 'Suhu ruang, tekanan atmosfer'),
};

function path(symbols, title, equation, condition, observation, explanation,
              source, effect, color, before = '') {
  return {
    ...base, kind: 'reaction', symbols: symbols.split(' '), title, equation,
    condition, observation, explanation, source, effect, color, before,
    requiresActivation: Boolean(before),
  };
}

function alloy(symbols, title, color, observation, explanation, source = sources.alloys) {
  return {
    ...base, kind: 'alloy', symbols: symbols.split(' '), title,
    effect: 'solid', color, source, observation, explanation,
    condition: 'Pengolahan metalurgi dengan komposisi tertentu',
    before: 'Pada suhu ruang, potongan bahan yang disatukan tetap terpisah.',
    requiresActivation: true,
  };
}

function inert(symbols, title, observation, explanation, source) {
  return { ...base, symbols: symbols.split(' '), title, observation, explanation, source };
}

const combustion = 'Pembakaran dalam oksigen';
const chloride = 'Reaksi logam dengan klorin kering';
const hot = 'Reaksi pada suhu tinggi';
const halogenNotice = 'Laju reaksi bergantung pada permukaan logam dan kondisi kontak. Campuran ini berbahaya.';
const oxidationNotice = 'Permukaan logam dapat teroksidasi lebih dulu. Model ini menyoroti pembakaran yang jauh lebih cepat.';
const heatNotice = 'Model ini menggambarkan reaksi pada suhu tinggi. Laju pada suhu ruang tidak dihitung.';
const ammonia = 'N₂ + 3H₂ ⇌ 2NH₃';
const water = '2H₂ + O₂ → 2H₂O';

const scenarios = [
  path('H O', 'Pembentukan air', water, 'Energi aktivasi, lalu pendinginan',
    'Energi dilepas sebagai panas. Uap air dapat mengembun menjadi tetes bening setelah mendingin.',
    'Dua molekul hidrogen dan satu molekul oksigen menyusun dua molekul air. Atomnya tetap sama, tetapi ikatannya berubah.',
    sources.hydrogen, 'water', '#77d6ff',
    'Kedua gas dapat bercampur tanpa langsung menjadi air. Campuran ini dapat meledak.'),
  path('Fe S', 'Besi(II) sulfida', '8Fe + S₈ → 8FeS', 'Pemanasan awal',
    'Campuran berpijar dan berubah menjadi padatan hitam.',
    'Dalam model ini, cincin belerang S₈ menyumbang delapan atom S. Setelah seluruh besi membentuk FeS, magnet tidak dapat memisahkannya kembali sebagai logam.',
    sources.ironSulfide, 'glow', '#ff884b',
    'Butiran besi dan belerang kuning masih terpisah. Magnet dapat menarik besi dari campuran.'),
  path('Na Cl', 'Natrium klorida', '2Na + Cl₂ → 2NaCl', chloride,
    'Nyala jingga menyertai terbentuknya garam berwarna putih.',
    'Atom natrium melepaskan elektron yang diterima klorin. Ion Na⁺ dan Cl⁻ tersusun dalam kisi kristal dengan perbandingan 1 banding 1.',
    sources.period3, 'glow', '#ffad45', halogenNotice),
  path('Mg O', 'Magnesium oksida', '2Mg + O₂ → 2MgO', combustion,
    'Magnesium memancarkan cahaya putih sangat terang dan menyisakan padatan putih.',
    'Oksigen bergabung dengan magnesium. Jika seluruh padatan tertampung, massanya lebih besar daripada massa magnesium semula.',
    sources.period3, 'glow', '#f2fcff', oxidationNotice),
  path('N H Fe', 'Amonia dengan katalis besi', ammonia, 'Proses Haber dengan katalis besi, suhu dan tekanan tinggi',
    'Sebagian N₂ dan H₂ berubah menjadi amonia. Besi tetap berperan sebagai katalis.',
    'Permukaan katalis mempercepat tercapainya kesetimbangan. Besi tidak habis dalam reaksi bersih sehingga lambangnya tidak muncul dalam persamaan.',
    sources.ironCatalyst, 'gas', '#bfd6ff',
    'Kontak dengan besi biasa pada suhu ruang tidak mewakili proses industri ini.'),
  alloy('Cu Sn', 'Perunggu', '#d68b4a',
    'Contoh paduan ini berwarna cokelat keemasan dan lebih keras daripada tembaga murni.',
    'Tembaga dan timah dapat membentuk perunggu dengan berbagai komposisi. Sifatnya yang mudah dicor menjadikannya pilihan untuk patung.'),
  inert('He O', 'Campuran heliox',
    'Helium dan oksigen tetap bercampur sebagai gas bening.',
    'Atom He dan molekul O₂ mempertahankan identitasnya. Kulit elektron helium yang terisi penuh membuatnya sangat sukar bereaksi.', sources.noble),
  path('O', 'Pembentukan ozon', '3O₂ → 2O₃', 'Radiasi ultraviolet di stratosfer',
    'Sebagian molekul O₂ berubah menjadi O₃. Keduanya tetap berupa gas.',
    'Energi sinar ultraviolet dapat memutus O₂. Atom oksigen bebas kemudian dapat bergabung dengan O₂ lain. Ozon di stratosfer menyerap ultraviolet, sementara ozon di dekat tanah mencemari udara.',
    sources.oxygen, 'gas', '#87aaff',
    'Pada kondisi ruang, sampel oksigen ini didominasi oleh molekul O₂.'),

  // Oxides, peroxides and superoxides. Products depend on the conditions.
  path('C O', 'Karbon dioksida', 'C + O₂ → CO₂', 'Pembakaran sempurna dengan oksigen cukup',
    'Karbon berpijar dan menyusut seiring terbentuknya gas tak berwarna.',
    'Grafit dan intan sama-sama tersusun dari karbon. Pembakaran sempurna keduanya menghasilkan CO₂. Kekurangan oksigen dapat menghasilkan karbon monoksida yang beracun.',
    sources.burn, 'gas', '#ffc281',
    'Karbon padat dan gas oksigen tidak langsung mengalami pembakaran pada suhu ruang.'),
  path('Fe O', 'Magnetit', '3Fe + 2O₂ → Fe₃O₄', 'Oksidasi besi pada suhu tinggi',
    'Besi berpijar dan dapat membentuk lapisan oksida hitam.',
    'Magnetit mengandung besi dengan bilangan oksidasi +2 dan +3. Ini salah satu hasil oksidasi besi. Karat merah kecokelatan biasanya terbentuk perlahan dengan bantuan kelembapan.',
    sources.burn, 'glow', '#ff9444',
    'Besi masif tidak langsung berpijar. Kelembapan dan luas permukaan memengaruhi laju oksidasi.'),
  path('Cu O', 'Tembaga(II) oksida', '2Cu + O₂ → 2CuO', 'Oksidasi termal dengan oksigen cukup',
    'Lapisan hitam menutupi warna merah kecokelatan pada permukaan tembaga.',
    'Pada jalur ini bilangan oksidasi Cu naik dari 0 menjadi +2. Pada kondisi lain dapat terbentuk Cu₂O dengan tembaga berbilangan oksidasi +1.',
    sources.copper, 'solid', '#485362',
    'Perubahan pada permukaan tembaga berlangsung perlahan pada suhu ruang.'),
  path('Zn O', 'Seng oksida', '2Zn + O₂ → 2ZnO', combustion,
    'Seng oksida tampak kuning saat panas dan menjadi putih setelah dingin.',
    'Perubahan warna akibat suhu ini dapat berbalik. Perubahan dari seng menjadi oksidanya melibatkan pembentukan senyawa baru.',
    webElements('zinc'), 'solid', '#fff4cb', oxidationNotice),
  path('Al O', 'Lapisan aluminium oksida', '4Al + 3O₂ → 2Al₂O₃', 'Permukaan aluminium baru pada suhu ruang',
    'Lapisan oksida yang sangat tipis cepat terbentuk. Kilap logam masih bisa terlihat.',
    'Lapisan rapat ini menghambat kontak oksigen dengan logam di bawahnya. Proses perlindungan permukaan tersebut disebut pasivasi.',
    sources.passivation, 'solid', '#dbe5ef'),
  path('Si O', 'Silikon dioksida', 'Si + O₂ → SiO₂', 'Oksidasi termal silikon',
    'Lapisan padat silika tumbuh pada permukaan silikon.',
    'Dalam silika padat, ikatan silikon dan oksigen membentuk jaringan luas. Rumus SiO₂ menyatakan perbandingan atom dalam jaringan itu.',
    sources.period3, 'solid', '#e1f6ff',
    'Permukaan silikon dapat memiliki lapisan oksida tipis. Pertumbuhannya meningkat saat dipanaskan.'),
  path('S O', 'Sulfur dioksida', 'S₈ + 8O₂ → 8SO₂', combustion,
    'Belerang terbakar dengan nyala biru dan menghasilkan gas tak berwarna.',
    'Cincin delapan atom belerang terurai dalam proses pembakaran. Tiap atom S dapat membentuk satu molekul SO₂. Gas ini beracun dan mengiritasi saluran napas.',
    sources.period3, 'glow', '#619cff',
    'Belerang padat berwarna kuning belum terbakar pada suhu ruang.'),
  path('P O', 'Fosfor(V) oksida', 'P₄ + 5O₂ → P₄O₁₀', 'Fosfor putih dalam oksigen berlebih',
    'Fosfor putih dapat menyala spontan dan membentuk asap partikel putih.',
    'Model ini memakai bentuk fosfor putih yang sangat reaktif. Dalam oksigen terbatas, fosfor(III) oksida juga dapat terbentuk. Fosfor merah memiliki reaktivitas berbeda.',
    sources.period3, 'glow', '#fff4d3'),
  path('Li O', 'Litium oksida', '4Li + O₂ → 2Li₂O', combustion,
    'Litium memancarkan warna merah dan menghasilkan padatan putih.',
    'Ion litium kecil menstabilkan oksida sederhana. Untuk menyeimbangkan muatan satu ion O²⁻ diperlukan dua ion Li⁺.',
    sources.alkali, 'glow', '#fc6278', oxidationNotice),
  path('Na O', 'Natrium peroksida', '2Na + O₂ → Na₂O₂', 'Salah satu jalur pembakaran natrium',
    'Terlihat nyala jingga dengan sisa padatan pucat.',
    'Pada peroksida, kedua atom oksigen tetap terikat dalam ion O₂²⁻. Natrium oksida Na₂O juga dapat terbentuk sehingga produk sebenarnya bisa berupa campuran.',
    sources.alkali, 'glow', '#ffa24a', oxidationNotice),
  path('K O', 'Kalium superoksida', 'K + O₂ → KO₂', 'Salah satu jalur oksidasi kalium',
    'Oksidasi berlangsung cepat. Dapat terbentuk padatan kekuningan.',
    'Satu ion K⁺ mengimbangi muatan satu ion superoksida O₂⁻. Produk lain yang mungkin terbentuk adalah kalium peroksida K₂O₂.',
    sources.alkali, 'solid', '#efcf77'),
  path('Ca O', 'Kalsium oksida', '2Ca + O₂ → 2CaO', combustion,
    'Terlihat cahaya terang dan terbentuk residu padat putih.',
    'Kalsium membentuk ion Ca²⁺. Ion ini berpasangan dengan O²⁻ dalam perbandingan satu banding satu pada kristal kalsium oksida, yang juga dikenal sebagai kapur tohor.',
    sources.alkaline, 'glow', '#ffd9c7', oxidationNotice),
  path('Sr O', 'Stronsium oksida', '2Sr + O₂ → 2SrO', 'Pembakaran pada tekanan biasa',
    'Cahaya putih dengan semburat merah menyertai pembentukan padatan oksida.',
    'Dalam kondisi yang dimodelkan, SrO menjadi produk utama. Tekanan oksigen yang tinggi juga dapat mendukung pembentukan stronsium peroksida.',
    sources.alkaline, 'glow', '#ffb2ad', oxidationNotice),
  path('Ba O', 'Barium peroksida', 'Ba + O₂ → BaO₂', 'Oksidasi termal barium dalam oksigen',
    'Terbentuk padatan yang dapat mengandung oksida dan peroksida sekaligus.',
    'Persamaan ini menyoroti jalur peroksida. Ba²⁺ dapat berpasangan dengan O₂²⁻ membentuk BaO₂, atau dengan O²⁻ membentuk BaO.',
    sources.alkaline, 'solid', '#e9e9dc', oxidationNotice),

  // Nitrogen chemistry. Independent reactions are shown separately rather
  // than picking a fictitious product ratio for a mixture in air.
  path('N H', 'Sintesis amonia', ammonia, 'Proses Haber dengan katalis, suhu dan tekanan tinggi',
    'Terbentuk amonia bersama gas nitrogen dan hidrogen yang masih tersisa.',
    'Tanda ⇌ menunjukkan reaksi dua arah. Pada kesetimbangan, laju pembentukan amonia sama dengan laju penguraiannya. Katalis mempercepat tercapainya keadaan itu.',
    sources.catalysis, 'gas', '#cddafa',
    'Ikatan rangkap tiga pada N₂ sangat kuat. Kedua gas tidak segera membentuk amonia pada suhu ruang.'),
  path('N O', 'Nitrogen monoksida', 'N₂ + O₂ ⇌ 2NO', 'Suhu sangat tinggi seperti di jalur petir',
    'Sedikit gas NO yang tidak berwarna terbentuk. Oksidasi lanjutan dapat menghasilkan NO₂ berwarna cokelat.',
    'Energi yang besar memungkinkan ikatan dalam N₂ dan O₂ tersusun ulang. Proses serupa juga terjadi pada suhu tinggi dalam mesin pembakaran.',
    sources.nitrogen, 'gas', '#becbff',
    'Seperti dua gas utama di udara, N₂ dan O₂ dapat berdampingan pada suhu ruang.'),
  path('Li N', 'Litium nitrida', '6Li + N₂ → 2Li₃N', 'Permukaan litium baru di atmosfer nitrogen',
    'Nitrogen dapat bereaksi pada permukaan litium membentuk lapisan padat.',
    'Litium termasuk sedikit logam yang dapat bereaksi langsung dengan N₂ pada suhu ruang. Tiga ion Li⁺ mengimbangi satu ion nitrida N³⁻.',
    sources.nitrogen, 'solid', '#b05a49'),
  path('Mg N', 'Magnesium nitrida', '3Mg + N₂ → Mg₃N₂', hot,
    'Magnesium mengikat nitrogen membentuk padatan nitrida.',
    'Ikatan rangkap tiga nitrogen sukar diputus. Ketika kisi kristal Mg₃N₂ terbentuk, susunan ion Mg²⁺ dan N³⁻ melepaskan energi.',
    sources.alkaline, 'solid', '#e2d992', heatNotice),
  path('Ca N', 'Kalsium nitrida', '3Ca + N₂ → Ca₃N₂', hot,
    'Sebagian gas nitrogen terikat dalam produk padat.',
    'Tiga ion Ca²⁺ menyeimbangkan dua ion N³⁻. Gas yang biasanya sukar bereaksi ini dapat membentuk nitrida dengan logam alkali tanah.',
    sources.alkaline, 'solid', '#bba184', heatNotice),
  path('Mg O N', 'Magnesium di udara', '2Mg + O₂ → 2MgO\n3Mg + N₂ → Mg₃N₂', 'Pembakaran magnesium di udara kering',
    'Nyala putih terang meninggalkan campuran padat yang terutama mengandung magnesium oksida.',
    'Sebagian magnesium juga mengikat nitrogen. Dua persamaan ini adalah jalur terpisah. Perbandingan akhir oksida dan nitrida bergantung pada kondisi pembakaran.',
    sources.alkaline, 'glow', '#fffceb', oxidationNotice),
  path('Ca O N', 'Kalsium di udara', '2Ca + O₂ → 2CaO\n3Ca + N₂ → Ca₃N₂', 'Pembakaran kalsium di udara kering',
    'Dua jenis senyawa padat dapat terbentuk bersamaan.',
    'Oksigen membentuk oksida dan nitrogen dapat membentuk nitrida. Setiap baris menunjukkan jalur tersendiri. Jumlah relatif kedua produk tidak ditentukan.',
    sources.alkaline, 'glow', '#ffd0b6', oxidationNotice),
  path('H O Pt', 'Sel bahan bakar hidrogen', water, 'Sel elektrokimia dengan elektrode berkatalis platina',
    'Dalam sel, reaksi menghasilkan air dan aliran listrik pada rangkaian luar.',
    'Di kedua elektrode, katalis berbasis Pt mempercepat reaksi. Elektron mengalir melalui rangkaian luar. Persamaan menunjukkan reaksi bersih tanpa mengonsumsi katalis.',
    sources.fuelCell, 'water', '#76dcf7',
    'Sel bahan bakar membutuhkan elektrode, elektrolit, dan rangkaian terpisah. Mencampurkan ketiga zat saja tidak menghasilkan sebuah sel.'),

  // Halides, hydrides and sulfides.
  path('Zn S', 'Seng sulfida', '8Zn + S₈ → 8ZnS', 'Reaksi dengan energi aktivasi awal',
    'Pelepasan energi yang cepat menghasilkan kilatan dan partikel putih.',
    'Seng dan belerang membentuk ZnS padat. Reaksi ini sangat eksoterm dan dapat berlangsung berbahaya.',
    sources.zincSulfide, 'glow', '#fff9e8',
    'Campuran dapat tampak tidak berubah, tetapi sangat berbahaya jika bereaksi.'),
  path('Li Cl', 'Litium klorida', '2Li + Cl₂ → 2LiCl', chloride,
    'Litium membentuk garam padat berwarna putih.',
    'Setiap atom litium dapat menyerahkan satu elektron. Satu molekul klorin menerima dua elektron dan menghasilkan dua ion klorida.',
    sources.alkali, 'solid', '#f1f6ff', halogenNotice),
  path('K Cl', 'Kalium klorida', '2K + Cl₂ → 2KCl', chloride,
    'Kalium bereaksi kuat dan menghasilkan padatan putih.',
    'Rumus KCl menunjukkan perbandingan ion K⁺ dan Cl⁻ dalam kisi. Rumusnya serupa dengan NaCl karena kedua logam berada dalam golongan alkali.',
    sources.alkali, 'solid', '#f4eeff', halogenNotice),
  path('Mg Cl', 'Magnesium klorida', 'Mg + Cl₂ → MgCl₂', chloride,
    'Cahaya putih terang menyertai pembentukan garam putih.',
    'Dua ion Cl⁻ diperlukan untuk menyeimbangkan satu ion Mg²⁺. Bandingkan dengan NaCl yang hanya membutuhkan satu ion klorida per kation.',
    sources.period3, 'glow', '#f6fbff', halogenNotice),
  path('Al Cl', 'Aluminium klorida', '2Al + 3Cl₂ → 2AlCl₃', chloride,
    'Aluminium klorida dapat menguap dan membentuk padatan pucat di daerah yang lebih dingin.',
    'Persamaan ini menyatakan perbandingan unsur. Molekul Al₂Cl₆ dapat hadir dalam uap karena dua unit AlCl₃ bergabung.',
    sources.period3, 'solid', '#fff6c5', halogenNotice),
  path('Fe Cl', 'Besi(III) klorida', '2Fe + 3Cl₂ → 2FeCl₃', 'Klorin berlebih dalam sistem kering',
    'Produk padat anhidrat berwarna cokelat gelap.',
    'Klorin dapat mengoksidasi besi hingga bilangan oksidasi +3. Setiap atom besi dalam rumus FeCl₃ berpasangan dengan tiga atom klorin.',
    webElements('iron'), 'solid', '#905334', halogenNotice),
  path('Fe Br', 'Besi(III) bromida', '2Fe + 3Br₂ → 2FeBr₃', 'Reaksi besi dengan bromin berlebih',
    'Dapat terbentuk padatan berwarna cokelat kemerahan.',
    'Bromin mengoksidasi Fe menjadi besi(III). Iodin yang kurang kuat sebagai pengoksidasi cenderung menghasilkan besi(II) iodida.',
    webElements('iron'), 'solid', '#b25a3d', halogenNotice),
  path('Fe I', 'Besi(II) iodida', 'Fe + I₂ → FeI₂', 'Reaksi langsung besi dengan iodin',
    'Besi dan iodin dapat membentuk besi(II) iodida padat.',
    'Ion Fe³⁺ dapat mengoksidasi iodida kembali menjadi iodin. Karena itu produk reaksi langsungnya memiliki besi dengan bilangan oksidasi +2.',
    webElements('iron'), 'solid', '#938878', halogenNotice),
  path('H Cl', 'Hidrogen klorida', 'H₂ + Cl₂ → 2HCl', 'Aktivasi reaksi gas',
    'Molekul HCl terbentuk dalam fase gas. Warna klorin dapat memudar.',
    'HCl murni berupa gas korosif pada suhu ruang. Istilah asam klorida merujuk pada larutannya dalam air.',
    sources.hydrogen, 'gas', '#c6e5a8',
    'Reaksi ini dapat berlangsung eksplosif. Simulasi tidak menghitung kapan reaksi akan dimulai.'),
  path('H I', 'Kesetimbangan hidrogen iodida', 'H₂ + I₂ ⇌ 2HI', 'Fase gas pada suhu tinggi',
    'Sebagian iodin dan hidrogen tersisa bersama gas HI.',
    'Pada kesetimbangan, pembentukan dan penguraian HI terus berlangsung. Perubahan suhu dapat mengubah perbandingan jumlah ketiga gas.',
    sources.equilibrium, 'gas', '#b597db',
    'Pada suhu ruang sebagian besar iodin murni berupa padatan. Skenario kesetimbangan ini menggunakan uap iodin.'),
  path('Li H', 'Litium hidrida', '2Li + H₂ → 2LiH', hot,
    'Gas hidrogen terikat dalam kristal hidrida.',
    'Dalam LiH, hidrogen berperan sebagai ion H⁻. Bilangan oksidasinya berlawanan dengan hidrogen dalam air.',
    sources.hydrogen, 'solid', '#e3e8ee', heatNotice),
  path('Na H', 'Natrium hidrida', '2Na + H₂ → 2NaH', hot,
    'Natrium dan hidrogen dapat membentuk hidrida padat.',
    'Satu molekul H₂ menyumbangkan dua atom hidrogen. Setiap atom menerima satu elektron dan membentuk ion hidrida dalam kisi NaH.',
    sources.hydrogen, 'solid', '#f0f1e6', heatNotice),
  path('Ca H', 'Kalsium hidrida', 'Ca + H₂ → CaH₂', hot,
    'Gas hidrogen dapat bereaksi membentuk senyawa kristal.',
    'Dua ion hidrida H⁻ menyeimbangkan satu ion Ca²⁺. Ini menjelaskan perbandingan dua atom hidrogen untuk setiap atom kalsium.',
    sources.hydrogen, 'solid', '#e8e4d9', heatNotice),

  // No single stoichiometric equation describes alloying.
  alloy('Cu Zn', 'Kuningan', '#e6bf63',
    'Kuningan dapat tampak kuning keemasan dengan warna yang dipengaruhi kadar seng.',
    'Paduan tembaga dan seng ini mudah dibentuk. Sifat mekanik dan akustiknya cocok untuk alat musik tiup.'),
  alloy('Fe C', 'Baja karbon', '#9faebd',
    'Paduan berbasis besi dapat menjadi lebih keras setelah proses metalurgi.',
    'Atom karbon kecil dapat mengisi celah di antara atom besi. Kadar karbon dan riwayat pendinginan menentukan struktur serta kekerasan baja.'),
  alloy('Fe Cr', 'Paduan besi–kromium', '#d2dce6',
    'Kromium yang cukup dapat membantu logam mempertahankan kilap saat terpapar udara.',
    'Pada permukaan paduan kaya kromium, oksigen dari lingkungan dapat membentuk lapisan pelindung yang sangat tipis. Mekanisme ini mendasari ketahanan korosi baja tahan karat.', sources.stainless),
  alloy('Fe Cr Ni', 'Baja tahan karat austenitik', '#c5d5df',
    'Pada komposisi yang sesuai, paduan ini tampak keperakan dan tahan terhadap korosi.',
    'Kromium membantu membentuk lapisan pelindung saat terkena udara. Nikel membantu menstabilkan struktur austenit. Model ini menyederhanakan unsur minor pada baja komersial.', sources.stainless),
  alloy('Fe Cr Ni C', 'Baja tahan karat rendah karbon', '#c8d0da',
    'Contoh ini memperlihatkan baja tahan karat dengan sedikit karbon.',
    'Paduan berbasis besi ini dapat mengandung kromium, nikel, dan karbon dalam jumlah berbeda. Keempat lambang saja belum menentukan kelas baja tertentu.', sources.stainless),
  alloy('Au Cu', 'Emas kemerahan', '#e69775',
    'Tembaga memberi semburat merah muda pada emas.',
    'Warna paduan bergantung pada kandungan tembaga. Emas merah muda komersial juga dapat mengandung sedikit perak.', sources.gold),
  alloy('Au Ag', 'Paduan emas dan perak', '#e7dfae',
    'Warna emas menjadi lebih pucat seiring meningkatnya kandungan perak.',
    'Dua logam ini dapat membentuk paduan dalam berbagai komposisi. Warna saja tidak cukup untuk menentukan kadar emasnya.', sources.gold),
  alloy('Au Ag Cu', 'Emas perhiasan', '#f4c964',
    'Paduan ini dapat berwarna kuning atau merah muda, sesuai kadar perak dan tembaga.',
    'Dua perhiasan berkadar emas sama dapat berbeda warna karena proporsi logam pendampingnya berbeda. Model menampilkan satu contoh warna kuning.', sources.gold),
  alloy('Au Pd', 'Emas putih', '#efebe2',
    'Paladium dapat memudarkan warna kuning emas menjadi putih keperakan.',
    'Paduan emas putih memiliki banyak variasi. Kilap perhiasan juga dapat dipengaruhi lapisan rodium di permukaannya.', sources.gold),

  inert('Au O', 'Emas dan oksigen', 'Permukaan emas tetap berkilau.',
    'Emas stabil dalam udara biasa. Kontak dengan oksigen pada suhu ruang tidak langsung menghasilkan lapisan oksida.', webElements('gold')),
  inert('Ag O', 'Perak dan oksigen', 'Perak tetap berkilau dalam udara bersih.',
    'Warna hitam yang sering terlihat pada perak dapat berasal dari senyawa belerang di lingkungan. Oksigen saja tidak menjelaskan perubahan tersebut.', webElements('silver')),
  inert('Pt O', 'Platina dan oksigen', 'Tidak tampak perubahan besar pada logam.',
    'Platina umumnya tahan terhadap oksidasi di udara. Permukaannya tetap dapat berperan sebagai katalis dalam reaksi lain.', webElements('platinum')),
  inert('Ar O', 'Argon dan oksigen', 'Kedua gas tetap tidak berwarna.',
    'Pada kondisi ruang, atom argon sukar membentuk ikatan dengan oksigen. Molekul O₂ tetap ada dalam campuran.', sources.period3),
  inert('Cl O', 'Klorin dan oksigen', 'Klorin tetap ada dalam campuran gas.',
    'Oksida klorin memang dikenal. Reaksi langsung kedua unsur ini pada kondisi ruang tidak menghasilkan oksida tersebut. Klorin tetap beracun.', sources.oxygen),
];

// Equations, conditions and visuals are shared. Only the wording depends on the language.
export const reactions = t(
  scenarios.map(entry => ({ ...entry, ...english[entry.symbols.join(' ')] })),
  scenarios,
);

const key = symbols => [...symbols].sort().join('|');
const lookup = new Map(reactions.map(entry => [key(entry.symbols), entry]));
const diatomic = { H: 'H₂', N: 'N₂', F: 'F₂', Cl: 'Cl₂', Br: 'Br₂', I: 'I₂' };
const lightNoble = new Set(['He', 'Ne', 'Ar']);

function single(symbols) {
  const [symbol] = symbols;
  const element = elements.find(item => item.symbol === symbol);
  const molecule = diatomic[symbol];
  const result = {
    ...base, status: 'single', kind: 'sample', symbols,
    title: element
      ? t(element.name + ' sample', 'Sampel ' + element.name.toLowerCase())
      : t('Single-element sample', 'Sampel satu unsur'),
    condition: element?.phase === 'unknown' 
      ? t('Illustration of a single atom', 'Ilustrasi atom tunggal')
      : t('One element at room temperature', 'Satu unsur pada suhu ruang'),
    observation: element?.appearance || t('The vessel holds one kind of element.', 'Wadah berisi satu jenis unsur.'),
    explanation: element?.description 
      || t('Choose another element to explore how they interact. This model does not calculate phase changes or nuclear decay.',
        'Pilih unsur lain untuk menyelidiki interaksinya. Model ini tidak menghitung perubahan fase atau peluruhan inti atom.'),
    source: element?.url || '',
  };
  if (molecule) {
    result.observation = t('A ' + molecule + ' molecule consists of two atoms of the same kind.',
      'Molekul ' + molecule + ' terdiri dari dua atom sejenis.');
    result.explanation = t('The small number shows how many atoms one molecule has. There are two atoms, but both are the same element.',
      'Angka kecil menyatakan jumlah atom dalam satu molekul. Walau ada dua atom, keduanya berasal dari unsur yang sama.');
    result.source = sources.nonmetals;
  } else if (lightNoble.has(symbol)) {
    result.observation = t('This gas consists of single atoms that move freely.', 'Gas ini terdiri dari atom tunggal yang bergerak bebas.');
    result.explanation = t('A full outer electron shell makes the atoms of this noble gas very unreactive under room conditions.',
      'Kulit elektron terluar yang penuh membuat atom gas mulia ini sangat sukar bereaksi pada kondisi ruang.');
    result.source = sources.noble;
  } else if (symbol === 'S') {
    result.observation = t('Solid sulfur usually contains S₈ rings.', 'Belerang padat umumnya mengandung cincin S₈.');
    result.explanation = t('Eight sulfur atoms join in a puckered ring shaped like a crown. At high temperatures, the rings can open and link into long chains.',
      'Delapan atom belerang terikat membentuk cincin berlekuk seperti mahkota. Pada suhu tinggi, cincin dapat membuka dan bergabung menjadi rantai panjang.');
    result.source = sources.nonmetals;
  } else if (symbol === 'C') {
    result.observation = t('Diamond and graphite are both made of carbon.', 'Intan dan grafit sama-sama tersusun dari karbon.');
    result.explanation = t('In graphite, the atoms lie in layers. In diamond, they form a strong three-dimensional network. Different forms of the same element are called allotropes.',
      'Dalam grafit, atom tersusun berlapis. Dalam intan, atom membentuk jaringan tiga dimensi yang kuat. Bentuk berbeda dari unsur yang sama disebut alotrop.');
    result.source = sources.nonmetals;
  }
  return result;
}

/** activated selects the named educational scenario, never a universal heat switch. */
export function simulate(symbols, activated = false) {
  const selected = [...new Set(symbols)];
  const entry = lookup.get(key(selected));
  if (entry) {
    if (entry.requiresActivation && !activated) {
      return {
        ...entry, symbols: selected, status: 'pending', equation: '', effect: 'none',
        color: base.color, observation: entry.before,
        explanation: t('This scenario needs specific conditions. The result shown after activation applies only to the conditions described.',
          'Skenario ini memerlukan kondisi khusus. Hasil yang ditampilkan setelah aktivasi hanya berlaku untuk kondisi yang dijelaskan.'),
      };
    }
    return { ...entry, symbols: selected, status: entry.kind === 'mixture' ? 'inert' : 'reaction' };
  }
  if (selected.length === 1) return single(selected);
  if (selected.length > 1 && selected.every(symbol => lightNoble.has(symbol))) {
    return {
      ...base, status: 'inert', symbols: selected, title: t('Noble gas mixture', 'Campuran gas mulia'),
      observation: t('Noble gas atoms mix without forming a new compound.', 'Atom gas mulia bercampur tanpa membentuk senyawa baru.'),
      explanation: t('At room temperature and pressure, these atoms have full outer shells and hardly react with one another.',
        'Pada suhu dan tekanan ruang, atom-atom ini memiliki kulit terluar yang penuh dan sukar bereaksi satu sama lain.'),
      source: sources.noble,
    };
  }
  return {
    ...base, kind: 'unknown', status: 'unknown', symbols: selected,
    title: selected.length
      ? t('Combination not modeled yet', 'Kombinasi belum dimodelkan')
      : t('Empty vessel', 'Wadah kosong'),
    condition: '', observation: selected.length
      ? t('The result cannot be predicted yet.', 'Hasil belum dapat diprediksi.')
      : t('There are no elements in the vessel yet.', 'Belum ada unsur di dalam wadah.'),
    explanation: selected.length
      ? t('There is no scenario for this exact combination. A reaction may still occur, and the mixture could be dangerous.',
        'Belum ada skenario untuk seluruh kombinasi ini. Reaksi tetap mungkin terjadi dan campuran bisa berbahaya.')
      : t('Choose an element to start observing.', 'Pilih unsur untuk memulai pengamatan.'),
  };
}
