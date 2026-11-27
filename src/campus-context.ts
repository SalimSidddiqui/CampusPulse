import { createContext } from 'react'
import type { CrowdLevel, Location, NoiseLevel, Report, SeatingLevel, WifiLevel } from './domain'

export type NewReport = {
  locationId: string
  crowd: CrowdLevel
  noise: NoiseLevel
  seating: SeatingLevel
  wifi: WifiLevel
  comment: string
}

export type CampusStore = {
  campusLocations: Location[]
  reports: Report[]
  persistenceIssue: boolean
  addReport: (input: NewReport) => Report | null
}

export const CampusContext = createContext<CampusStore | null>(null)