# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## Budget Tracker — Anak Kos Edition

---

## 1. Product Vision

Budget Tracker adalah aplikasi keuangan personal berbasis web yang dirancang khusus untuk Gen Z (terutama mahasiswa/anak kos) agar dapat mengelola uang secara praktis, cepat, dan visual tanpa kompleksitas aplikasi finansial tradisional.

Produk ini mengutamakan:
- Kecepatan input
- Visual clarity
- Emotional awareness (user sadar kondisi keuangan)

---

## 2. Problem Statement

User sering:
- Tidak sadar uang habis ke mana
- Malas mencatat pengeluaran
- Overbudget tanpa tracking
- Aplikasi finansial terlalu kompleks

---

## 3. Solution

Menyediakan:
- Input super cepat (≤ 3 detik)
- Dashboard visual real-time
- Feedback instan (saldo naik/turun)
- UI yang “nagih dipakai”

---

## 4. Target User

- Mahasiswa
- Anak kos
- Freelancer pemula
- Gen Z usia 17–25

---

## 5. Core Features

---

### 5.1 Quick Add Transaction (SUPER PRIORITY)

#### Input:
- Amount (numeric only)
- Type:
  - Income
  - Expense
- Category (select)
- Note (optional)

#### UX:
- Modal popup (center / bottom sheet mobile)
- Autofocus input
- Enter = submit
- Input harus <3 detik

---

### 5.2 Smart Balance Dashboard

#### Menampilkan:
- Current Balance
- Total Income
- Total Expense

#### UX:
- Balance besar (hero section)
- Animated number count-up
- Color logic:
  - Hijau → aman
  - Kuning → warning
  - Merah → bahaya

---

### 5.3 Transaction Feed

#### List:
- Sorted by latest
- Infinite scroll feel

#### Item:
- Icon kategori
- Amount
- Date
- Note

#### Interaction:
- Hover:
  - reveal delete button
- Click:
  - expand detail
- Delete:
  - smooth fade-out animation

---

### 5.4 Category System

Default:
- Makan
- Nongkrong
- Transport
- Belanja
- Tagihan
- Lainnya

#### UI:
- Icon + warna
- Pill selector

---

### 5.5 Chart & Analytics

#### Charts:
1. Pie Chart:
   - distribusi pengeluaran
2. Bar Chart:
   - income vs expense

#### Behavior:
- Smooth animation load
- Real-time update
- Tooltip hover

---

### 5.6 Monthly Summary Card

Menampilkan:
- Total bulan ini
- Pengeluaran terbesar
- Kategori paling boros

---

### 5.7 Local Storage Engine

- Semua data disimpan di browser
- Format JSON
- Auto load saat app dibuka

---

## 6. UI/UX SYSTEM (VERY IMPORTANT)

---

### 6.1 Design Language

Style:
- Modern SaaS
- Clean minimal
- Slight glassmorphism
- Depth via shadow

---

### 6.2 Color System

Primary:
- Indigo / Blue gradient

Neutral:
- Zinc / Slate

Feedback:
- Green → income
- Red → expense

---

### 6.3 Layout Structure

1. Header (Balance Hero)
2. Summary Cards
3. Chart Section
4. Transaction List
5. Floating Add Button

---

### 6.4 Component System

#### Cards
- rounded-2xl
- backdrop blur
- subtle border
- soft shadow

#### Buttons
- Primary → gradient
- Secondary → ghost
- Hover → scale + shadow

#### Input
- clean
- focus ring indigo
- no border clutter

#### Modal
- smooth slide up
- blur background

---

### 6.5 Micro Interactions

- Hover:
  - scale 1.02
- Click:
  - scale 0.97
- Transition:
  - ease-in-out 200ms

---

### 6.6 Animation System

- Number counter (balance)
- Fade-in list items
- Slide-up modal
- Chart animation
- Delete → fade + collapse

---

## 7. User Flow

### Add Transaction Flow

1. User klik "+"
2. Modal muncul
3. Input amount
4. Pilih kategori
5. Submit
6. Dashboard update realtime

---

## 8. Data Structure

```json
{
  "id": "uuid",
  "type": "income",
  "amount": 50000,
  "category": "makan",
  "note": "ayam geprek",
  "date": "2026-03-25T10:00:00"
}

## 9. State Management

- useState untuk mengelola state UI
- useEffect untuk sinkronisasi data dengan localStorage
- State harus selalu reactive (update langsung ke UI tanpa reload)

---

## 10. Technical Stack

- Next.js (App Router)
- Tailwind CSS
- shadcn-style component system
- localStorage (tanpa backend)

---

## 11. File Structure
/app
/components
Header.js
BalanceCard.js
TransactionList.js
AddModal.js
ChartSection.js
/utils
storage.js
formatter.js


---

## 12. Performance Requirements

- Input latency < 100ms
- Tidak ada page reload
- Update UI harus instan setelah input
- Animasi smooth tanpa lag

---

## 13. Edge Cases

- Input kosong → tidak boleh submit
- Nominal negatif → ditolak
- localStorage kosong → tampilkan state default
- Data corrupt → reset otomatis ke default
- Nominal terlalu besar → beri validasi

---

## 14. MVP Scope

### Include:
- Add transaction
- Balance dashboard
- Transaction list
- Basic chart visualization
- Data persistence via localStorage

### Exclude:
- Login system
- Backend / database
- Multi-user support

---

## 15. Future Enhancements

- Export data ke CSV
- Dark / light mode toggle
- Budget limit alert
- Weekly & monthly analytics
- Sinkronisasi antar device (cloud)
- Custom kategori

---

## 16. Success Criteria

- User dapat menambahkan transaksi < 3 detik
- Saldo langsung ter-update setelah input
- UI terasa ringan dan responsif
- User kembali menggunakan aplikasi secara rutin

---

## 17. Key Differentiator

- Input super cepat
- Visual keuangan yang jelas
- UX sederhana & tidak ribet
- Fokus pada kebutuhan Gen Z