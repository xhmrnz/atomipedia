# Atomipedia

[English](README.md) · **Bahasa Indonesia**

Tabel periodik interaktif yang jalan langsung di browser. Kamu bisa membuka ke-118 unsur, memutar sampelnya dalam 3D, mengubah suhu untuk melihat apa saja yang meleleh, dan mencampur unsur di lab virtual.

**[Buka Atomipedia di itch.io](https://xhmrnz.itch.io/atomipedia)**, gratis dan langsung jalan di browser.

![Tabel periodik Atomipedia](docs/table-id.webp)

## Yang bisa kamu lakukan

- **Jelajahi tabelnya.** Tekan `/` untuk mencari nama, simbol, atau nomor atom, lalu Enter untuk membukanya. Nama Indonesia dan Inggris sama-sama bisa dipakai. Hasilnya bisa disaring menurut kategori, periode, atau wujud.
- **Buka satu unsur.** Isinya sampel 3D yang bisa diputar, diagram kulit elektron, sifat-sifat utamanya, dan cerita singkat tentang unsur itu serta kegunaannya. Kalau ada yang menarik, simpan saja. Simpanannya tetap ada di browser kamu.
- **Ubah suhunya.** Geser dari −273 sampai 4.000 °C dan warna tabel ikut berubah sesuai wujudnya. Coba lihat galium di 25 lalu di 30 °C.
- **Lihat dalam 3D.** Seluruh tabel bisa disusun jadi bola atau heliks.
- **Bereksperimen di lab.** Pilih unsur lalu amati hasilnya, atau ambil dari katalog berisi 57 eksperimen: 41 reaksi, 10 paduan logam, dan 6 campuran. Untuk awal, coba H + O, Cu + Sn, atau He + O.

| Detail unsur | Peta suhu |
| --- | --- |
| ![Detail bismut dengan sampel 3D](docs/details-id.webp) | ![Tabel diwarnai menurut wujud pada 1.100 °C](docs/temperature-id.webp) |

![Hidrogen dan oksigen membentuk air di lab virtual](docs/lab-id.webp)

## Bahasa

Saat pertama dibuka, Atomipedia memakai bahasa Inggris. Klik tombol **EN / ID** di bagian atas untuk pindah ke bahasa Indonesia, dan pilihan kamu akan diingat. Kalau mau membagikan tautan yang langsung berbahasa Indonesia, tambahkan `?lang=id` di akhir alamatnya.

## Cara membukanya

Paling cepat lewat [halaman itch.io](https://xhmrnz.itch.io/atomipedia): klik **Run tool** dan aplikasinya langsung terbuka, tanpa mengunduh apa pun. Tampilan awalnya berbahasa Inggris, tinggal klik **EN / ID** untuk menggantinya.

Kalau mau menyimpan salinannya, unduh repositori ini, lalu buka `dist/index.html` di browser. Semua yang dibutuhkan sudah ada di satu file itu, termasuk font dan gambarnya. Internet hanya diperlukan kalau kamu membuka tautan referensi.

Di HP, putar layarnya ke samping supaya 18 kolomnya lebih lega.

## Membangun sendiri

Siapkan Node.js 22 dan npm, lalu jalankan:

```sh
npm ci
npm test
npm run build
```

Hasilnya ada di `dist/index.html`. Perintah `npm start` membukanya di `http://127.0.0.1:8417/` dan butuh Python 3.

## Seberapa bisa dipercaya

Angka-angkanya diambil dari CIAAW, PubChem, dan Royal Society of Chemistry. Asal tiap angka, juga nilai yang masih kosong atau baru prediksi, dijelaskan di [DATA.id.md](DATA.id.md).

Labnya berisi skenario yang sudah ditulis, bukan mesin penghitung reaksi. Yang ditampilkan adalah satu kemungkinan hasil pada kondisi yang disebutkan, tanpa menghitung jumlah, kecepatan reaksi, atau keamanannya. Kalau kombinasimu tidak ada di katalog, aplikasinya bilang belum dimodelkan dan tidak mengarang hasil. **Jangan dipakai untuk merancang percobaan sungguhan.**

## Sumber

Ini rujukan untuk data, teks, dan labnya. Di aplikasinya, sumber data juga bisa dibuka dari halaman unsur dan panduan, sedangkan rujukan eksperimen ada di hasil labnya.

### Data unsur

| Sumber | Dipakai untuk |
| --- | --- |
| [IUPAC](https://iupac.org/what-we-do/periodic-table-of-elements/) | Susunan tabel dan [nama unsur 113, 115, 117, dan 118](https://iupac.org/iupac-announces-the-names-of-the-elements-113-115-117-and-118/) |
| CIAAW | [Bobot atom](https://ciaaw.org/abridged-atomic-weights.htm) dan [isotop unsur radioaktif](https://ciaaw.org/radioactive-elements.htm) |
| [PubChem](https://pubchem.ncbi.nlm.nih.gov/periodic-table/) | Massa jenis, keelektronegatifan, titik leleh dan didih, konfigurasi elektron, kategori, dan nama Inggris ([data](https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/JSON), [makalah](https://pmc.ncbi.nlm.nih.gov/articles/PMC8276875/)) |
| [Royal Society of Chemistry](https://periodic-table.rsc.org/) | Bentuk dan kegunaan, pengecualian wujud, dan konfigurasi lawrensium |
| [Kementerian Pendidikan](https://repositori.kemendikdasmen.go.id/12033/1/KIM-F.%20Tata%20Nama%20Senyawa%20dan%20Perhitungan%20Kimia.pdf) | Nama unsur dalam bahasa Indonesia |
| OpenStax | Dasar tentang [konfigurasi elektron](https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations), [energi aktivasi](https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory), dan [diagram fase](https://openstax.org/books/chemistry-2e/pages/10-4-phase-diagrams) |

### Riset untuk teks unsur

| Unsur | Bacaan |
| --- | --- |
| Be, Au | NASA menjelaskan pemilihan [cermin berilium berlapis emas pada teleskop James Webb](https://science.nasa.gov/mission/webb/science-overview/science-explainers/telescope-overview/). |
| Kr, Cs, Yb | [Definisi meter tahun 1960 dari BIPM](https://www.bipm.org/en/-/resolution-cgpm-11-6), [definisi satuan SI dari NIST](https://www.nist.gov/pml/special-publication-330/sp-330-section-2), dan [jam atom berbasis kisi optik](https://www.nist.gov/optical-physics-and-communications/optical-lattices). |
| Xe | [Sistem propulsi ion pada wahana Dawn](https://science.nasa.gov/mission/dawn/technology/spacecraft/). |
| Gd, Er, Hf | [Efek magnetokalorik](https://www.aps.anl.gov/APS-Science-Highlight/2007/giant-magnetocaloric-materials-could-have-large-impact-environment), [penguatan sinyal serat optik](https://www.lehigh.edu/imi/teched/GlassInEnergy/Lecture12_LaserGlass.pdf), dan [bahan dielektrik gerbang transistor](https://www.nist.gov/publications/relation-between-crystalline-phase-electronic-structure-and-dielectric-properties-high). |
| As, Hg, Pb, Rn | [NIEHS tentang arsen](https://www.niehs.nih.gov/health/topics/agents/arsenic), [EPA tentang paparan raksa](https://www.epa.gov/mercury/how-people-are-exposed-mercury), [WHO tentang timbal](https://www.who.int/news-room/questions-and-answers/item/chemical-safety-lead-poisoning), dan [USGS tentang pemantauan radon](https://cmgds.er.usgs.gov/services/measuring-device.php?id=92). |
| At, Ac | [Astatin untuk terapi alfa bertarget](https://pubmed.ncbi.nlm.nih.gov/41765488/). |
| Pa, U | [Studi samudra dari isotop protaktinium dan torium](https://ntrs.nasa.gov/api/citations/20205004435/downloads/PLernerEGU2020OntheInfluencePresentation.pdf) serta [penentuan umur geologi dari peluruhan radioaktif](https://www.usgs.gov/educational-resources/geologic-age-using-radioactive-decay-determine-geologic-age). |
| Pu, Am, Cm | [Sumber energi wahana antariksa](https://science.nasa.gov/planetary-science/programs/radioisotope-power-systems/about-plutonium-238/), [detektor asap ionisasi](https://www.epa.gov/radtown/americium-ionization-smoke-detectors), dan [spektrometer APXS pada Curiosity](https://pds.nasa.gov/ds-view/pds/viewContext.jsp?identifier=urn%3Anasa%3Apds%3Acontext%3Ainstrument%3Aapxs.msl). |
| Es, Md, No | [Panjang ikatan einsteinium](https://newscenter.lbl.gov/2021/02/03/discoveries-at-the-edge-of-the-periodic-table-first-ever-measurements-of-einsteinium/), [potensial reduksi mendelevium](https://pubmed.ncbi.nlm.nih.gov/24116851/), dan [potensial ionisasi nobelium](https://pubmed.ncbi.nlm.nih.gov/30004781/). |
| Rf, Sg, Bh, Hs | [Kimia atom tunggal rutherfordium](https://rdreview.jaea.go.jp/tayu/ACT05E/07/0702.htm), [kompleks karbonil seaborgium](https://pubmed.ncbi.nlm.nih.gov/25237098/), [karakterisasi bohrium](https://pubmed.ncbi.nlm.nih.gov/10993071/), dan [eksperimen kimia hasium](https://www.nature.com/articles/418815a). |
| Nh, Fl, Mc | [Adsorpsi nihonium dan moskovium pada silika](https://pubmed.ncbi.nlm.nih.gov/39391836/) dan [reaktivitas flerovium pada emas](https://pubmed.ncbi.nlm.nih.gov/36092655/). |
| Lv, Ts, Og | [Penelitian unsur 116](https://newscenter.lbl.gov/2024/07/23/a-new-way-to-make-element-116-opens-the-door-to-heavier-atoms/), [penemuan unsur 117](https://pubmed.ncbi.nlm.nih.gov/20481935/), dan [prediksi struktur elektron oganeson](https://msutoday.msu.edu/news/2018/02/oganesson-noble-but-not-a-gas). |

### Eksperimen lab

Ke-57 eksperimennya masing-masing merujuk ke salah satu halaman berikut.

| Sumber | Eksperimen | Halaman |
| --- | --- | --- |
| OpenStax | 13 | [hidrogen](https://openstax.org/books/chemistry-2e/pages/18-5-occurrence-preparation-and-compounds-of-hydrogen), [oksigen](https://openstax.org/books/chemistry-2e/pages/18-9-occurrence-preparation-and-compounds-of-oxygen), [nitrogen](https://openstax.org/books/chemistry/pages/18-7-occurrence-preparation-and-properties-of-nitrogen), [gas mulia](https://openstax.org/books/chemistry-2e/pages/18-12-occurrence-preparation-and-properties-of-the-noble-gases), [sel bahan bakar](https://openstax.org/books/chemistry-2e/pages/17-5-batteries-and-fuel-cells), [katalisis](https://openstax.org/books/chemistry-atoms-first-2e/pages/17-7-catalysis), [kesetimbangan](https://openstax.org/books/chemistry-atoms-first/pages/13-3-shifting-equilibria-le-chateliers-principle) |
| Chemguide | 24 | [periode 3](https://www.chemguide.co.uk/inorganic/period3/elementsreact.html), [golongan 1](https://www.chemguide.co.uk/inorganic/group1/reacto2.html), [golongan 2](https://www.chemguide.co.uk/inorganic/group2/reacto2.html), [pembakaran di udara](https://www.chemguide.co.uk/14to16/air/burning.html), [tembaga](https://www.chemguide.co.uk/igcse/homeschooling/extras2010/chapter7extras.html), [besi sebagai katalis](https://www.chemguide.co.uk/inorganic/transition/iron.html) |
| WebElements | 7 | [seng](https://www.webelements.com/zinc/chemistry.html), [besi](https://www.webelements.com/iron/chemistry.html), [emas](https://www.webelements.com/gold/chemistry.html), [perak](https://www.webelements.com/silver/chemistry.html), [platina](https://www.webelements.com/platinum/chemistry.html) |
| RSC Education | 3 | [besi dan belerang](https://edu.rsc.org/representing-chemical-reactions/iron-and-sulfur-reaction/713.article), [seng dan belerang](https://edu.rsc.org/properties-of-elements-and-compounds/the-reaction-between-zinc-powder-and-sulfur/714.article), [anodisasi aluminium](https://edu.rsc.org/experiments/anodising-aluminium/1918.article) |
| LibreTexts | 3 | [perunggu, kuningan, dan baja](https://chem.libretexts.org/Bookshelves/Introductory_Chemistry/Introductory_Chemistry_%28CK-12%29/08%3A_Ionic_and_Metallic_Bonding/8.12%3A_Alloys) |
| worldstainless | 3 | [baja tahan karat](https://worldstainless.org/wp-content/uploads/2025/02/What_is_Stainless_Steel_EN.pdf#page=2) |
| World Gold Council | 4 | [paduan emas](https://www.gold.org/about-gold/about-gold-jewellery) |

Lembaga-lembaga ini tidak ikut membuat atau memeriksa Atomipedia. Kalau kamu menemukan kesalahan, [laporkan di sini](https://github.com/xhmrnz/atomipedia/issues).

## Isi proyek

| Lokasi | Isinya |
| --- | --- |
| `src/page.html`, `src/style.css`, `src/main.js` | Halaman, tampilan, dan tabelnya |
| `src/elements.js`, `src/phase.js` | Data unsur dan wujudnya pada suhu tertentu |
| `src/profiles.js`, `src/profiles.en.js` | Teks unsur dalam bahasa Indonesia dan Inggris |
| `src/reactions.js`, `src/reactions.en.js` | Skenario lab beserta sumbernya, dan teks Inggrisnya |
| `src/lab.js`, `src/vessel.js` | Lab dan gambar wadahnya |
| `src/detail.js`, `src/specimen.js`, `src/captions.js` | Detail unsur, sampel 3D, dan keterangannya |
| `src/posters.js` | Gambar diam untuk perangkat tanpa WebGL 2 |
| `src/universe.js`, `src/cosmos.js` | Bola dan heliks, animasi atom, dan latar belakang |
| `src/i18n.js`, `src/page.id.js` | Pilihan bahasa dan teks Indonesia untuk halaman |
| `tests` | Pemeriksaan data, persamaan reaksi, model 3D, dan kedua bahasa |

Di dalam kode, teks pendek ditulis berdampingan seperti `t('Inggris', 'Indonesia')`. Tesnya akan gagal kalau ada profil, skenario, atau teks halaman yang belum punya salah satu bahasa.

## Dibuat dengan

[Three.js](https://threejs.org/), [Lucide](https://lucide.dev/), [Inter](https://rsms.me/inter/), [Space Grotesk](https://github.com/floriankarsten/space-grotesk), dan [esbuild](https://esbuild.github.io/). Lisensi pustaka dan font yang dipakai ada di bagian akhir `dist/index.html`.

## Lisensi

[MIT](LICENSE). Atomipedia boleh kamu pakai, ubah, dan bagikan, asalkan catatan hak ciptanya tetap disertakan. Pustaka dan font di dalamnya tetap mengikuti lisensinya masing-masing.
