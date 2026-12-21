# TreeTrack

## Nama Produk
**TreeTrack**: Aplikasi Inventarisasi dan Pemetaan Persebaran Pohon

Dibuat oleh **Elang Gading Permana** (24/536178/SV/24399)

## Deskripsi Produk
TreeTrack adalah aplikasi web bergaya mobile untuk mencatat dan memetakan pohon.

- Tambah, tampil, ubah, dan hapus data pohon (CRUD)
- Peta interaktif persebaran pohon
- Foto pohon dari kamera atau galeri
- Ringkasan jumlah pohon berdasarkan kondisi (Sehat, Sedang, Rusak)
- Tampilan menyesuaikan HP, tablet, dan laptop

## Komponen Pembangun Produk
| Komponen | Teknologi |
|---|---|
| Framework | Ionic React 9, TypeScript |
| Build tool | Vite |
| Navigasi | Ionic React Router (tab bawah) |
| Peta | Leaflet |
| Database | Firebase Realtime Database |
| Kamera | MediaDevices API (getUserMedia) dan input berkas |

## Sumber Data
| Data | Sumber |
|---|---|
| Data pohon (nama, jenis, diameter, tinggi, kondisi, deskripsi) | Input pengguna melalui formulir |
| Koordinat (latitude, longitude) | Diisi manual oleh pengguna |
| Foto pohon | Kamera atau galeri pengguna |
| Peta dasar | [OpenStreetMap](https://www.openstreetmap.org/copyright), © kontributor OpenStreetMap |

## Tangkapan Layar Komponen Penting

### Beranda
![Beranda](docs/beranda.png)

### Input Data Pohon
![Input data pohon](docs/input.png)

### Peta Persebaran Pohon
![Peta persebaran pohon](docs/peta.png)

### Daftar Data Pohon
![Daftar data pohon](docs/data.png)

## Cara Menjalankan
```bash
npm install
npm install -g @ionic/cli
ionic serve
```
Isi konfigurasi Firebase di `src/firebaseConfig.ts` sebelum menjalankan aplikasi.
