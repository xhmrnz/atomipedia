# Atomipedia

[English](README.md) · **Bahasa Indonesia**

Tabel periodik interaktif yang jalan langsung di browser. Kamu bisa membuka ke-118 unsur, memutar sampelnya dalam 3D, mengubah suhu untuk melihat apa saja yang meleleh, dan mencampur unsur di lab virtual.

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

Unduh repositori ini, lalu buka `dist/index.html` di browser. Semua yang dibutuhkan sudah ada di satu file itu, termasuk font dan gambarnya. Internet hanya diperlukan kalau kamu membuka tautan referensi.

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
