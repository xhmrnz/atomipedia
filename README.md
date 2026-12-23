# Atomika

Eksplorasi 118 unsur berbahasa Indonesia, visualisasi Three.js, dan laboratorium virtual berbasis skenario.

## Buka atau bangun

Buka `dist/index.html` di peramban modern. Berkas mandiri ini memuat skrip, font, ikon, data, serta gambar pratinjau. Hanya tautan keluar ke referensi yang memerlukan jaringan.

Untuk membangun ulang dari sumber, gunakan Node.js 22 serta npm. Jalankan `npm ci`, `npm test`, lalu `npm run build` dari folder ini. `npm start` memakai Python 3 untuk membuka server statis di `http://127.0.0.1:8417/`. Situs dapat disajikan sebagai satu berkas HTML statis.

## Fitur

- Cari nama Indonesia atau Inggris, alias, simbol, atau nomor atom. Gunakan `/` untuk membuka pencarian dan Enter untuk memilih. Pilih kategori di legenda atau gabungkan beberapa kriteria lewat Filter.
- Peta Suhu mengubah warna setiap sel sesuai perkiraan wujud unsur murni pada 1 atm. Bandingkan galium pada 25 dan 30 °C. Model suhu menggunakan ambang transisi, bukan simulasi kinetika. Data yang belum cukup tetap ditandai.
- Pilih 3D untuk bola unsur dan heliks. Seret untuk memutar dan gunakan roda gulir atau tombol pembesaran. Dalam detail, putar sampel, tampilkan populasi elektron per kulit, atau simpan penanda. Penanda disimpan di penyimpanan lokal peramban. Angka, visualisasi, dan sumber dibahas di [DATA.md](DATA.md).
- Pada ponsel vertikal, panduan rotasi muncul sekali per pemuatan. Posisi mendatar menampilkan 18 kolom. Tombol lanskap mencoba layar penuh dan Screen Orientation API jika tersedia. Jika penguncian tidak didukung, putar perangkat secara manual atau lanjutkan di posisi tegak. Situs juga mengikuti preferensi pengurangan gerakan sistem.
- Di Laboratorium, masukkan unsur satu per satu atau buka Katalog eksperimen. Tekan **Amati campuran** untuk melihat kondisi awal. Untuk beberapa skenario, lanjutkan dengan **Simulasikan kondisi**. Coba H + O, N + H + Fe, Cu + Sn, atau He + O.

## Cakupan ilmiah

Ada 57 skenario pilihan, termasuk 41 skenario reaksi, 10 paduan, dan 6 campuran. Beberapa skenario menunjukkan dua jalur reaksi. Terdapat pula pengamatan per unsur dan campuran gas mulia ringan. Kombinasi di luar katalog tidak diberi hasil rekaan. Satu pilihan unsur menunjukkan jenis bahan, tanpa menetapkan jumlahnya. Model kualitatif ini tidak menghitung kadar, kecepatan reaksi, hasil kesetimbangan, atau keamanan di dunia nyata. Jangan gunakan untuk merancang percobaan fisik.

## Struktur

- `src/elements.js` dan `src/profiles.js` memuat data dan narasi. `src/phase.js` menghitung kelas wujud.
- `src/specimen.js` membangun geometri dan shader. `src/posters.js` memuat hasil render WebP untuk perangkat tanpa WebGL 2. `src/universe.js` menata objek dengan CSS3DRenderer.
- `src/reactions.js` memuat skenario bersumber dan logika simulasi. `src/vessel.js` menggambar ruang reaksi. `src/lab.js` mengelola interaksi.
- `tests` menguji posisi dan konfigurasi, fase, geometri, neraca atom, identitas campuran, aktivasi, dan keberadaan referensi.
- Lisensi Three.js, Lucide, Inter, dan Space Grotesk disertakan dalam HTML hasil build.
