import { MISSION_STATEMENTS, MISSION_STORAGE_KEY } from '../data/missions'

function readStoredIndex(): number | null {
  try {
    const raw =
      window.localStorage.getItem(MISSION_STORAGE_KEY) ??
      window.sessionStorage.getItem(MISSION_STORAGE_KEY)
    if (raw == null) return null
    const parsed = Number.parseInt(raw, 10)
    if (!Number.isInteger(parsed) || parsed < 0 || parsed >= MISSION_STATEMENTS.length) {
      return null
    }
    return parsed
  } catch {
    return null
  }
}

function writeStoredIndex(index: number): void {
  const value = String(index)
  try {
    window.localStorage.setItem(MISSION_STORAGE_KEY, value)
  } catch {
    // Private mode or blocked storage should not stop the banner from rendering.
  }
  try {
    window.sessionStorage.setItem(MISSION_STORAGE_KEY, value)
  } catch {
    // Same fallback: keep going if session storage is unavailable.
  }
}

export function pickMissionIndex(previousIndex: number | null = readStoredIndex()): number {
  const count: number = MISSION_STATEMENTS.length
  if (count === 0) return 0
  if (count === 1) return 0

  const blocked = previousIndex != null && previousIndex >= 0 && previousIndex < count ? previousIndex : -1
  const choices = Array.from({ length: count }, (_, index) => index).filter(
    (index) => index !== blocked,
  )
  const next = choices[Math.floor(Math.random() * choices.length)] ?? 0
  writeStoredIndex(next)
  return next
}

let loadMission: { index: number; statement: string } | null = null

export function getMissionForThisLoad(): { index: number; statement: string } {
  if (loadMission) return loadMission
  const index = pickMissionIndex()
  loadMission = { index, statement: MISSION_STATEMENTS[index] }
  return loadMission
}
