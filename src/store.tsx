import { useState, type ReactNode } from 'react'
import { getComfortScore, initialReports, locations, type CrowdLevel, type Location as CampusLocation, type NoiseLevel, type Report as CampusReport, type SeatingLevel, type WifiLevel } from './domain'
import { CampusContext, type NewReport } from './campus-context'

const LOCATION_KEY = 'campuspulse.locations.v1'
const REPORT_KEY = 'campuspulse.reports.v1'

function readStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key)
    if (!stored) return fallback
    const parsed: unknown = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed as T : fallback
  } catch {
    return fallback
  }
}

function validValue<T extends string>(value: unknown, options: readonly T[], fallback: T): T {
  return typeof value === 'string' && options.includes(value as T) ? value as T : fallback
}

function readCampusLocations() {
  const saved = readStorage<CampusLocation[]>(LOCATION_KEY, locations)
  return locations.map((location) => {
    const previous = saved.find((item) => item?.id === location.id)
    if (!previous) return location
    return {
      ...location,
      crowd: validValue<CrowdLevel>(previous.crowd, ['Low', 'Medium', 'High'], location.crowd),
      noise: validValue<NoiseLevel>(previous.noise, ['Quiet', 'Moderate', 'Noisy'], location.noise),
      seating: validValue<SeatingLevel>(previous.seating, ['Available', 'Limited', 'Unavailable'], location.seating),
      wifi: validValue<WifiLevel>(previous.wifi, ['Excellent', 'Good', 'Fair', 'Poor'], location.wifi),
      updatedAt: previous.updatedAt === 'Just now' ? 'Local report saved' : location.updatedAt,
    }
  })
}

function readCampusReports() {
  const saved = readStorage<CampusReport[]>(REPORT_KEY, initialReports)
  return saved.filter((report) => report && typeof report.id === 'string').map((report) => ({
    ...report,
    locationName: locations.find((location) => location.id === report.locationId)?.name ?? report.locationName,
    author: report.id.startsWith('demo-') ? 'Demo' : report.author,
    comment: report.id.startsWith('demo-') ? `Sample report: ${report.crowd.toLowerCase()} crowd, ${report.noise.toLowerCase()} noise.` : report.comment,
    score: getComfortScore({
      crowd: validValue<CrowdLevel>(report.crowd, ['Low', 'Medium', 'High'], 'Medium'),
      noise: validValue<NoiseLevel>(report.noise, ['Quiet', 'Moderate', 'Noisy'], 'Moderate'),
      seating: validValue<SeatingLevel>(report.seating, ['Available', 'Limited', 'Unavailable'], 'Limited'),
      wifi: validValue<WifiLevel>(report.wifi, ['Excellent', 'Good', 'Fair', 'Poor'], 'Fair'),
    }),
  }))
}

export function CampusProvider({ children }: { children: ReactNode }) {
  const [campusLocations, setCampusLocations] = useState<CampusLocation[]>(readCampusLocations)
  const [reports, setReports] = useState<CampusReport[]>(readCampusReports)
  const [persistenceIssue, setPersistenceIssue] = useState(false)

  function addReport(input: NewReport) {
    const location = campusLocations.find((item) => item.id === input.locationId)
    if (!location) return null
    const report: CampusReport = {
      ...input,
      id: typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      locationName: location.name,
      score: getComfortScore(input),
      author: 'Student',
      submittedAt: new Date().toISOString(),
    }
    const updatedLocations = campusLocations.map((item) => item.id === input.locationId ? { ...item, ...input, updatedAt: 'Just now' } : item)
    const updatedReports = [report, ...reports].slice(0, 40)
    setCampusLocations(updatedLocations)
    setReports(updatedReports)
    try {
      localStorage.setItem(LOCATION_KEY, JSON.stringify(updatedLocations))
      localStorage.setItem(REPORT_KEY, JSON.stringify(updatedReports))
      setPersistenceIssue(false)
    } catch {
      setPersistenceIssue(true)
    }
    return report
  }

  return <CampusContext.Provider value={{ campusLocations, reports, persistenceIssue, addReport }}>{children}</CampusContext.Provider>
}