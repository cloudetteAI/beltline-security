export function saveSubmission<T>(key: string, payload: T): void {
  const existing = readSubmissions<T>(key)
  existing.push({ savedAt: new Date().toISOString(), payload })
  localStorage.setItem(key, JSON.stringify(existing))
}

export function readSubmissions<T>(
  key: string,
): Array<{ savedAt: string; payload: T }> {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed as Array<{ savedAt: string; payload: T }>
  } catch {
    return []
  }
}

export const STORAGE_KEYS = {
  smb: 'beltline.smb.intake',
  staffBrief: 'beltline.smb.staff-brief',
  booking: 'beltline.booking.requests',
  network: 'beltline.network.joins',
  workshop: 'beltline.workshop.requests',
  specialist: 'beltline.specialist.waitlist',
} as const
