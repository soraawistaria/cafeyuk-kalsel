<div align="center">

# ☕ Pemetaan Persebaran Kafe di Kalimantan Selatan

**WebGIS interaktif untuk menemukan kafe berdasarkan kepopuleran, harga, dan fasilitas**

![QGIS](https://img.shields.io/badge/QGIS-4.2-589632?logo=qgis&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-WebGIS-199900?logo=leaflet&logoColor=white)
![Python](https://img.shields.io/badge/Python-3.13-3776AB?logo=python&logoColor=white)
![pandas](https://img.shields.io/badge/pandas-data%20cleaning-150458?logo=pandas&logoColor=white)

**Proyek Geoinformatika**
Program Studi Teknologi Informasi, Fakultas Teknik, Universitas Lambung Mangkurat

**Tim:** Amalia Soraya · Nayla Rizkia

</div>

---

## 📌 Tentang Proyek

Informasi lokasi, popularitas, harga, dan fasilitas kafe di Kalimantan Selatan masih tersebar di banyak platform dan belum terkumpul dalam satu peta yang mudah diakses. Proyek ini mengumpulkan data kafe dari Google Maps, melengkapinya dengan atribut tambahan, lalu menyajikannya sebagai **WebGIS interaktif** berbasis Leaflet yang diekspor dari QGIS.

**Tujuan**
- Memetakan persebaran kafe di Kalimantan Selatan dalam bentuk titik lokasi digital.
- Menyajikan kepopuleran kafe berdasarkan jumlah ulasan Google Maps.
- Menghitung jumlah kafe per kelurahan dengan analisis *Count Points in Polygon*.
- Membantu mahasiswa dan Generasi Z mencari rekomendasi kafe, serta membantu calon pelaku usaha melihat area yang padat atau masih sedikit kafenya.

## 🌐 Cara Mengakses Website

Website dapat diakses di: **[...]**

Atau buka secara lokal: unduh repo ini, lalu buka `webgis/index.html` di browser (perlu koneksi internet untuk basemap).

Karena data mencakup 13 kabupaten/kota, peta dibagi menjadi **tiga peta**:

| Peta | Wilayah | Jumlah kafe |
|---|---|---|
| Peta 1 | Kota Banjarmasin, Kota Banjarbaru, Kabupaten Banjar | 247 |
| Peta 2 | Kab. Hulu Sungai Selatan, Hulu Sungai Tengah, Hulu Sungai Utara, Barito Kuala, Tapin | 352 |
| Peta 3 | Kab. Balangan, Kotabaru, Tabalong, Tanah Bumbu, Tanah Laut | 375 |

> Jumlah di atas adalah data setelah pembersihan akhir.

## ✨ Fitur

- Peta interaktif yang dapat diperbesar, digeser, dan diganti layernya.
- Titik kafe dibedakan berdasarkan jumlah ulasan (indikator kepopuleran).
- Poligon kelurahan berwarna berdasarkan jumlah kafe (*graduated color*).
- Popup informasi: nama, kategori, alamat, rating, jumlah ulasan, jam buka, kisaran harga, ketersediaan WiFi, dan tautan sosial media.
- Legenda dan layer switcher.

## 🗂️ Struktur Repositori

```text
pemetaan-kafe-kalsel/
├── README.md
├── requirements.txt
├── data/
│   ├── 01_raw/                 # hasil scraping Google Maps (belum diolah)
│   ├── 02_clean/               # hasil cleaning dengan notebook
│   └── 03_final/               # data lengkap per peta (peta1, peta2, peta3)
├── notebooks/
│   └── 01_cleaning_scraping.ipynb
├── qgis/
│   ├── *.qgz                   # file project QGIS
│   ├── layers/                 # layer peta (GeoPackage)
│   └── styles/
├── webgis/                     # hasil ekspor qgis2web
│   ├── index.html              # halaman pemilih peta
│   ├── peta_1/
│   ├── peta_2/
│   └── peta_3/
└── docs/
    ├── screenshots/
    └── layout_peta/            # hasil layout peta (PNG/PDF)
```

## 🧹 Cara Mengikuti Cleaning

1. Pastikan sudah memiliki **VS Code**, **Jupyter Notebook**, **Python 3.13**, **pandas**, dan **numpy**.
2. Pasang library:
   ```bash
   pip install -r requirements.txt
   ```
3. Buka `notebooks/01_cleaning_scraping.ipynb` di VS Code atau Jupyter.
4. Jalankan seluruh sel secara berurutan. Notebook membaca data dari `data/01_raw/` dan menyimpan hasilnya ke `data/02_clean/`.

Tahapan cleaning: menghapus kolom yang tidak diperlukan, menyaring kafe di luar Kalimantan Selatan, menghapus duplikat berdasarkan `place_id`, menghapus kategori usaha yang tidak relevan, lalu mengekstrak `peak_day` dan `peak_hour` dari `popular_times`.

## 🗺️ Cara Membuka Peta QGIS

1. Pastikan sudah memiliki **QGIS 4.2** dan plugin **qgis2web**.
2. *Fork* atau unduh repo ini, lalu simpan di komputer lokal.
3. Buka file `.qgz` di folder `qgis/`.

> ⚠️ Peta QGIS bergantung pada folder `data/` dan folder lain di dalam folder `qgis/`. Jangan memindahkan atau mengubah nama folder tersebut secara terpisah. Jika dipindahkan, pindahkan seluruh repo.

## 🔄 Alur Kerja

```text
Scraping Google Maps → Cleaning (Python/pandas) → Penambahan atribut manual (spreadsheet)
→ Import ke QGIS → Count Points in Polygon → Simbologi → Ekspor qgis2web → WebGIS (Leaflet)
```

## 📊 Sumber dan Atribut Data

| Data | Sumber |
|---|---|
| Titik lokasi, nama, kategori, alamat, jam buka, rating, jumlah ulasan, popular times | Google Maps (scraping) |
| Kisaran harga, ketersediaan WiFi, tautan sosial media | Pencarian manual di media sosial dan platform terkait (tautan sumber ada di kolom `link_sumber`) |
| Batas administrasi (kota/kabupaten, kecamatan, kelurahan) | [GADM v4.1](https://gadm.org) |

Sistem koordinat: **WGS 84 (EPSG:4326)**.

Atribut utama: `place_id`, `title`, `category`, `address`, `latitude`, `longitude`, `open_hours`, `popular_times`, `review_count`, `review_rating`, `peak_day`, `peak_hour`, `harga_min`, `harga_max`, `ketersediaan_wifi`, `link_social_media`, `link_sumber`, `catatan`.

## ⚙️ Requirements dan Dependencies

**Perangkat lunak**
- Python 3.13
- Visual Studio Code dan Jupyter Notebook
- QGIS 4.2 dengan plugin qgis2web
- Browser modern (Chrome/Firefox) dan koneksi internet

**Library Python** (lihat `requirements.txt`)
- pandas
- numpy
- notebook

Modul `json` dan `re` sudah bawaan Python.

## 🔐 Kredensial

Proyek ini **tidak menggunakan API key atau kredensial**. WebGIS terintegrasi langsung dengan Leaflet dan dapat dijalankan secara lokal.

## ⚖️ Catatan Lisensi Data

Batas administrasi bersumber dari GADM yang bebas digunakan untuk keperluan akademik dan nonkomersial, tetapi tidak boleh didistribusikan ulang tanpa izin. Data tersebut digunakan di sini hanya untuk tujuan pembelajaran. Data kafe berasal dari Google Maps dan dipakai untuk keperluan akademik.

## 👥 Tim Pengembang

**Proyek Geoinformatika**
Program Studi Teknologi Informasi, Fakultas Teknik, Universitas Lambung Mangkurat

| Nama |
|---|
| Amalia Soraya |
| Nayla Rizkia |

Proyek ini disusun sebagai tugas akhir mata kuliah Geoinformatika, 2026.
