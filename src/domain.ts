export type CrowdLevel = 'Low' | 'Medium' | 'High'
export type NoiseLevel = 'Quiet' | 'Moderate' | 'Noisy'
export type SeatingLevel = 'Available' | 'Limited' | 'Unavailable'
export type WifiLevel = 'Excellent' | 'Good' | 'Fair' | 'Poor'

export type Location = {
  id: string
  name: string
  shortLabel: string
  description: string
  crowd: CrowdLevel
  noise: NoiseLevel
  seating: SeatingLevel
  wifi: WifiLevel
  activity: string
  updatedAt: string
  mapX: number
  mapY: number
  accent: string
}

export type Report = {
  id: string
  locationId: string
  locationName: string
  crowd: CrowdLevel
  noise: NoiseLevel
  seating: SeatingLevel
  wifi: WifiLevel
  comment: string
  score: number
  author: string
  submittedAt: string
}

export const crowdValues: Record<CrowdLevel, number> = { Low: 100, Medium: 65, High: 25 }
export const noiseValues: Record<NoiseLevel, number> = { Quiet: 100, Moderate: 65, Noisy: 25 }
export const seatingValues: Record<SeatingLevel, number> = { Available: 100, Limited: 50, Unavailable: 0 }
export const wifiValues: Record<WifiLevel, number> = { Excellent: 100, Good: 75, Fair: 50, Poor: 25 }

export const locations: Location[] = [
  { id: 'central-library', name: 'SRMU Central Library', shortLabel: 'Central Library', description: 'Sample conditions for the university library, suited to focused reading and individual study.', crowd: 'Medium', noise: 'Quiet', seating: 'Available', wifi: 'Excellent', activity: 'Deep focus & solo study', updatedAt: 'Sample update', mapX: 24, mapY: 28, accent: 'forest' },
  { id: 'student-cafeteria', name: 'Campus Cafeteria', shortLabel: 'Cafeteria', description: 'Sample conditions for a campus dining area and nearby informal seating.', crowd: 'High', noise: 'Noisy', seating: 'Limited', wifi: 'Good', activity: 'Quick break & casual meetups', updatedAt: 'Sample update', mapX: 65, mapY: 37, accent: 'amber' },
  { id: 'block-a-lounge', name: 'Academic Block A Common Area', shortLabel: 'Academic Block A', description: 'Illustrative conditions for a shared common area near academic classrooms.', crowd: 'Medium', noise: 'Moderate', seating: 'Available', wifi: 'Good', activity: 'Between-class reset', updatedAt: 'Sample update', mapX: 43, mapY: 54, accent: 'blue' },
  { id: 'block-b-study', name: 'Academic Block B Study Area', shortLabel: 'Academic Block B', description: 'Illustrative conditions for a quieter shared study area with desk and lounge seating.', crowd: 'Low', noise: 'Quiet', seating: 'Available', wifi: 'Good', activity: 'Solo study & revision', updatedAt: 'Sample update', mapX: 72, mapY: 67, accent: 'mint' },
  { id: 'computer-lab-waiting', name: 'Computer Science Lab Commons', shortLabel: 'CSE Lab Commons', description: 'Sample conditions for a common area serving computer science and AI/ML lab users.', crowd: 'High', noise: 'Moderate', seating: 'Limited', wifi: 'Excellent', activity: 'Short wait & laptop work', updatedAt: 'Sample update', mapX: 34, mapY: 75, accent: 'violet' },
  { id: 'innovation-hub', name: 'Student Activity Centre', shortLabel: 'Activity Centre', description: 'Illustrative conditions for student clubs, project collaboration, and campus activities.', crowd: 'Medium', noise: 'Moderate', seating: 'Available', wifi: 'Excellent', activity: 'Group work & student activities', updatedAt: 'Sample update', mapX: 82, mapY: 26, accent: 'teal' },
  { id: 'outdoor-garden', name: 'Central Courtyard Common Area', shortLabel: 'Central Courtyard', description: 'Illustrative conditions for an outdoor campus common area with shaded seating.', crowd: 'Low', noise: 'Quiet', seating: 'Limited', wifi: 'Fair', activity: 'Fresh air & a quiet break', updatedAt: 'Sample update', mapX: 55, mapY: 83, accent: 'lime' },
]

export function getComfortScore(location: Pick<Location, 'seating' | 'noise' | 'crowd' | 'wifi'>): number {
  return Math.round(
    seatingValues[location.seating] * 0.35 +
    noiseValues[location.noise] * 0.3 +
    crowdValues[location.crowd] * 0.2 +
    wifiValues[location.wifi] * 0.15,
  )
}

export function getScoreLabel(score: number) {
  if (score >= 80) return 'Excellent'
  if (score >= 60) return 'Comfortable'
  if (score >= 40) return 'Moderate'
  return 'Uncomfortable'
}

export const initialReports: Report[] = [
  { id: 'demo-1', locationId: 'central-library', locationName: 'SRMU Central Library', crowd: 'Medium', noise: 'Quiet', seating: 'Available', wifi: 'Excellent', comment: 'Sample report: quiet reading area conditions.', score: getComfortScore({ crowd: 'Medium', noise: 'Quiet', seating: 'Available', wifi: 'Excellent' }), author: 'Demo', submittedAt: new Date(Date.now() - 7 * 60000).toISOString() },
  { id: 'demo-2', locationId: 'student-cafeteria', locationName: 'Campus Cafeteria', crowd: 'High', noise: 'Noisy', seating: 'Limited', wifi: 'Good', comment: 'Sample report: busy cafeteria conditions.', score: getComfortScore({ crowd: 'High', noise: 'Noisy', seating: 'Limited', wifi: 'Good' }), author: 'Demo', submittedAt: new Date(Date.now() - 22 * 60000).toISOString() },
  { id: 'demo-3', locationId: 'block-b-study', locationName: 'Academic Block B Study Area', crowd: 'Low', noise: 'Quiet', seating: 'Available', wifi: 'Good', comment: 'Sample report: quiet study area conditions.', score: getComfortScore({ crowd: 'Low', noise: 'Quiet', seating: 'Available', wifi: 'Good' }), author: 'Demo', submittedAt: new Date(Date.now() - 54 * 60000).toISOString() },
  { id: 'demo-4', locationId: 'innovation-hub', locationName: 'Student Activity Centre', crowd: 'Medium', noise: 'Moderate', seating: 'Available', wifi: 'Excellent', comment: 'Sample report: collaborative area conditions.', score: getComfortScore({ crowd: 'Medium', noise: 'Moderate', seating: 'Available', wifi: 'Excellent' }), author: 'Demo', submittedAt: new Date(Date.now() - 96 * 60000).toISOString() },
  { id: 'demo-5', locationId: 'computer-lab-waiting', locationName: 'Computer Science Lab Commons', crowd: 'High', noise: 'Moderate', seating: 'Limited', wifi: 'Excellent', comment: 'Sample report: lab common area conditions.', score: getComfortScore({ crowd: 'High', noise: 'Moderate', seating: 'Limited', wifi: 'Excellent' }), author: 'Demo', submittedAt: new Date(Date.now() - 170 * 60000).toISOString() },
]