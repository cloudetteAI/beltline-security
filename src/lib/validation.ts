const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const ZIP_RE = /^\d{5}$/

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, '')
}

export function isEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim())
}

export function isPhone(value: string): boolean {
  const digits = digitsOnly(value)
  if (digits.length === 10) return true
  return digits.length === 11 && digits.startsWith('1')
}

export function isZip(value: string): boolean {
  return ZIP_RE.test(value.trim())
}

export function requiredText(value: string, min = 2): boolean {
  return value.trim().length >= min
}

export function isPositiveInt(value: string): boolean {
  if (!/^\d+$/.test(value.trim())) return false
  const n = Number(value)
  return Number.isInteger(n) && n >= 1 && n <= 5000
}

export function formatPhone(value: string): string {
  const digits = digitsOnly(value).replace(/^1/, '').slice(0, 10)
  if (digits.length < 4) return digits
  if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
}
