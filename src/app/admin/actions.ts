"use server";

import prisma from '@/lib/prisma';

export async function getOptimizedPatientData() {
  // Demonstration of resolving N+1 Queries
  // BAD N+1 APPROACH (DO NOT USE):
  // const patients = await prisma.patient.findMany();
  // const results = [];
  // for (const p of patients) {
  //   const bookings = await prisma.booking.findMany({ where: { patientId: p.id }}); // Query hit for EVERY patient!
  //   results.push({ ...p, bookings });
  // }

  // GOOD APPROACH (N+1 Resolved via Prisma 'include'):
  // This performs ONE query with JOINs under the hood. Time complexity for DB is much lower.
  const patientsWithRelations = await prisma.patient.findMany({
    include: {
      bookings: true,
      healthLogs: true
    }
  });

  // Demonstration of Big O Optimization in Memory:
  // Let's say we need to group Bookings by Doctor, but we want to map them quickly.
  
  // BAD APPROACH: O(N * M) - Nested looping
  // patientsWithRelations.forEach(p => p.bookings.forEach(b => { 
  //   const doctorIdx = doctorsList.findIndex(d => d.name === b.doctor); 
  // }));
  
  // GOOD APPROACH: O(N) using Hash Map (Dictionary)
  // We use a Map to group bookings by doctor with O(1) insertion and lookup.
  const bookingByDoctorMap = new Map<string, number>();

  patientsWithRelations.forEach((patient: any) => {
    patient.bookings.forEach((booking: any) => {
      const currentCount = bookingByDoctorMap.get(booking.doctor) || 0;
      bookingByDoctorMap.set(booking.doctor, currentCount + 1); // O(1) operation
    });
  });

  // Convert the map to an array for the frontend chart if needed
  const doctorWorkload = Array.from(bookingByDoctorMap.entries()).map(([doctor, count]) => ({
    doctor,
    count
  }));

  // We can also return basic stats for the dashboard cards
  return {
    totalPatients: patientsWithRelations.length,
    totalBookings: patientsWithRelations.reduce((acc: number, p: any) => acc + p.bookings.length, 0),
    totalLogs: patientsWithRelations.reduce((acc: number, p: any) => acc + p.healthLogs.length, 0),
    doctorWorkload, // Data derived via O(N) optimized algorithm
  };
}
