# Sistem ilustrasi

## Kunci ilustrasi

Setiap slide punya `art: 'awalan:b:c:d'`. Router `Art` (`src/shared/art-kit/registry.tsx`) memecah kunci menjadi `a, b, c, d` dan mencari komponen untuk awalan `a` di **registry**. Tiap modul mendaftarkan awalannya sendiri lewat `ModuleDef.art`; dua modul tidak boleh memakai awalan yang sama (error saat start).

| Awalan | Modul (`src/modules/<x>/art.tsx`) |
|---|---|
| `pose`, `times`, `quran`, `hourglass`, `garden`, `adam`, `nuh` | `pai` |
| `pkn` | `pkn` |
| `eng` | `inggris` |
| `ind` | `indonesia` |
| `sr` | `senirupa` |
| `inf` | `informatika` |
| `pjok` | `pjok` |
| `tah` | `tahsin` |
| `mat` | `matematika` |
| `ar` | `arab` |

Contoh: `ar:this:ab` = komponen `This` dengan `c = 'ab'`. `mat:sub:6:2` = pengurangan 6 − 2 (c = 6, d = 2).

Mapel baru = awalan baru: tulis `art.tsx` di modulnya, ekspor `ArtEntry[]`, dan kaitkan di `ModuleDef.art`. `npm run check:content` membaca awalan yang terdaftar langsung dari registry, jadi tidak ada daftar yang harus disalin manual.

## Primitif bersama (`src/shared/art-kit`)

`primitives.tsx`: `Pop` (muncul dengan pegas), `Glow`, `Label`, `Ground`, `Cloud`, `Sun`, `Tree`, `House`, `Heart`, `Check`, `Cross`, `Bubble`, `Clock`, benda umum `Ball` dan `Cup`, dan karakter orang. `Actor.tsx` (tokoh bergerak), `Tooth.tsx`, `ArtStage.tsx` (panel dengan transisi). Warna dan font ada di `src/shared/design/tokens.ts` (`INK CORAL TEAL SUN LEAF WATER SKIN PINK BLUE ...`).

Aturan menaruh benda: dipakai satu modul saja → tetap di `art.tsx` modul itu. Dipakai dua modul atau lebih → pindahkan ke `shared/art-kit` (modul dilarang saling impor).

## Karakter orang

- `Person({ x, y, s, role })`. Peran: `ayah ibu kakak adik girl kakek nenek paman bibi bayi`. Titik `(x, y)` adalah pangkal badan. Kaki berada sekitar `y + 38 × skala`. Tinggi tiap peran diatur `h` di tabel `LOOK`.
- `Head({ look })` menggambar kepala, telinga, leher, wajah, dan rambut, berpusat di `(0, -78)`. Gaya rambut: `side`, `crew`, `spiky`, `bowl`, `pigtail`, `tuft`, `elder`, `hijab`.
- `lookOf(role)` mengembalikan `LOOK[role]`. `Actor` di `shared/art-kit/Actor.tsx` (tokoh bergerak, dengan sudut lengan dan kaki) memakai `Head` yang sama, dipilih lewat prop `who` atau otomatis dari warna baju.
- Mia dan Kid (`modules/inggris/face/Mia.tsx`, `Kid.tsx`) hanya untuk bab English "My Face and My Body". Gayanya lebih detail dan tidak dipakai di tempat lain.
- Menambah peran baru: tambahkan ke tipe `Role`, tabel `LOOK`, dan (jika perlu gaya rambut baru) cabang di `Head`.

## Aturan menggambar

- viewBox 400 × 500. Area aman: jangan menaruh teks atau objek penting di luar x 20–380, y 20–480. Pada tampilan 1280×720, panel ilustrasi berada di x 48, y 56 dengan ukuran 540 × 608.
- Latar panel sudah ada. Beri `Glow` putih di belakang objek utama.
- Satu objek utama per ilustrasi, maksimal dua tokoh. Hindari detail yang tidak terbaca dari jarak jauh.
- Animasi masuk: `Pop` dengan `delay` bertahap (0,1 sampai 1 detik). Hindari gerakan terus-menerus yang mengalihkan perhatian anak.
- Teks Arab dalam gambar: `fontFamily` Amiri, `fontWeight="700"`, ukuran minimal 36. Beri ruang untuk harakat di atas dan bawah huruf.
- Warna tokoh dan benda memakai konstanta dari `shared/design/tokens.ts`, bukan hex baru, kecuali warna khas benda.
- Tidak ada tokoh berhak cipta, merek, atau logo. Tidak ada wajah Nabi.

## Memeriksa ilustrasi

`npm run shots -- '[["hash",nomor],...]'` lalu lihat PNG di `shots/`. Periksa: tidak terpotong di tepi panel, label tidak menimpa objek, Arab terbaca lengkap dengan harakat, tokoh tidak aneh.

## Karakter manusia (gaya soft flat)

Orang dan mainan utama memakai SVG referensi, bukan gambar prosedural.

