# Progress Pengembangan — ShopCart

Terakhir diperbarui: **27 Desember 2026**

## 1. Hasil Audit Aplikasi Awal
- **Build & Lint**:
  - `npm run build` berhasil (67 modul, output ke `dist/`).
  - `npm run lint` (`oxlint`) melaporkan **0 error** dan **5 warning**:
    1. `src/pages/admin/AdminDashboard.jsx`: variabel `balance` dari `useWallet()` tidak digunakan.
    2. `src/context/AuthContext.jsx`, `CartContext.jsx`, `WalletContext.jsx`, `OrderContext.jsx`: `react(only-export-components)` karena context dan provider berada di satu file.
- **Temuan Fungsional & Bug**:
  1. **Katalog Produk Tidak Tersinkronisasi**: `AdminProducts.jsx` memakai state lokal (`useState`), sehingga perubahan produk (tambah/edit/hapus) tidak tersimpan ke `localStorage` dan tidak muncul di halaman pelanggan (`HomePage`, `ProductDetailPage`, `WishlistPage`, `AdminDashboard`).
  2. **Manajemen Stok Belum Berjalan**: Stok produk tidak dicek saat menambah item ke keranjang atau menambah kuantitas, dan stok tidak berkurang saat checkout berhasil.
  3. **Bug Kategori Default di Admin**: `AdminProducts.jsx` menggunakan `categories[0]` (`'All'`) sebagai kategori default saat menambah produk baru.
  4. **Dialog Hapus Tidak Konsisten**: `AdminProducts.jsx` masih memakai `window.confirm` alih-alih komponen `ConfirmationDialog`.
  5. **Data Penerima di Checkout Hilang**: `CheckoutPage.jsx` menyediakan input `recipientName` dan `phone`, namun `OrderContext.createOrder` hanya menyimpan `shippingAddress`.
  6. **Fitur Pelanggan yang Bisa Ditingkatkan**: Belum ada sorting produk di `HomePage`, belum ada opsi pembatalan pesanan `Pending` (dengan refund wallet & kembalikan stok) di `OrderHistoryPage`.

---

## 2. Log Kemajuan Pengembangan

### Fase 1: Audit & Dokumentasi (Selesai)
- [x] Memeriksa seluruh struktur folder, context, hooks, halaman customer, dan halaman admin.
- [x] Menjalankan `npm run lint` dan `npm run build` untuk baseline.
- [x] Membuat `prd.md` dan `progress.md`.

### Fase 2: Pengembangan Fitur & Perbaikan Bug (Selesai)
- [x] Memisahkan definisi React Context ke `src/context/contexts.js` untuk menghilangkan warning `oxlint`.
- [x] Membuat `ProductContext` + `useProducts` hook dengan persistensi `localStorage` (`sc_products`), operasi CRUD, `decrementStock`, dan `restoreStock`.
- [x] Mengintegrasikan validasi stok pada `CartContext`, `CustomerLayout`, `HomePage`, `ProductDetailPage`, dan `WishlistPage`.
- [x] Menambahkan fitur sorting produk dan tampilan jumlah produk pada `HomePage`.
- [x] Menyimpan `recipientName` dan `phone` pada `OrderContext` dan menampilkannya di `OrderHistoryPage` & `AdminOrders`.
- [x] Menambahkan fitur pembatalan pesanan berstatus `Pending` di `OrderHistoryPage` (refund saldo ke `WalletContext` + kembalikan stok ke `ProductContext`).
- [x] Memperbaiki `AdminDashboard` (hapus unused `balance`, hitung jumlah produk dari `ProductContext`) dan `AdminProducts` (gunakan `ProductContext`, kategori valid tanpa `'All'`, serta `ConfirmationDialog`).

### Fase 3: Verifikasi Akhir (Selesai)
- [x] Jalankan `npm run lint` — **0 warnings, 0 errors** (35 files).
- [x] Jalankan `npm run build` — **sukses** (70 modules, `dist/`).
- [x] Perbarui status di `progress.md`.
