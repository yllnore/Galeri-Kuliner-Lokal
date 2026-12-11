# Galeri Kuliner Nusantara

> Prototipe pencatatan asal-usul digital (*provenance*) dan arsip kuliner tradisional Indonesia berbasis **AI Vision (MobileNetV2 CNN)** dan **Blockchain Ethereum (ERC-721)** dengan **simulasi IPFS**.

[![Solidity](https://img.shields.io/badge/Solidity-^0.8.20-363636?logo=solidity&logoColor=white)](#arsitektur-smart-contract)
[![TensorFlow](https://img.shields.io/badge/TensorFlow-2.x-FF6F00?logo=tensorflow&logoColor=white)](#model-ai--dataset)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](#panduan-menjalankan-aplikasi)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite&logoColor=white)](#panduan-menjalankan-aplikasi)
[![Ethers](https://img.shields.io/badge/Ethers.js-v6-2535a0)](#panduan-menjalankan-aplikasi)
[![License](https://img.shields.io/badge/License-MIT-emerald)](#lisensi)

---

## Gambaran Umum

**Galeri Kuliner Nusantara** mengintegrasikan klasifikasi citra berbasis *Deep Learning* (MobileNetV2) dengan alur kurasi manusia dan pencatatan asal-usul digital (*provenance*) berbasis token ERC-721. Sistem ini memberi saran kategori kuliner lokal (*Rendang, Pempek, Soto*) sebelum kurator mencatat metadata hidangan ke *smart contract*.

> **Catatan Ruang Lingkup Prototipe:**
> - Token **ERC-721** berfungsi sebagai bukti registrasi asal-usul digital pada jaringan uji (*Hardhat Localhost* / *Sepolia Testnet*), **bukan** bukti hukum hak cipta.
> - Pengemasan metadata **IPFS** (`ipfs://Qm.../metadata.json`) berjalan dalam **mode simulasi lokal** (tanpa *live pinning* ke jaringan IPFS publik).
> - Dataset 210 citra kuliner dan dokumen internal pengujian tidak dipublikasikan di repositori publik ini.

```
  [ Foto Kuliner ]
         │
         ▼
[ AI Vision Engine ]  ──( Saran Kategori, Confidence Score, Atribut Rempah/Tekstur )
         │
         ▼
 [ Kurasi & Review ]  ──( Metadata Asal-Usul, Work ID & Lisensi Budaya )
         │
         ▼
[ Simulasi IPFS CID ] ──( Qm.../metadata.json, mode simulasi lokal )
         │
         ▼
[ GaleriKuliner.sol ] ──( mintDish() / ERC-721 URIStorage )
         │
         ▼
  [ Token ERC-721 ]   ──( Hardhat Localhost 8545 / Sepolia Testnet )
```

---

## Antarmuka Aplikasi

### 1. Dashboard Utama & Form Kurasi
Antarmuka kurasi terintegrasi dengan deteksi status jaringan Web3, input Work ID unik, dan form metadata asal-usul serta lisensi budaya.

![Dashboard Utama](.github/assets/01_hero_overview.png)

### 2. Klasifikasi AI Vision Real-Time
Model MobileNetV2 memproses foto hidangan (224×224 px) secara langsung, memberikan saran kelas kuliner (*Rendang, Pempek, Soto*) beserta *confidence score* dan ringkasan atribut rempah/tekstur untuk ditinjau kurator.

![Prediksi AI Aktif](.github/assets/02_ai_curation_active.png)

### 3. Arsip & Koleksi Registrasi ERC-721
Katalog hidangan yang telah tercatat di *smart contract*, dilengkapi penanda Token ID, kategori, sumber tradisi, serta alamat dompet pendaftar.

![Galeri Koleksi NFT](.github/assets/03_gallery_grid.png)

### 4. Detail Metadata & Bukti Registrasi On-Chain
Inspeksi lengkap mencakup hash transaksi blockchain, URI metadata simulasi IPFS (`ipfs://`), narasi budaya resep, serta label lisensi budaya.

![Detail NFT Modal](.github/assets/04_nft_detail_modal.png)

### 5. Konfigurasi Smart Contract Dinamis
Modal injeksi alamat *smart contract* yang fleksibel untuk pengujian lintas jaringan (*Hardhat Localhost* atau *Ethereum Sepolia Testnet*).

![Konfigurasi Kontrak](.github/assets/05_contract_modal.png)

### Kredit Foto Contoh Antarmuka
Tiga foto hidangan contoh pada pratinjau antarmuka (`frontend/public/samples/`) bersumber dari Wikimedia Commons (rincian lengkap di [`frontend/public/samples/ATTRIBUTIONS.md`](frontend/public/samples/ATTRIBUTIONS.md)):
- **Rendang**: [`Rendang daging sapi asli Padang.JPG`](https://commons.wikimedia.org/wiki/File:Rendang_daging_sapi_asli_Padang.JPG) oleh **Midori** ([CC BY 3.0 Unported](https://creativecommons.org/licenses/by/3.0/)).
- **Pempek**: [`Pempek campur.JPG`](https://commons.wikimedia.org/wiki/File:Pempek_campur.JPG) oleh **Midori** ([CC BY-SA 3.0 Unported](https://creativecommons.org/licenses/by-sa/3.0/)).
- **Soto**: [`Sotoayam.jpg`](https://commons.wikimedia.org/wiki/File:Sotoayam.jpg) oleh **Andreanrama** ([CC BY-SA 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/)).

---

## Fitur Utama

- **Klasifikasi Visual Otomatis (MobileNetV2 CNN)**: Mencapai akurasi sementara **86,7%** (`0.87`) dan **macro-F1 0,86** (`0.864`) pada 30 citra uji, melampaui *baseline* **linear SVM** dengan akurasi **66,7%** (`0.67`) dan **macro-F1 0,65** (`0.649`).
- **Pencatatan Asal-Usul Digital (ERC-721)**: Kontrak `GaleriKuliner.sol` menjamin *Work ID* unik dan tidak dapat diduplikasi (*anti-double minting*) sebagai bukti registrasi digital, bukan sertifikat hak cipta hukum.
- **Kontrol Hak Akses Berjenjang (AccessControl)**: Memisahkan peran `DEFAULT_ADMIN_ROLE` (pengelola) dan `CURATOR_ROLE` (kurator/verifikator).
- **Simulasi Metadata ERC-721 (IPFS Lokal)**: Payload metadata mengikuti standar *ERC-721 Metadata JSON Schema*, dengan pembuatan URI `ipfs://` secara simulasi lokal tanpa *live pinning*.
- **Web3 Interface Modern**: Antarmuka interaktif berbasis React 19, Tailwind CSS, dan Ethers.js v6 dengan *transaction state machine* lengkap (*IDLE → PREPARING → WAITING_APPROVAL → MINING → SUCCESS*).

---

## Model AI & Dataset

Model **MobileNetV2** (*transfer learning* CNN) dievaluasi bersama *baseline* **linear SVM** pada 210 citra kuliner (3 kelas). Audit pascapelatihan mendeteksi adanya beberapa pasangan citra hampir duplikat (*near-duplicate*) lintas partisi yang tidak tersaring oleh pengecekan duplikat eksak, sehingga seluruh metrik evaluasi di bawah dilaporkan sebagai hasil sementara (*provisional*). Dataset 210 citra tidak dipublikasikan di repositori ini.

### Distribusi Dataset (210 Citra)
| Kategori Kuliner | Train | Validation | Test | Total |
| :--- | :---: | :---: | :---: | :---: |
| **Pempek** | 50 | 10 | 10 | **70** |
| **Rendang** | 50 | 10 | 10 | **70** |
| **Soto** | 50 | 10 | 10 | **70** |
| **Total** | **150** | **30** | **30** | **210** |

### Evaluasi Klasifikasi Sementara (30 Citra Uji - MobileNetV2 vs. Baseline Linear SVM)
| Model / Kelas | Precision | Recall | F1-Score | Support |
| :--- | :---: | :---: | :---: | :---: |
| **MobileNetV2 - Pempek** | 1.00 | 0.70 | 0.82 | 10 |
| **MobileNetV2 - Rendang** | 0.90 | 0.90 | 0.90 | 10 |
| **MobileNetV2 - Soto** | 0.77 | 1.00 | 0.87 | 10 |
| **MobileNetV2 - Macro Avg** | **0.89** | **0.87** | **0.86** | **30** |
| **MobileNetV2 - Accuracy** | | | **0.87** | **30** |
| **Baseline Linear SVM - Macro Avg** | **0.68** | **0.67** | **0.65** | **30** |
| **Baseline Linear SVM - Accuracy** | | | **0.67** | **30** |

*Catatan: Nilai macro-F1 persis sebelum pembulatan adalah `0.864` (MobileNetV2) dan `0.649` (SVM).*

<p align="center">
  <img src=".github/assets/confusion_matrix.png" alt="Confusion Matrix MobileNetV2" width="400" />
</p>

---

## Struktur Direktori

```
.
├── 02_Data_dan_Aset/
│   └── manifest_sumber_izin.txt    # Manifest pembagian & lisensi (dataset 210 citra tidak dipublikasikan)
├── 03_Source/
│   ├── ai_model/                   # Script pelatihan dan evaluasi model MobileNetV2 & SVM
│   ├── blockchain/
│   │   ├── contracts/              # GaleriKuliner.sol (ERC-721 + AccessControl)
│   │   └── test/                   # Unit test smart contract (Chai/Mocha)
│   └── program/                    # Script praproses dataset (deduplikasi eksak, resize)
├── 04_Portofolio_Al_dan_Blockchain/
│   └── models/                     # Bobot model terlatih (kuliner_cnn_model.h5)
├── 05_Test_dan_Deployment/         # Metrik evaluasi & log pengujian teknis
├── frontend/                       # Antarmuka Web3 React 19 + Tailwind CSS + Ethers.js
├── app.py                          # Backend server Flask untuk endpoint prediksi AI
├── requirements.txt                # Dependensi Python
└── README.md                       # Dokumentasi repositori
```

---

## Panduan Menjalankan Aplikasi

### Prasyarat
- Python 3.10+
- Node.js v20+ dan npm
- Peramban web dengan ekstensi MetaMask

### 1. Backend AI (Flask)
```bash
# Aktifkan virtual environment
.\venv\Scripts\Activate.ps1    # Windows PowerShell
# source venv/bin/activate     # Linux / macOS

# Install dependensi (jika belum)
pip install -r requirements.txt

# Jalankan server API
python app.py
```
*Backend aktif pada `http://localhost:5000` dengan endpoint `/predict` dan `/health`.*

### 2. Frontend Web3 (React + Vite)
```bash
# Masuk ke direktori frontend
cd frontend

# Install dependensi
npm install

# Jalankan server pengembangan
npm run dev
```
*Aplikasi dapat diakses melalui peramban pada `http://localhost:5173`.*

### 3. Pengujian Smart Contract (Hardhat)
```bash
cd 03_Source/blockchain
npx hardhat test
```

---

## Arsitektur Smart Contract

Kontrak utama **`GaleriKuliner.sol`** mengimplementasikan:
- `ERC721`: Standar token non-fungible untuk merepresentasikan catatan asal-usul karya kuliner unik.
- `ERC721URIStorage`: Pengikatan URI metadata simulasi IPFS ke setiap Token ID.
- `AccessControl`: Batasan hak eksekusi pencetakan token (`mintDish`) hanya untuk akun kurator terverifikasi (`CURATOR_ROLE`).
- `WorkID Uniqueness`: Pemetaan *on-chain* untuk mencegah pencetakan ulang karya yang sama (*anti-duplikasi*).

---

## Tim Pengembang (Kelompok 3)

- **Muhammad Reza Saputra** - Frontend & Web3 Integration Engineer (DApp & Simulasi IPFS)
- **Anggi Prasetya Wati** - AI Integration & Evaluasi Model (Baseline SVM & Analisis Metrik)
- **Nabila Nurnaila** - Documentation, Deployment & Quality Assurance Lead
- **Gerin Rizky** - Lead AI & Dataset (Pengolahan Data & Model Utama MobileNetV2)
- **Nur Asinta Noviyani** - Ketua Tim, Smart Contract & Testing Engineer (Blockchain)

---

## Lisensi

Proyek ini dirilis di bawah lisensi [MIT](LICENSE). Foto contoh antarmuka di `frontend/public/samples/` mengikuti lisensi Creative Commons masing-masing pencipta di Wikimedia Commons.
