import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// FHIR Level 3: Administration - Patient Resource
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const identifier = searchParams.get('identifier');
    const name = searchParams.get('name');

    // Build Prisma query
    const whereClause: any = {};
    if (identifier) whereClause.id = identifier;
    if (name) whereClause.name = { contains: name };

    const patients = await prisma.patient.findMany({
      where: whereClause,
      include: {
        bookings: true,
        healthLogs: true,
      },
    });

    // Map to FHIR-like Patient Resource payload
    const fhirPatients = patients.map((p: any) => ({
      resourceType: "Patient",
      id: p.id,
      identifier: [{
        use: "usual",
        value: p.id
      }],
      name: [{
        use: "official",
        text: p.name
      }],
      telecom: [{
        system: "email",
        value: p.email
      }],
      // Embedding related resources as contained or references for demo
      _references: {
        encounters: p.bookings.length,
        observations: p.healthLogs.length
      }
    }));

    return NextResponse.json({
      resourceType: "Bundle",
      type: "searchset",
      total: fhirPatients.length,
      entry: fhirPatients.map((resource: any) => ({ resource }))
    }, { status: 200 });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // In a strict FHIR server, this would parse a Patient resource. 
    // We map a simple payload to our User table.
    const newPatient = await prisma.patient.create({
      data: {
        name: body.name?.[0]?.text || 'Unknown Patient',
        nik: `NIK-${Date.now()}`,
        phone: body.telecom?.find((t: any) => t.system === 'phone')?.value || null,
      }
    });

    return NextResponse.json({
      resourceType: "Patient",
      id: newPatient.id,
      name: [{ text: newPatient.name }],
      telecom: [{ system: "phone", value: newPatient.phone }]
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
