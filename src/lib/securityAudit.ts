import prisma from './prisma';

export async function logSecurityEvent(
  action: string, 
  details: any, 
  ipAddress?: string, 
  userAgent?: string, 
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' = 'LOW'
) {
  try {
    const payloadStr = JSON.stringify(details);
    
    // If severity is HIGH or CRITICAL, we create an open Incident for SOC L3
    let incidentId = null;
    if (severity === 'HIGH' || severity === 'CRITICAL') {
      const incident = await prisma.securityIncident.create({
        data: {
          title: `[${severity}] Anomaly Detected: ${action}`,
          severity,
          status: 'OPEN'
        }
      });
      incidentId = incident.id;
    }

    await prisma.auditLog.create({
      data: {
        action,
        payload: payloadStr,
        ipAddress: ipAddress || 'Unknown',
        userAgent: userAgent || 'Unknown',
        incidentId
      }
    });

  } catch (error) {
    console.error("Failed to log security event:", error);
  }
}
