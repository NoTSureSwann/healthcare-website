# Panduan Push GitHub & Konfigurasi ENV / GitHub Push & ENV Configuration Guide

Dokumen ini menjelaskan langkah-langkah untuk melakukan push kode ke GitHub dan aturan konfigurasi Environment Variables untuk Zavora Life.
This document explains the steps to push the codebase to GitHub and the rules for configuring Environment Variables for Zavora Life.

---

## 1. Panduan Push Ke GitHub / Step-by-step to Push to GitHub

Karena lingkungan sandbox tidak memiliki akses kredensial/token ke akun GitHub Anda, Anda harus menjalankan perintah ini secara manual dari terminal lokal komputer Anda:
Since the sandbox environment lacks credential/token access to your GitHub account, you must run these commands manually from your local computer terminal:

### Langkah-langkah / Steps:

1. **Buka terminal (PowerShell atau Git Bash) di direktori proyek ini:**
   **Open terminal (PowerShell or Git Bash) in this project directory:**
   ```bash
   cd c:\Users\user\Documents\zavora-Life
   ```

2. **Pastikan Git sudah terinisialisasi dan remote origin terpasang:**
   **Verify Git is initialized and the remote origin is set:**
   ```bash
   git init
   git remote add origin https://github.com/NoTSureSwann/healthcare-website.git
   ```
   *(Jika remote origin sudah ada, lewati perintah di atas)*
   *(If remote origin already exists, skip the command above)*

3. **Buat commit lokal baru:**
   **Create a new local commit:**
   ```bash
   git add .
   git commit -m "feat: complete multi-platform PWA migration with AI Chatbot and FHIR compliance"
   ```

4. **Lakukan push ke repositori GitHub:**
   **Push to the GitHub repository:**
   ```bash
   git branch -M main
   git push -u origin main --force
   ```
   *Terminal akan meminta Anda untuk masuk (Login) menggunakan GitHub CLI atau browser untuk memverifikasi hak akses push Anda.*
   *The terminal will prompt you to login using GitHub CLI or browser to verify your push access rights.*

---

## 2. Aturan Environment Variables / Environment Variables Rules

Berikut adalah daftar variabel lingkungan (ENV) yang wajib dikonfigurasi untuk menjalankan aplikasi Zavora Life di lokal maupun di Vercel (Produksi).
Here is the list of environment variables (ENV) required to run Zavora Life locally and on Vercel (Production).

| Key | Value / Pattern | Description (Indonesian) | Description (English) |
| :--- | :--- | :--- | :--- |
| `DATABASE_URL` | `postgresql://user:pass@host:port/db?schema=public` | URL koneksi ke PostgreSQL database di Cloud (Supabase/Neon). | Connection URL for PostgreSQL cloud database (Supabase/Neon). |
| `MISTRAL_API_KEY` | `g5vmwT9FpbtPcUCxLRM0q0DmwJFRH0uV` *(atau key pribadi)* | API Key dari konsol Mistral AI untuk menggerakkan Chatbot Zavo. | API Key from Mistral AI console to power Zavo Chatbot. |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` atau URL domain Vercel Anda | URL utama aplikasi untuk integrasi service worker dan QR. | Main application URL for service worker and QR integration. |
| `NEXT_PUBLIC_GEO_DEFAULT_LAT` | `-6.2088` (Default Jakarta) | Koordinat Latitude default untuk validasi geolocation. | Default Latitude coordinate for geolocation validation. |
| `NEXT_PUBLIC_GEO_DEFAULT_LNG` | `106.8456` (Default Jakarta) | Koordinat Longitude default untuk validasi geolocation. | Default Longitude coordinate for geolocation validation. |

### Catatan Penting / Important Notes:
1. **Lokal / Local:** Buat file `.env` di root direktori proyek, lalu salin isi dari `.env.example` dan sesuaikan nilainya.
   **Local:** Create a `.env` file in the project root directory, copy contents from `.env.example`, and adjust the values.
2. **Produksi / Production (Vercel):** Jangan mengunggah file `.env` ke GitHub (sudah ter-ignore oleh `.gitignore`). Masukkan kunci-kunci di atas secara manual di dashboard pengaturan Vercel -> Environment Variables.
   **Production (Vercel):** Do not upload `.env` to GitHub (already ignored by `.gitignore`). Insert the keys above manually in Vercel dashboard -> Settings -> Environment Variables.
