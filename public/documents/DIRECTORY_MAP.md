# Peta Struktur Proyek / Project Structure Map (Zavora Life)

Berikut adalah daftar dokumen dan struktur file utama dalam proyek Zavora Life beserta penjelasan singkat dalam Bahasa Indonesia dan Bahasa Inggris.
Here is the list of documents and main file structure in the Zavora Life project along with a brief description in Indonesian and English.

| File / Folder Path | Indonesian Description | English Description |
| :--- | :--- | :--- |
| `src/app/page.tsx` | Landing page utama Zavora Life dengan portal pasien, dokter, dan admin. | The main landing page of Zavora Life with patient, doctor, and admin portals. |
| `src/app/login/page.tsx` | Halaman login terpusat untuk dokter dan admin loket. | Centralized login page for doctors and cashier/admin. |
| `src/app/patient/dashboard/page.tsx` | Dashboard pasien untuk monitoring antrean real-time dan pemindaian pembayaran QRIS. | Patient dashboard for real-time queue monitoring and QRIS payment scanning. |
| `src/app/patient/profile/page.tsx` | Halaman CRUD profil pasien dengan nama & email read-only dan tombol hapus akun. | Patient profile CRUD page with read-only name & email and account deletion button. |
| `src/app/doctor/monitoring/page.tsx` | Dashboard monitoring antrean pasien dan penetapan resep/tagihan berdasarkan diagnosa. | Doctor monitoring dashboard for patient queues and prescription/billing setup. |
| `src/app/admin/security/page.tsx` | Dashboard SOC L3 untuk monitoring insiden keamanan siber dan isolasi ancaman. | SOC L3 dashboard for cyber security incident monitoring and threat isolation. |
| `src/app/admin/reports/page.tsx` | Portal ekspor log aktivitas interaksi AI dan validasi pembayaran ke format CSV. | Export portal for AI interaction logs and payment validation logs to CSV format. |
| `src/app/documents/page.tsx` | Halaman repositori dokumen kepatuhan hukum (HIPAA, FHIR, PERMENKES, UU ITE, UU PDP). | Repository page for legal compliance documents (HIPAA, FHIR, PERMENKES, UU ITE, UU PDP). |
| `src/app/api/chat/route.ts` | Endpoint chatbot Mistral AI RAG dengan integrasi pencarian Knowledge Graph medis. | Mistral AI RAG chatbot endpoint integrated with medical Knowledge Graph search. |
| `src/app/api/fhir/Patient/route.ts` | API FHIR-lite CRUD untuk data demografis Pasien (Patient resource). | FHIR-lite CRUD API for patient demographic data (Patient resource). |
| `src/app/api/fhir/Practitioner/route.ts` | API FHIR-lite untuk daftar data dokter spesialis (Practitioner resource). | FHIR-lite API for specialist doctor data list (Practitioner resource). |
| `src/app/api/fhir/Encounter/route.ts` | API FHIR-lite untuk mapping antrean poliklinik dan janji temu (Encounter resource). | FHIR-lite API for clinic queue and appointment mapping (Encounter resource). |
| `src/app/api/fhir/Observation/route.ts` | API FHIR-lite untuk mencatat dan mengambil log gejala medis (Observation resource). | FHIR-lite API to record and fetch medical symptom logs (Observation resource). |
| `src/lib/timezone.ts` | Utilitas konversi timestamp waktu berdasarkan lokasi deteksi geolokasi (Default UTC+7). | Timezone conversion utility based on geolocation context (Default UTC+7). |
| `src/lib/securityAudit.ts` | Utilitas backend untuk mencatat audit log forensik dan menaikkan insiden keamanan otomatis. | Backend utility to log forensic audits and auto-elevate security incidents. |
| `src/lib/knowledgeGraph.ts` | Graph database lokal sederhana berisi relasi gejala penyakit untuk triase awal AI. | Simple local graph database of disease-symptom relations for AI triage. |
| `prisma/schema.prisma` | Konfigurasi skema database SQLite (Lokal) / PostgreSQL (Produksi) melalui Prisma. | Database schema configuration for SQLite (Local) / PostgreSQL (Production) via Prisma. |
| `.env` | File konfigurasi environment local (Database URL, Mistral API Key, dll). | Local environment configuration file (Database URL, Mistral API Key, etc). |
| `vercel_deployment_guide.md` | Panduan langkah demi langkah dan aturan variabel env untuk deploy ke Vercel. | Step-by-step guide and env variable rules for deploying to Vercel. |