- Sumber: `assets/characters/*.svg` (ayah, ibu, kakek, nenek, paman, bibi, kakak/boy, girl, bayi, bola sepak, basket, boneka, mobil mainan).
- Generator: `python3 scripts/gen-characters.py` menghasilkan `src/shared/art-kit/characters/data.ts` (jangan diedit tangan). Generator memecah SVG menjadi lapisan: bayangan lantai, badan, kepala (`head`), mata (`eyes`).
- Komponen: `Character` (animasi) dan `Person`/`SoccerBall`/`Basketball`/`Doll`/`ToyCar` di `shared/art-kit/characters/`. Jangkar `x,y` = titik kaki tengah.
- Animasi (`act`): `still | blink | nod | sway | hop | bounce`. Kedip adalah default untuk karakter; semua mati bila `prefers-reduced-motion`. Ini pengecualian terbatas dari aturan "hindari gerak terus-menerus": hanya kedip pelan (siklus ±4,6 dtk).
- Gaya: tanpa garis tepi, 2 sampai 3 nada per benda (dasar/bayangan/sorot), bayangan berwarna, pipi merah muda, bayangan lantai lavender. Helper warna: `shared/design/soft.ts` (`tones`, `shadeOf`, `lightOf`, `SOFT`). Panduan lengkap di skill `illustration-style`.
- `Actor` (tokoh berpose) dirakit dari potongan SVG boy: kaki + sepatu, pinggul, badan, lengan + tangan (dicerminkan untuk sisi kanan), dan kepala boy atau girl. Potongan dan titik sendi didefinisikan di `RIG` pada `scripts/gen-characters.py` dan diekspor sebagai `CHARACTERS.boy.rig`. Sudut lengan/kaki: 0 = lurus ke bawah, positif = ke luar; kosong = pose alami SVG. `tilt` mencondongkan badan ke samping di pinggul, kaki tetap. `bow` (0 sampai 1) = membungkuk ke depan sambil menekuk lutut (tampak depan: badan memendek, kepala turun); pasangkan dengan lengan ±20° supaya tangan di lutut. Sudut lengan dibatasi -12 sampai 165 agar tidak menembus kepala; lengan di bawah 0 tersembunyi di balik badan, jadi hindari. Gerak bolak-balik (lari, ayun) dibuat dengan dua pose bergantian (`Flip` di modul indonesia), bukan memutar potongan. Benda yang dipegang lewat `holdL`/`holdR` (koordinat tangan, +y searah lengan) supaya ikut lengan; jangan menaruh benda pegangan di `children`. Potongan lain (mis. tangan saja) bisa ditambahkan ke `RIG` lalu dirender dengan `DefPaths`. `Ball`, `Cup`, `Clock`, `Tooth` sudah soft flat. Bayangan lantai hanya untuk benda yang berdiri di lantai: `Ball`/`Cup` punya prop `shadow` (default mati), `Actor` punya `shadow` (default nyala, matikan saat melompat). Rotasi berulang pada SVG (jarum jam) pakai `animateTransform` agar porosnya tepat di (0,0); `motion` memutar di tengah kotak elemen. Benda lain yang dulu punya garis tepi hitam kini memakai garis tepi senada (nada bayangan warna isinya), bukan hitam. Garis fungsional (panah, tali, jari-jari jam) tetap boleh.
- Ukuran: `Person` membatasi kaki di y=468 (tokoh selalu utuh) dan meredam skala besar (`s` di atas 1,3 diperkecil). `Actor` dibatasi kaki di y=476. Jangan memotong tokoh di tepi panel.

## Tokoh tampak samping (`ActorSide`)

- Untuk gerakan yang tidak terbaca dari depan: membungkuk, menekuk, berjalan, berlari, melompat, mendorong, menarik, menendang, melempar, memukul. Berdiri, melambai, dan adegan keluarga tetap tampak depan (`Person`/`Actor`).
- Digambar di kode (`shared/art-kit/ActorSide.tsx`), gaya soft flat yang sama: kulit, baju (nada dari `tones`), celana lavender, sandal, kepala profil boy atau girl berhijab. Anggota badan jauh bernada lebih gelap dan digambar di belakang.
- Sendi: `bend` (badan dari pinggul), `nod`, `hipN/hipF`, `kneeN/kneeF`, `shN/shF`, `elN/elF`, `footN/footF` (N = dekat penonton, F = jauh). Menghadap kanan; `flip` untuk kiri. `grounded` (default) menurunkan tubuh supaya telapak terendah menapak; matikan untuk tokoh di udara.
- `sideHand()` dan `sideFoot()` memberi posisi telapak tangan/ujung kaki di koordinat adegan, untuk menyambung tali, bola, atau lintasan dengan tepat. `hold` menaruh benda di genggaman (sumbu +y searah lengan bawah).
- Pose disimpan sebagai konstanta `SidePose` di modul (mis. `RUN_A`, `KICK`). Gerak bolak-balik pakai dua pose bergantian (`Flip`).
- Jaga wajah tetap terlihat: lengan di atas ±100° dan benda di tangan mudah menutupi wajah profil, karena lengan pendek (proporsi anak).
- Bila nanti ada SVG tampak samping dari Figma, ganti isi potongan di `ActorSide.tsx`; nama sendi dan pose di adegan tetap.
