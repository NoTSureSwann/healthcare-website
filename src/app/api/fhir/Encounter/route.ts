import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// FHIR Level 4: Workflow - Encounter Resource (Maps to Booking/Queue)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const patientRef = searchParams.get('patient');
    const practitionerRef = searchParams.get('practitioner');
    const status = searchParams.get('status');

    const whereClause: any = {};
    if (patientRef) whereClause.patientId = patientRef;
    if (practitionerRef) whereClause.doctorId = practitionerRef;
    if (status) whereClause.status = status.toUpperCase();

    const bookings = await prisma.booking.findMany({
      where: whereClause,
      include: {
        patient: true,
      },
      orderBy: { dateTime: 'asc' }
    });

    const fhirEncounters = bookings.map((b: any) => ({
      resourceType: "Encounter",
      id: b.id,
      status: b.status.toLowerCase(), // e.g. "planned", "arrived", "finished"
      class: {
        system: "http://terminology.hl7.org/CodeSystem/v3-ActCode",
        code: "AMB", // Ambulatory
        display: "ambulatory"
      },
      subject: {
        reference: `Patient/${b.patientId}`,
        display: b.patient.name
      },
      participant: [{
        individual: {
          display: b.doctor
        }
      }],
      period: {
        start: b.dateTime
      }
    }));

    return NextResponse.json({
      resourceType: "Bundle",
      type: "searchset",
      total: fhirEncounters.length,
      entry: fhirEncounters.map((resource: any) => ({ resource }))
    }, { status: 200 });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
