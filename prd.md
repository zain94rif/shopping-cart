# Product Requirements Document (PRD) — ShopCart

## 1. Ringkasan Produk
**ShopCart** adalah aplikasi web e-commerce frontend-only berbasis React 19 dan Vite yang mensimulasikan alur belanja online end-to-end dengan persistensi data di `localStorage`. Aplikasi ini memiliki dua sisi utama:
1. **Customer Storefront (`/`)**: Katalog produk, pencarian & filter, detail produk, wishlist, keranjang belanja (sidebar), dompet digital (*ShopCart Pay*), checkout, riwayat pesanan, dan profil pengguna.
2. **Admin Dashboard (`/admin`)**: Ringkasan metrik penjualan, manajemen produk (CRUD), manajemen pesanan & pembaruan status, serta daftar pelanggan.

---

## 2. Tujuan & Target Pengguna
- **Pelanggan (Customer)**: Menjelajahi produk, menyimpan produk favorit, mengelola saldo dompet digital, melakukan pembelian dengan validasi stok & saldo, serta memantau status pesanan.
- **Admin Toko**: Mengelola katalog & stok produk secara real-time, memproses status pesanan pelanggan, dan memantau performa pendapatan toko.

---

## 3. Kebutuhan Fungsional

### 3.1 Sisi Pelanggan (Customer Storefront)
| ID | Fitur | Deskripsi | Status |
|---|---|---|---|
| FR-C1 | Katalog & Pencarian Produk | Menampilkan grid produk, pencarian real-time (`useTransition`), filter kategori, dan pengurutan (harga/rating). | Perlu pengembangan (tambah sorting & sinkronisasi stok) |
| FR-C2 | Detail Produk (`/product/:id`) | Menampilkan deskripsi, stok tersedia, rating, produk terkait, serta tombol tambah ke keranjang/wishlist dengan validasi stok. | Perlu perbaikan (validasi stok habis/maksimal) |
| FR-C3 | Keranjang Belanja (Sidebar) | Tambah/kurangi kuantitas, hapus item (dengan dialog konfirmasi), subtotal, cek saldo wallet, serta tombol ke `/checkout` atau Pembayaran Instan. | Perlu perbaikan (batas stok & ikon produk) |
| FR-C4 | Dompet Digital (`/wallet`) | Saldo persisten, top-up preset & nominal kustom, riwayat transaksi debit/kredit/refund. | Sudah berjalan |
| FR-C5 | Checkout (`/checkout`) | Form penerima (nama, telepon, alamat), ringkasan pesanan, pembayaran via ShopCart Pay, pengurangan stok otomatis. | Perlu perbaikan (simpan nama & telepon ke order, kurangi stok) |
| FR-C6 | Riwayat Pesanan (`/orders`) | Daftar pesanan beserta status (*Pending, Processing, Shipped, Delivered, Cancelled*), detail penerima, dan opsi batalkan pesanan *Pending* dengan refund otomatis. | Perlu pengembangan (detail penerima & batal pesanan) |
| FR-C7 | Wishlist (`/wishlist`) | Simpan/hapus produk favorit dan tambah ke keranjang dengan validasi stok. | Perlu perbaikan (sinkronisasi produk dinamis) |
| FR-C8 | Profil Pengguna (`/profile`) | Ubah nama, email, telepon, dan alamat pengiriman default. | Sudah berjalan |

### 3.2 Sisi Admin (`/admin`)
| ID | Fitur | Deskripsi | Status |
|---|---|---|---|
| FR-A1 | Dashboard Overview (`/admin`) | Metrik total pendapatan, total pesanan, total produk aktif (sinkron), pesanan pending, tabel pesanan terbaru, dan bar distribusi status. | Perlu perbaikan (jumlah produk dinamis & hapus unused var) |
| FR-A2 | Manajemen Produk (`/admin/products`) | Tambah, edit, hapus produk yang tersinkronisasi langsung dengan katalog pelanggan via `ProductContext` + `localStorage`. | Perlu perbaikan (sinkronisasi global, kategori valid, modal konfirmasi) |
| FR-A3 | Manajemen Pesanan (`/admin/orders`) | Filter berdasarkan status, ubah status pesanan, dan modal detail pesanan lengkap (termasuk info penerima). | Perlu perbaikan (tampilkan info penerima) |
| FR-A4 | Data Pelanggan (`/admin/customers`) | Menampilkan data pelanggan aktif beserta saldo dan jumlah pesanannya. | Sudah berjalan |

---

## 4. Kebutuhan Non-Fungsional
- **Kualitas Kode**: Bebas error dan warning pada `oxlint` (`npm run lint`) serta sukses build produksi (`npm run build`).
- **Persistensi**: Semua state penting (`sc_products`, `sc_cart`, `sc_orders`, `sc_wallet_balance`, `sc_wallet_transactions`, `sc_user`, `sc_wishlist`) tersimpan aman di `localStorage`.
- **Responsivitas & Aksesibilitas**: Layout responsif untuk desktop dan mobile dengan feedback visual (toast notification & modal konfirmasi).

---

## 5. Arsitektur Teknis
- **Framework**: React 19 + Vite 8
- **Routing**: `react-router-dom` v7
- **State Management**: React Context (`AuthContext`, `ProductContext`, `CartContext`, `WalletContext`, `OrderContext`)
- **Linter**: `oxlint`
