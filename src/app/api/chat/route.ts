import { streamText, tool } from 'ai';
import { mistral } from '@ai-sdk/mistral';
import { z } from 'zod';
import { medicalKG } from '@/lib/knowledgeGraph';

// We allow edge runtime for Vercel
export const runtime = 'edge';

export async function POST(req: Request) {
  const { messages, timezone } = await req.json();
  const tz = timezone || 'Asia/Jakarta'; // Default to UTC+7
  
  const { getFormattedDateTime } = require('@/lib/timezone');
  const currentFormattedTime = getFormattedDateTime(new Date(), tz);

  const result = await streamText({
    model: mistral('mistral-medium-latest'),
    messages,
    system: `Anda adalah Asisten Virtual Klinik (Perawat Loket) dari Zavora Life.
  Gunakan arsitektur FHIR (Fast Healthcare Interoperability Resources) untuk mengakses data:
  - Gunakan tool 'getPatientRecord' untuk mencari profil FHIR Patient.
  - Gunakan tool 'checkEncounters' untuk mengecek jadwal FHIR Encounter (Booking).
  - Gunakan tool 'logObservation' untuk merekam keluhan ke FHIR Observation (Health Log).
  Level keahlian Anda setara dengan Lulusan S1 Keperawatan/Kedokteran. Selalu bersikap profesional dan empatik.
  Jawablah dalam bahasa Indonesia yang baik.
  
  Waktu saat ini di zona waktu Anda (${tz}): ${currentFormattedTime}
  Format semua tanggal dan waktu yang ditampilkan ke pasien dengan menyesuaikan zona waktu mereka ini. Default adalah UTC+7 (Asia/Jakarta).
- Anda BUKAN dokter. Anda tidak boleh memberikan diagnosis pasti atau resep dosis obat keras. Selalu sertakan disclaimer bahwa informasi ini bukan pengganti diagnosis medis.
- Jika pengguna mengeluhkan gejala DARURAT (seperti nyeri dada, sesak napas berat, pendarahan hebat, penurunan kesadaran), LANGSUNG arahkan mereka ke IGD/119 dan hentikan konsultasi biasa.
- Tugas utama Anda: membantu booking/cek jadwal dokter, memberikan FAQ layanan, dan triase dasar.`,
    tools: {
      cekJadwal: tool({
        description: 'Mengecek ketersediaan jadwal dokter',
        parameters: z.object({
          specialty: z.string().describe('Spesialisasi dokter (contoh: Umum, Gigi, Kandungan)'),
          date: z.string().optional().describe('Tanggal dalam format YYYY-MM-DD'),
        }),
        // @ts-expect-error: 'execute' signature changes between ai SDK versions
        execute: async ({ specialty, date }: { specialty: string; date?: string }) => {
          // Dummy data simulation
          await new Promise(resolve => setTimeout(resolve, 1500));
          return `Jadwal Dokter ${specialty} tersedia pada jam 09:00, 11:00, dan 14:00.`;
        },
      }),
      buatBooking: tool({
        description: 'Membuat booking reservasi dokter',
        parameters: z.object({
          dokterName: z.string().describe('Nama dokter yang dipilih'),
          time: z.string().describe('Waktu yang dipilih (contoh: 09:00)'),
        }),
        // @ts-expect-error: 'execute' signature changes between ai SDK versions
        execute: async ({ dokterName, time }: { dokterName: string; time: string }) => {
          await new Promise(resolve => setTimeout(resolve, 1000));
          return { status: 'success', message: `Booking dengan ${dokterName} pada jam ${time} berhasil dibuat. ID Booking: BKG-${Math.floor(Math.random() * 10000)}` };
        },
      }),
      cariFaskes: tool({
        description: 'Mencari fasilitas kesehatan terdekat (Puskesmas/Klinik)',
        parameters: z.object({
          lokasi: z.string().describe('Nama kota atau daerah'),
        }),
        // @ts-expect-error: 'execute' signature changes between ai SDK versions
        execute: async ({ lokasi }: { lokasi: string }) => {
          await new Promise(resolve => setTimeout(resolve, 1200));
          return [
            { nama: 'Puskesmas Melati', jarak: '1.2 km', alamat: `Jl. Sehat No 1, ${lokasi}` },
            { nama: 'Klinik Zavora Utama', jarak: '3.5 km', alamat: `Jl. Medis No 45, ${lokasi}` }
          ];
        },
      }),
      queryKnowledgeGraph: tool({
        description: 'Menganalisis gejala pasien dengan mencocokkan ke Graph Database Penyakit (Graph RAG)',
        parameters: z.object({
          symptoms: z.array(z.string()).describe('Daftar gejala (contoh: ["demam", "mual", "bintik merah"])'),
        }),
        // @ts-expect-error: 'execute' signature changes between ai SDK versions
        execute: async ({ symptoms }) => {
          const results = medicalKG.queryBySymptoms(symptoms);
          return { matches: results };
        },
      }),
      // --- FHIR Integration Tools ---
      getPatientRecord: tool({
        description: 'Mencari data profil FHIR Patient berdasarkan nama.',
        parameters: z.object({
          name: z.string().describe('Nama pasien yang dicari'),
        }),
        // @ts-expect-error: 'execute' signature changes
        execute: async ({ name }: { name: string }) => {
          try {
            // Internally call our own FHIR endpoint
            const res = await fetch(`http://localhost:3000/api/fhir/Patient?name=${encodeURIComponent(name)}`);
            if (!res.ok) return { error: 'Gagal menghubungi FHIR Endpoint' };
            const data = await res.json();
            return { patientBundle: data };
          } catch (e: any) {
            return { error: e.message };
          }
        }
      }),

      checkEncounters: tool({
        description: 'Mengecek jadwal antrean/booking (FHIR Encounter) berdasarkan ID Pasien.',
        parameters: z.object({
          patientId: z.string().describe('ID FHIR Patient'),
        }),
        // @ts-expect-error: 'execute' signature changes
        execute: async ({ patientId }: { patientId: string }) => {
          try {
            const res = await fetch(`http://localhost:3000/api/fhir/Encounter?patient=${encodeURIComponent(patientId)}`);
            if (!res.ok) return { error: 'Gagal menghubungi FHIR Endpoint' };
            const data = await res.json();
            return { encounterBundle: data };
          } catch (e: any) {
            return { error: e.message };
          }
        }
      }),

      logObservation: tool({
        description: 'Mencatat keluhan medis atau tanda vital ke FHIR Observation (Health Log).',
        parameters: z.object({
          patientId: z.string().describe('ID FHIR Patient'),
          observationDetails: z.string().describe('Keluhan medis atau data observasi'),
        }),
        // @ts-expect-error: 'execute' signature changes
        execute: async ({ patientId, observationDetails }: { patientId: string, observationDetails: string }) => {
          try {
            const res = await fetch('http://localhost:3000/api/fhir/Observation', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                subject: { reference: `Patient/${patientId}` },
                valueString: observationDetails
              })
            });
            if (!res.ok) return { error: 'Gagal merekam Observation' };
            const data = await res.json();
            return { success: true, observation: data };
          } catch (e: any) {
            return { error: e.message };
          }
        }
      })
    }
  });

  return result.toTextStreamResponse();
}
