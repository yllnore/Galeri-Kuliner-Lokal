# Galeri Kuliner Nusantara

> Sistem pencatatan hak cipta dan arsip digital kuliner tradisional Indonesia berbasis **AI Vision (Convolutional Neural Network)** dan **Blockchain Ethereum (ERC-721)** via **IPFS**.

[![Solidity](https://img.shields.io/badge/Solidity-^0.8.20-363636?logo=solidity&logoColor=white)](#arsitektur-smart-contract)
[![TensorFlow](https://img.shields.io/badge/TensorFlow-2.x-FF6F00?logo=tensorflow&logoColor=white)](#model-ai--dataset)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](#panduan-menjalankan-aplikasi)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite&logoColor=white)](#panduan-menjalankan-aplikasi)
[![Ethers](https://img.shields.io/badge/Ethers.js-v6-2535a0)](#panduan-menjalankan-aplikasi)
[![License](https://img.shields.io/badge/License-MIT-emerald)](#lisensi)

---

## Gambaran Umum

**Galeri Kuliner Nusantara** mengintegrasikan klasifikasi citra berbasis *Deep Learning* dengan sertifikasi kepemilikan terdesentralisasi. Sistem ini memvalidasi visual dokumentasi kuliner lokal (*Rendang, Pempek, Soto*) secara otomatis sebelum dicatatkan ke blockchain dengan metadata permanen di IPFS.

```
  [ Foto Kuliner ]
         │
         ▼
[ AI Vision Engine ]  ──( Kategori, Akurasi, Karakteristik Rasa/Tekstur )
         │
         ▼
 [ Kurasi & Review ]  ──( Metadata Hak Cipta, Work ID & Lisensi Adat )
         │
         ▼
  [ Mock IPFS CID ]   ──( Qm.../metadata.json )
         │
         ▼
[ GaleriKuliner.sol ] ──( mintDish() / ERC-721 URIStorage )
         │
         ▼
 [ NFT Terverifikasi ] ──( Sepolia Testnet / Localhost 8545 )
```

---

## Antarmuka Aplikasi

### 1. Dashboard Utama & Form Kurasi
Antarmuka kurasi terintegrasi dengan deteksi status jaringan Web3, input Work ID unik, dan form lisensi hak cipta budaya.

![Dashboard Utama](.github/assets/01_hero_overview.png)

### 2. Klasifikasi AI Vision Real-Time
Model CNN memproses foto hidangan (224×224 px) secara langsung, mendeteksi kelas kuliner (*Rendang, Pempek, Soto*), menghitung confidence score, dan mengekstraksi karakteristik visual khas hidangan.

![Prediksi AI Aktif](.github/assets/02_ai_curation_active.png)

### 3. Arsip & Koleksi NFT Terverifikasi
Katalog hidangan yang telah tercatat di smart contract, dilengkapi penanda Token ID, kategori warna, sumber tradisi, serta dompet pemilik.

![Galeri Koleksi NFT](.github/assets/03_gallery_grid.png)

### 4. Detail Metadata & Bukti Kepemilikan On-Chain
Inspeksi lengkap mencakup hash transaksi blockchain, URI metadata terdesentralisasi (`ipfs://`), narasi budaya resep, serta status lisensi kekayaan intelektual.

![Detail NFT Modal](.github/assets/04_nft_detail_modal.png)

### 5. Konfigurasi Smart Contract Dinamis
Modal injeksi alamat smart contract yang fleksibel untuk pengujian lintas jaringan (*Hardhat Localhost* atau *Ethereum Sepolia Testnet*).

![Konfigurasi Kontrak](.github/assets/05_contract_modal.png)

---

## Fitur Utama

- **Klasifikasi Visual Otomatis (CNN)**: Model neural network mendeteksi hidangan nusantara dengan tingkat akurasi pengujian **87%** pada dataset independen.
- **Pencatatan Hak Cipta Permanen (ERC-721)**: Kontrak `GaleriKuliner.sol` menjamin *Work ID* unik dan tidak dapat diduplikasi (*anti-double minting*).
- **Kontrol Hak Akses Berjenjang (AccessControl)**: Memisahkan peran `DEFAULT_ADMIN_ROLE` (pengelola) dan `CURATOR_ROLE` (kurator/verifikator).
- **Penyimpanan Metadata Terdesentralisasi (IPFS)**: Payload metadata mengikuti standar *ERC-721 Metadata JSON Schema*.
- **Web3 Interface Modern**: Antarmuka interaktif berbasis React 19, Tailwind CSS, dan Ethers.js v6 dengan *transaction state machine* lengkap (*IDLE → PREPARING → WAITING_APPROVAL → MINING → SUCCESS*).

---

## Model AI & Dataset

Model Convolutional Neural Network (CNN) dilatih khusus untuk mengenali hidangan warisan nusantara dengan partisi data yang bersih untuk mencegah *data leakage*.

### Distribusi Dataset (210 Citra)
| Kategori Kuliner | Train | Validation | Test | Total |
| :--- | :---: | :---: | :---: | :---: |
| **Pempek** | 50 | 10 | 10 | **70** |
| **Rendang** | 50 | 10 | 10 | **70** |
| **Soto** | 50 | 10 | 10 | **70** |
| **Total** | **150** | **30** | **30** | **210** |

### Evaluasi Klasifikasi (Data Uji Independen)
| Kelas | Precision | Recall | F1-Score | Support |
| :--- | :---: | :---: | :---: | :---: |
| **Pempek** | 1.00 | 0.70 | 0.82 | 10 |
| **Rendang** | 0.90 | 0.90 | 0.90 | 10 |
| **Soto** | 0.77 | 1.00 | 0.87 | 10 |
| **Akurasi Keseluruhan** | | | **0.87** | **30** |

<p align="center">
  <img src=".github/assets/confusion_matrix.png" alt="Confusion Matrix CNN" width="400" />
</p>

---

## Struktur Direktori

```
.
├── 02_Data_dan_Aset/
│   └── dataset_kuliner/            # Dataset terpartisi (train, val, test)
├── 03_Source/
│   ├── ai_model/                   # Script pelatihan dan evaluasi model CNN & SVM
│   ├── blockchain/
│   │   ├── contracts/              # GaleriKuliner.sol (ERC-721 + AccessControl)
│   │   └── test/                   # Unit test smart contract (Chai/Mocha)
│   └── program/                    # Script praproses dataset (deduplikasi, resize)
├── 04_Portofolio_Al_dan_Blockchain/
│   └── models/                     # Bobot model terlatih (kuliner_cnn_model.h5)
├── 05_Test_dan_Deployment/          # Metrik evaluasi & laporan pengujian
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
- `ERC721`: Standar token non-fungible untuk merepresentasikan hak cipta karya unik.
- `ERC721URIStorage`: Pengikatan URI metadata terdesentralisasi (IPFS) ke setiap Token ID.
- `AccessControl`: Batasan hak eksekusi pencetakan token (`mintDish`) hanya untuk akun kurator terverifikasi (`CURATOR_ROLE`).
- `WorkID Uniqueness`: Pemetaan on-chain untuk mencegah pencetakan ulang karya yang sama (*anti-duplikasi*).

---

## Tim Pengembang (Kelompok 3)

- **Muhammad Reza Saputra** — Frontend & Web3 Integration Engineer (DApp & IPFS)
- **Anggi Prasetya Wati** — AI Integration & Fitur Lanjutan (SVM & LLM)
- **Nabila Nurnaila** — Documentation, Deployment & Quality Assurance Lead
- **Gerin Rizky** — Lead AI & Dataset (Pengolahan Data & Model Utama)
- **Nur Asinta Noviyani** — Smart Contract & Testing Engineer (Blockchain)

---

## Lisensi

Proyek ini dirilis di bawah lisensi [MIT](LICENSE). Dokumentasi citra kuliner digunakan untuk kepentingan riset, pelestarian budaya tradisi, dan edukasi non-komersial.
