import { parse, differenceInMinutes, addDays } from 'date-fns'
import trains from '../data/trains.json'

export type Station = {
  name: string
  arrivalTime: string
  departureTime: string
}

export type Train = {
  id: string
  name: string
  type: string
  runningDays: { mon: boolean, tue: boolean, wed: boolean, thu: boolean, fri: boolean, sat: boolean, sun: boolean }
  stations: Station[]
}

/**
 * isTrainRunningOnDate
 * Checks train.runningDays against a JS Date
 * Note: date-fns getDay returns 0 for Sunday -> map accordingly
 */
export function isTrainRunningOnDate(train: Train, date: Date): boolean {
  const day = date.getDay() // 0 = Sun ... 6 = Sat
  const map = ['sun','mon','tue','wed','thu','fri','sat'] as const
  const key = map[day]
  return Boolean((train as any).runningDays?.[key])
}

/**
 * getStationsBetween
 * Returns stations between start and end (inclusive), preserving order.
 * If start comes after end in the route, returns [].
 */
export function getStationsBetween(train: Train, start: string, end: string) {
  const names = train.stations.map(s => s.name.toLowerCase())
  const si = names.indexOf(start.toLowerCase())
  const ei = names.indexOf(end.toLowerCase())
  if (si === -1 || ei === -1 || si >= ei) return []
  return train.stations.slice(si, ei + 1)
}

/**
 * calculateJourneyTime
 * startTime and endTime are "HH:mm"
 * Handles overnight journeys by adding a day when end <= start.
 */
export function calculateJourneyTime(startTime: string, endTime: string) {
  const fmt = 'HH:mm'
  const today = new Date()
  let s = parse(startTime, fmt, today)
  let e = parse(endTime, fmt, today)
  if (e.getTime() <= s.getTime()) {
    e = addDays(e, 1)
  }
  const minutes = differenceInMinutes(e, s)
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return { hours, minutes: mins, asString: `${hours}h ${mins}m` }
}

/**
 * getAvailableTrains
 * Filters trains that pass through start -> end in that order and run on date
 */
export function getAvailableTrains(start: string, end: string, date: Date) {
  const allTrains = trains as Train[]
  return allTrains.filter(t => {
    const between = getStationsBetween(t, start, end)
    if (between.length === 0) return false
    if (!isTrainRunningOnDate(t, date)) return false
    return true
  })
}

/**
 * getAllStations
 * Returns a deduped list of stations from all trains, in the order encountered.
 */
export function getAllStations() {
  const seen = new Set<string>()
  const order: string[] = []
  ;(trains as Train[]).forEach(t => {
    t.stations.forEach(s => {
      const key = s.name
      if (!seen.has(key)) {
        seen.add(key)
        order.push(key)
      }
    })
  })
  return order
}
