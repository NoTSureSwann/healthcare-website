# Zavora Life - Platform Layanan Kesehatan Terpadu

Zavora Life adalah platform kesehatan terpadu berbasis AI, RAG, dan Interoperabilitas data medis yang dirancang dengan Next.js 15, Tailwind CSS, dan Supabase Database. Platform ini dirancang untuk menggantikan framework berat (seperti Ionic) demi performa rendering server-side yang optimal dan bebas hydration mismatch.

---

## 📌 Alur Kerja Sistem (Diagram Visual)

Berikut adalah diagram alur data dari pencatatan keluhan pasien hingga tindakan oleh dokter dan kasir:

```mermaid
sequenceDiagram
    autonumber
    actor Pasien
    actor Dokter
    actor Admin
    participant AI as Asisten AI (Mistral)
    participant DB as Supabase PostgreSQL

    Pasien->{ }DB: Catat Gejala Hari Ini (HealthLog)
    Pasien->{ }AI: Tanya Gejala Awal
    AI-->>Pasien: Rekomendasi Triage Awal
    Dokter->{ }DB: Ambil Antrean Pasien (Daftar Tunggu)
    DB-->>Dokter: Log Gejala & Triage AI
    Dokter->{ }DB: Kirim Diagnosa & Resep (Tabel Payment & Booking)
    Admin->{ }DB: Scan QR Tagihan Pasien
    Admin->{ }DB: Validasi Pembayaran + Geo-Location (Anti-Fraud)
    DB-->>Admin: Pembayaran Dikonfirmasi (Lunas)
```

---

## 🛠️ Arsitektur & Metode Implementasi

1. **Frontend Murni (React + Tailwind CSS):**
   - Migrasi total dari Ionic ke komponen React murni berbasis Tailwind CSS. Menghilangkan elemen `IonPage`, `IonContent`, dll. untuk mendukung penuh rendering Next.js 15 dan React 19.
2. **Koneksi Database Supabase (Direct vs Transaction Pooler):**
   - **Transaction Pooler (Port 6543):** Menggunakan `pgbouncer=true` di `DATABASE_URL` untuk meminimalkan beban koneksi database saat runtime API.
   - **Session/Direct Connection (Port 5432):** Menggunakan koneksi langsung `DIRECT_URL` untuk eksekusi migrasi Prisma schema.
3. **Penyimpanan Offline (PWA Ready):**
   - Mendukung pencatatan `HealthLog` offline menggunakan `IndexedDB` (`src/lib/idb.ts`) yang tersinkronisasi otomatis via *Service Worker* saat koneksi internet kembali online.
4. **Anti-Fraud Validator:**
   - Halaman kasir dilengkapi verifikasi berbasis *HTML5 QR Scanner* dan pencatatan koordinat geolokasi kasir secara real-time untuk mencegah fraud transaksi tagihan.

---

## ⚡ Optimalisasi Algoritma

Platform ini mengimplementasikan pemrosesan data dengan kompleksitas algoritma yang optimal di server action (`src/app/admin/actions.ts`):

### 1. Eliminasi Query N+1
* **Metode Salah (N+1 Queries):**
  Melakukan pencarian pasien lalu melakukan perulangan `findMany` booking untuk setiap pasien. Jika terdapat $N$ pasien, akan ada $N+1$ koneksi database terpisah.
* **Solusi Optimal ($O(1)$ database trip):**
  Menggunakan fitur `include` pada Prisma Client untuk melakukan *JOIN Query* secara langsung di level database PostgreSQL.

### 2. Pengelompokan Data Beban Kerja Dokter (Memory-Based Optimization)
* **Algoritma Lama ($O(N \times M)$):** Looping nested berulang-ulang untuk mencari dokter dari daftar booking.
* **Algoritma Baru ($O(N)$):**
  Menggunakan **Hash Map** untuk melacak jumlah booking per spesialisasi dokter. Pencarian dan penyimpanan di memori disederhanakan menjadi operasi $O(1)$ untuk setiap entri data.

```typescript
const bookingByDoctorMap = new Map<string, number>();
patientsWithRelations.forEach((patient) => {
  patient.bookings.forEach((booking) => {
    const currentCount = bookingByDoctorMap.get(booking.doctor) || 0;
    bookingByDoctorMap.set(booking.doctor, currentCount + 1); // Operasi O(1)
  });
});
```

---

## 🗄️ Skema Database (Supabase / Prisma)

Struktur tabel utama yang terintegrasi di database Supabase:

* **`User`**: Menyimpan kredensial dasar dan relasi profil berdasarkan Role (`ADMIN`, `DOKTER`, `PASIEN`).
* **`Patient`**: Data detail pasien termasuk nomor BPJS, SATUSEHAT ID, dan US NPI.
* **`Doctor`**: Informasi dokter spesialis, nomor STR, faskes, dan telepon.
* **`Booking`**: Antrean janji temu pasien dengan status (`PENDING`, `CONFIRMED`, `COMPLETED`, `CANCELLED`).
* **`HealthLog`**: Riwayat pencatatan gejala mandiri pasien (suhu tubuh, tekanan darah, dan gejala fisik).
* **`Payment`**: Log tagihan finansial lengkap dengan pencatatan geolokasi transaksi (`geoLat`, `geoLng`) sebagai bukti fisik kasir.
* **`SecurityIncident` & `AuditLog`**: Log analisis forensik keamanan SOC L3 (IP Address, User Agent, jenis pelanggaran).

---

## 🔑 Kredensial Login (Akses Demo)

Sistem otentikasi dilengkapi portal login tenaga medis khusus (`/login`). Untuk pengujian *prototype*, gunakan format kredensial berikut:

| Peran (Role) | NIK / ID Karyawan | Password / PIN | Tujuan Dashboard |
| :--- | :--- | :--- | :--- |
| **Admin Loket** | `ADM-1234` | *(Bebas/Sembarang)* | Command Center B2B (`/admin`) |
| **Dokter** | `DR-5678` | *(Bebas/Sembarang)* | Antrean & Diagnostik (`/doctor/monitoring`) |

---

## ⚠️ Catatan Audit Keamanan
Sistem SOC (Security Operations Center) mendeteksi dan menyimpan insiden log forensik pada tabel `SecurityIncident` dengan detail alamat IP asal, jenis pelanggaran, serta status penahanan (*containment*).
