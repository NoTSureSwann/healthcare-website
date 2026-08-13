/**
 * Utility to convert and format timestamps based on user geolocation / detected timezone.
 * Default is UTC+7 (Asia/Jakarta) if no specific timezone can be resolved.
 */
export function getFormattedDateTime(dateInput?: Date | string | number | null, customTz?: string): string {
  if (!dateInput) return '-';
  const date = new Date(dateInput);

  let timeZone = customTz || 'Asia/Jakarta'; // Default to UTC+7

  if (!customTz) {
    try {
      const resolvedZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (resolvedZone) {
        timeZone = resolvedZone;
      }
    } catch (e) {
      // Fallback to default
    }
  }

  return date.toLocaleString('id-ID', {
    timeZone,
    dateStyle: 'medium',
    timeStyle: 'medium'
  });
}

/**
 * Returns the offset string (e.g. UTC+07:00 or GMT+7) for the detected timezone.
 */
export function getTimezoneOffset(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Jakarta';
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      timeZoneName: 'longOffset'
    });
    const parts = formatter.formatToParts(new Date());
    const offsetPart = parts.find(p => p.type === 'timeZoneName');
    return offsetPart ? offsetPart.value : 'GMT+7';
  } catch (e) {
    return 'GMT+7';
  }
}
