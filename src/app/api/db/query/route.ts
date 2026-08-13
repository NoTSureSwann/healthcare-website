import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET /api/db/query?type=users|admins|doctors|patients|payments|summary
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

    // Default summary count
    const summary = {
      databaseProvider: 'Supabase PostgreSQL',
      usersCount: await prisma.user.count().catch(() => 0),
      adminsCount: await prisma.admin.count().catch(() => 0),
      doctorsCount: await prisma.doctor.count().catch(() => 0),
      patientsCount: await prisma.patient.count().catch(() => 0),
      paymentsCount: await prisma.payment.count().catch(() => 0),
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
    const { entity, action, data } = body; // entity: 'patient' | 'doctor' | 'admin' | 'payment'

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

    if (entity === 'payment') {
      if (action === 'create') {
        const payment = await prisma.payment.create({
          data: {
            bookingId: data.bookingId,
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

    return NextResponse.json({ success: false, error: 'Invalid entity or action' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
