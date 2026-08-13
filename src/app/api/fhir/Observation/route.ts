import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// FHIR Level 4: Clinical - Observation Resource (Maps to HealthLog)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const patientRef = searchParams.get('patient');
    
    const whereClause: any = {};
    if (patientRef) whereClause.patientId = patientRef;

    const logs = await prisma.healthLog.findMany({
      where: whereClause,
      include: {
        patient: true
      },
      orderBy: { createdAt: 'desc' }
    });

    const fhirObservations = logs.map((l: any) => ({
      resourceType: "Observation",
      id: l.id,
      status: "final",
      category: [{
        coding: [{
          system: "http://terminology.hl7.org/CodeSystem/observation-category",
          code: "survey",
          display: "Survey"
        }]
      }],
      code: {
        text: "Patient-reported symptoms or health log"
      },
      subject: {
        reference: `Patient/${l.patientId}`,
        display: l.patient.name
      },
      effectiveDateTime: l.createdAt,
      valueString: l.symptoms // In a strict FHIR setup, we'd map vitals to valueQuantity
    }));

    return NextResponse.json({
      resourceType: "Bundle",
      type: "searchset",
      total: fhirObservations.length,
      entry: fhirObservations.map((resource: any) => ({ resource }))
    }, { status: 200 });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // We expect a FHIR-like Observation JSON payload
    const patientId = body.subject?.reference?.replace('Patient/', '');
    if (!patientId) {
      return NextResponse.json({ error: "Missing subject reference" }, { status: 400 });
    }

    const newLog = await prisma.healthLog.create({
      data: {
        patientId,
        symptoms: body.valueString || body.code?.text || "Unknown Observation",
      }
    });

    return NextResponse.json({
      resourceType: "Observation",
      id: newLog.id,
      status: "final",
      subject: { reference: `Patient/${patientId}` },
      valueString: newLog.symptoms,
      effectiveDateTime: newLog.createdAt
    }, { status: 201 });
    
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
