const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function seed() {
  console.log('🌱 Seeding Supabase database...\n');

  // 1. Create Users with profiles
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@zavora.co.id',
      role: 'ADMIN',
      adminProfile: {
        create: {
          employeeId: 'EMP-001',
          name: 'Siti Nurhaliza',
          roleTitle: 'Admin Loket',
        },
      },
    },
    include: { adminProfile: true },
  });
  console.log('✓ Admin:', adminUser.adminProfile.name);

  const doctorUser1 = await prisma.user.create({
    data: {
      email: 'dr.ahmad@zavora.co.id',
      role: 'DOKTER',
      doctorProfile: {
        create: {
          strNumber: 'STR-2024-001',
          name: 'dr. Ahmad Fauzi, Sp.JP',
          specialty: 'Kardiologi',
          faskesName: 'Klinik Pratama Zavora',
          phone: '+628123456789',
        },
      },
    },
    include: { doctorProfile: true },
  });
  console.log('✓ Dokter:', doctorUser1.doctorProfile.name);

  const doctorUser2 = await prisma.user.create({
    data: {
      email: 'dr.budi@zavora.co.id',
      role: 'DOKTER',
      doctorProfile: {
        create: {
          strNumber: 'STR-2024-002',
          name: 'dr. Budi Santoso',
          specialty: 'Umum',
          faskesName: 'Klinik Pratama Zavora',
          phone: '+628198765432',
        },
      },
    },
    include: { doctorProfile: true },
  });
  console.log('✓ Dokter:', doctorUser2.doctorProfile.name);

  // 2. Create Patients
  const patient1 = await prisma.patient.create({
    data: {
      name: 'Rina Wulandari',
      nik: '3201012345678901',
      phone: '+628111222333',
      bpjsNumber: 'BPJS-001234',
      satusehatId: 'SS-P-001',
    },
  });
  console.log('✓ Pasien:', patient1.name);

  const patient2 = await prisma.patient.create({
    data: {
      name: 'Dedi Kurniawan',
      nik: '3201019876543210',
      phone: '+628444555666',
      bpjsNumber: 'BPJS-005678',
    },
  });
  console.log('✓ Pasien:', patient2.name);

  // 3. Create Bookings
  const booking1 = await prisma.booking.create({
    data: {
      patientId: patient1.id,
      doctor: 'dr. Ahmad Fauzi, Sp.JP',
      specialty: 'Kardiologi',
      dateTime: new Date('2026-08-14T09:00:00+07:00'),
      status: 'CONFIRMED',
    },
  });
  console.log('✓ Booking:', booking1.id);

  const booking2 = await prisma.booking.create({
    data: {
      patientId: patient2.id,
      doctor: 'dr. Budi Santoso',
      specialty: 'Umum',
      dateTime: new Date('2026-08-14T10:30:00+07:00'),
      status: 'PENDING',
    },
  });
  console.log('✓ Booking:', booking2.id);

  // 4. Create Health Logs
  await prisma.healthLog.create({
    data: {
      patientId: patient1.id,
      symptoms: 'Nyeri dada sebelah kiri, sesak napas',
      temperature: 36.8,
      bloodPress: '140/90',
      notes: 'Riwayat hipertensi keluarga',
    },
  });
  console.log('✓ HealthLog for', patient1.name);

  // 5. Create Articles
  await prisma.article.create({
    data: {
      title: 'Mengenal Gejala Awal Penyakit Jantung',
      content: 'Penyakit jantung merupakan salah satu penyebab kematian tertinggi di Indonesia...',
      category: 'Kardiologi',
    },
  });
  console.log('✓ Article: Kardiologi');

  // 6. Create Medications
  await prisma.medication.createMany({
    data: [
      { name: 'Amlodipine 5mg', disease: 'Hipertensi', priceIDR: 15000, priceUSD: 0.95 },
      { name: 'Metformin 500mg', disease: 'Diabetes', priceIDR: 12000, priceUSD: 0.75 },
      { name: 'Paracetamol 500mg', disease: 'Demam/Nyeri', priceIDR: 5000, priceUSD: 0.30 },
    ],
  });
  console.log('✓ Medications: 3 items');

  // 7. Create Consultation Fees
  await prisma.consultationFee.createMany({
    data: [
      { specialty: 'Kardiologi', priceIDR: 250000, priceUSD: 15.50 },
      { specialty: 'Umum', priceIDR: 100000, priceUSD: 6.25 },
      { specialty: 'Penyakit Dalam', priceIDR: 200000, priceUSD: 12.50 },
    ],
  });
  console.log('✓ ConsultationFees: 3 items');

  // 8. Create Payment
  await prisma.payment.create({
    data: {
      bookingId: booking1.id,
      currency: 'IDR',
      subtotal: 265000,
      taxAmount: 29150,
      total: 294150,
      status: 'VALIDATED',
      geoLat: -6.2088,
      geoLng: 106.8456,
      validatedBy: adminUser.id,
      validatedAt: new Date(),
    },
  });
  console.log('✓ Payment: validated');

  // 9. Activity Log
  await prisma.activityLog.create({
    data: {
      userId: adminUser.id,
      action: 'SEED_DATABASE',
      details: 'Initial seed data for Zavora Life',
      specialty: 'Admin',
    },
  });
  console.log('✓ ActivityLog');

  console.log('\n✅ Seed complete! Check your Supabase dashboard → Table Editor → schema "public"');
}

seed()
  .catch(e => { console.error('Seed error:', e); process.exit(1); })
  .finally(() => prisma.$disconnect());
