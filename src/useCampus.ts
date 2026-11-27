import { useContext } from 'react'
import { CampusContext } from './campus-context'

export function useCampus() {
  const context = useContext(CampusContext)
  if (!context) throw new Error('useCampus must be used within CampusProvider')
  return context
}