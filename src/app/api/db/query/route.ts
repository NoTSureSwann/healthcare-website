import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET /api/db/query?type=users|admins|doctors|patients|payments|incidents|healthLogs|bookings|summary
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type') || 'summary';
    const id = searchParams.get('id');

    if (type === 'users') {
      const users = id 
        ? await prisma.user.findUnique({ where: { id }, include: { adminProfile: true, doctorProfile: true, patientProfile: true } })
        : await prisma.user.findMany({ include: { adminProfile: true, doctorProfile: true, patientProfile: true } });
      return NextResponse.json({ success: true, data: users });
    }

    if (type === 'admins') {
      const admins = id 
        ? await prisma.admin.findUnique({ where: { id }, include: { user: true } })
        : await prisma.admin.findMany({ include: { user: true } });
      return NextResponse.json({ success: true, data: admins });
    }

    if (type === 'doctors') {
      const doctors = id 
        ? await prisma.doctor.findUnique({ where: { id }, include: { user: true } })
        : await prisma.doctor.findMany({ include: { user: true } });
      return NextResponse.json({ success: true, data: doctors });
    }

    if (type === 'patients') {
      const bpjs = searchParams.get('bpjs');
      const satusehat = searchParams.get('satusehat');
      const npi = searchParams.get('npi');

      let whereClause: any = {};
      if (id) whereClause.id = id;
      if (bpjs) whereClause.bpjsNumber = bpjs;
      if (satusehat) whereClause.satusehatId = satusehat;
      if (npi) whereClause.usNpi = npi;

      const patients = (id || bpjs || satusehat || npi)
        ? await prisma.patient.findFirst({ where: whereClause, include: { bookings: true, healthLogs: true } })
        : await prisma.patient.findMany({ include: { bookings: true, healthLogs: true } });
      return NextResponse.json({ success: true, data: patients });
    }

    if (type === 'payments') {
      const payments = id 
        ? await prisma.payment.findUnique({ where: { id } })
        : await prisma.payment.findMany({ orderBy: { createdAt: 'desc' } });
      return NextResponse.json({ success: true, data: payments });
    }

    if (type === 'incidents') {
      const incidents = id 
        ? await prisma.securityIncident.findUnique({ where: { id }, include: { auditLogs: true } })
        : await prisma.securityIncident.findMany({ include: { auditLogs: true }, orderBy: { createdAt: 'desc' } });
      return NextResponse.json({ success: true, data: incidents });
    }

    if (type === 'healthLogs') {
      const patientId = searchParams.get('patientId');
      const healthLogs = patientId
        ? await prisma.healthLog.findMany({ where: { patientId }, orderBy: { createdAt: 'desc' } })
        : await prisma.healthLog.findMany({ include: { patient: true }, orderBy: { createdAt: 'desc' } });
      return NextResponse.json({ success: true, data: healthLogs });
    }

    if (type === 'bookings') {
      const patientId = searchParams.get('patientId');
      const bookings = patientId
        ? await prisma.booking.findMany({ where: { patientId }, orderBy: { createdAt: 'desc' } })
        : await prisma.booking.findMany({ include: { patient: true }, orderBy: { createdAt: 'desc' } });
      return NextResponse.json({ success: true, data: bookings });
    }

    // Default summary count
    const summary = {
      databaseProvider: 'Supabase PostgreSQL',
      totalPatients: await prisma.patient.count().catch(() => 0),
      totalBookings: await prisma.booking.count().catch(() => 0),
      totalLogs: await prisma.healthLog.count().catch(() => 0),
      totalIncidents: await prisma.securityIncident.count().catch(() => 0),
      totalPayments: await prisma.payment.count().catch(() => 0),
    };

    return NextResponse.json({ success: true, summary });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST /api/db/query - Dynamic mutation for inserting/updating records
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { entity, action, data } = body; 

    if (entity === 'patient') {
      if (action === 'upsert') {
        const patient = await prisma.patient.upsert({
          where: { nik: data.nik },
          update: {
            name: data.name,
            phone: data.phone,
            bpjsNumber: data.bpjsNumber,
            satusehatId: data.satusehatId,
            usNpi: data.usNpi,
          },
          create: {
            name: data.name,
            nik: data.nik,
            phone: data.phone,
            bpjsNumber: data.bpjsNumber,
            satusehatId: data.satusehatId,
            usNpi: data.usNpi,
          },
        });
        return NextResponse.json({ success: true, data: patient });
      }
    }

    if (entity === 'healthLog') {
      if (action === 'create') {
        // Find default or first patient if patientId is not passed
        let targetPatientId = data.patientId;
        if (!targetPatientId) {
          const firstPatient = await prisma.patient.findFirst();
          if (firstPatient) targetPatientId = firstPatient.id;
        }

        if (!targetPatientId) {
          // Create fallback patient if none exists
          const newPatient = await prisma.patient.create({
            data: {
              name: 'Budi Santoso',
              nik: '3171012345670001',
              phone: '081234567890',
            },
          });
          targetPatientId = newPatient.id;
        }

        const healthLog = await prisma.healthLog.create({
          data: {
            patientId: targetPatientId,
            symptoms: data.symptoms,
            temperature: data.temperature ? parseFloat(data.temperature) : null,
            bloodPress: data.bloodPress || null,
            notes: data.notes || null,
          },
        });
        return NextResponse.json({ success: true, data: healthLog });
      }
    }

    if (entity === 'payment') {
      if (action === 'create') {
        const payment = await prisma.payment.create({
          data: {
            bookingId: data.bookingId || 'MOCK-BOOKING-001',
            currency: data.currency || 'IDR',
            subtotal: data.subtotal,
            taxAmount: data.taxAmount,
            total: data.total,
            status: data.status || 'PENDING',
            geoLat: data.geoLat,
            geoLng: data.geoLng,
            validatedBy: data.validatedBy,
          },
        });
        return NextResponse.json({ success: true, data: payment });
      }
    }

    if (entity === 'incident') {
      if (action === 'updateStatus') {
        const incident = await prisma.securityIncident.update({
          where: { id: data.id },
          data: { status: data.status },
        });
        return NextResponse.json({ success: true, data: incident });
      }
    }

    return NextResponse.json({ success: false, error: 'Invalid entity or action' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
