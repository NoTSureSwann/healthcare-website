import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// FHIR Level 3: Administration - Practitioner Resource
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const identifier = searchParams.get('identifier');
    const specialty = searchParams.get('specialty');

    // Because the current Prisma schema does not have a Practitioner/Doctor table, 
    // we return a mock list of doctors for the FHIR demo.
    const doctors = [
      { id: "doc-1", name: "Dr. Budi Santoso", email: "budi@zavora.local" },
      { id: "doc-2", name: "Dr. Siti Aminah", email: "siti@zavora.local" },
      { id: "doc-3", name: "Dr. Andi Wijaya", email: "andi@zavora.local" }
    ];

    const fhirPractitioners = doctors.map((d: any) => ({
      resourceType: "Practitioner",
      id: d.id,
      identifier: [{
        use: "official",
        value: d.id
      }],
      name: [{
        use: "official",
        text: d.name
      }],
      telecom: [{
        system: "email",
        value: d.email
      }],
      qualification: [{
        code: {
          text: "Medical Doctor"
        }
      }]
    }));

    return NextResponse.json({
      resourceType: "Bundle",
      type: "searchset",
      total: fhirPractitioners.length,
      entry: fhirPractitioners.map((resource: any) => ({ resource }))
    }, { status: 200 });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
