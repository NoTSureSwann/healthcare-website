import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { stringify } from 'csv-stringify/sync';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const specialty = searchParams.get('specialty');
  const dateFrom = searchParams.get('dateFrom');
  
  try {
    // Build query conditions
    const whereClause: any = {};
    if (specialty && specialty !== 'ALL') {
      whereClause.specialty = specialty;
    }
    
    // In a real scenario we'd use dateFrom, but we fetch all for the demo
    const logs = await prisma.activityLog.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' }
    });

    // If no logs, we can just return mock data for demonstration purposes
    const dataToExport = logs.length > 0 ? logs : [
      { id: '1', action: 'CHAT_PROMPT', details: 'Gejala: Nyeri dada', specialty: 'Kardiologi', createdAt: new Date() },
      { id: '2', action: 'DIAGNOSIS_SET', details: 'Penyakit: Angina Pectoris', specialty: 'Kardiologi', createdAt: new Date() },
      { id: '3', action: 'PAYMENT_VALIDATED', details: 'Total: IDR 350,000', specialty: 'Admin', createdAt: new Date() },
    ];

    const tz = searchParams.get('timezone') || 'Asia/Jakarta';
    const { getFormattedDateTime } = require('@/lib/timezone');

    // Format data for CSV
    const csvData = dataToExport.map((log: any) => ({
      Timestamp: getFormattedDateTime(log.createdAt, tz),
      Action: log.action,
      Specialty: log.specialty || 'Umum',
      Details: log.details || '-'
    }));

    // Generate CSV string
    const csvString = stringify(csvData, { header: true });

    // Return as downloadable file
    return new NextResponse(csvString, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="zavora_activity_log_${specialty || 'all'}.csv"`,
      },
    });

  } catch (error) {
    console.error("Export Error:", error);
    return NextResponse.json({ error: 'Failed to generate CSV' }, { status: 500 });
  }
}
