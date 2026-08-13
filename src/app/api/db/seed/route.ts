import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST() {
  try {
    // 1. Seed Patients
    const patient1 = await prisma.patient.upsert({
      where: { nik: '3171012345670001' },
      update: {},
      create: {
        name: 'Budi Santoso',
        nik: '3171012345670001',
        phone: '081234567890',
        bpjsNumber: '0001234567890',
        satusehatId: 'P-987654321',
        usNpi: '1234567890',
      },
    });

    const patient2 = await prisma.patient.upsert({
      where: { nik: '3171012345670002' },
      update: {},
      create: {
        name: 'Siti Aminah',
        nik: '3171012345670002',
        phone: '081987654321',
        bpjsNumber: '0009876543210',
        satusehatId: 'P-123456789',
      },
    });

    // 2. Seed Doctor
    const doctor1 = await prisma.doctor.upsert({
      where: { strNumber: 'STR-999888777' },
      update: {},
      create: {
        name: 'Dr. Budi Santoso, Sp.JP',
        strNumber: 'STR-999888777',
        specialty: 'Kardiologi',
        faskesName: 'Klinik Pratama Zavora',
        phone: '081122334455',
        user: {
          create: {
            email: 'dr.budi@zavora.local',
            role: 'DOKTER',
          },
        },
      },
    });

    // 3. Seed Bookings
    const booking1 = await prisma.booking.create({
      data: {
        patientId: patient1.id,
        doctor: doctor1.name,
        specialty: doctor1.specialty,
        dateTime: new Date(),
        status: 'CONFIRMED',
      },
    });

    const booking2 = await prisma.booking.create({
      data: {
        patientId: patient2.id,
        doctor: doctor1.name,
        specialty: doctor1.specialty,
        dateTime: new Date(),
        status: 'PENDING',
      },
    });

    // 4. Seed Health Logs
    await prisma.healthLog.create({
      data: {
        patientId: patient1.id,
        symptoms: 'Nyeri dada kiri menjalar ke punggung, keringat dingin sejak pagi',
        temperature: 36.8,
        bloodPress: '130/85',
        notes: 'Pasien memiliki riwayat hipertensi',
      },
    });

    await prisma.healthLog.create({
      data: {
        patientId: patient2.id,
        symptoms: 'Demam 39C, batuk kering 3 hari',
        temperature: 39.0,
        bloodPress: '120/80',
      },
    });

    // 5. Seed Security Incidents
    await prisma.securityIncident.create({
      data: {
        title: 'Suspicious Login Attempt',
        severity: 'CRITICAL',
        status: 'OPEN',
        rootCause: 'Brute force IP subnet 192.168.1.0/24',
        auditLogs: {
          create: {
            ipAddress: '192.168.1.45',
            userAgent: 'Mozilla/5.0 (Windows NT 10.0)',
            action: 'FAILED_LOGIN_ATTEMPT',
          },
        },
      },
    });

    await prisma.securityIncident.create({
      data: {
        title: 'Multiple Failed Payment Validations',
        severity: 'HIGH',
        status: 'CONTAINED',
        rootCause: 'Invalid QR verification token from unauthorized gateway',
        auditLogs: {
          create: {
            ipAddress: '10.0.0.12',
            userAgent: 'Curl/7.68.0',
            action: 'INVALID_QR_SCAN',
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully with sample healthcare records!',
    });
  } catch (error: any) {
    console.error('Seed error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
