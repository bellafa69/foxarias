// Dispatch design study: one week of the equipment schedule, shown in two
// states. Edit names, jobs and times here; the component reads only this file.
//
// Status: a retrospective design study built around the FCC dispatch problem,
// not the shipped client interface. Keep the caption in CAPTION accurate.

export const CAPTION = {
  label: 'Design study',
  title: 'Fleet Cost & Care · Weekly dispatch',
  text: 'A dispatch design study exploring how to flag a double-booked crane and resolve the conflict within the weekly schedule.',
}

export const WEEK_LABEL = 'Mon 9 – Sun 15 Nov'

export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'

export const DAYS: { key: DayKey; name: string; date: number }[] = [
  { key: 'mon', name: 'Mon', date: 9 },
  { key: 'tue', name: 'Tue', date: 10 },
  { key: 'wed', name: 'Wed', date: 11 },
  { key: 'thu', name: 'Thu', date: 12 },
  { key: 'fri', name: 'Fri', date: 13 },
  { key: 'sat', name: 'Sat', date: 14 },
  { key: 'sun', name: 'Sun', date: 15 },
]

// The expanded day, drawn on an hour scale.
export const FOCUS_DAY: DayKey = 'wed'
export const DAY_START = 7
export const DAY_END = 18
// Hour labels and gridlines on the expanded day.
export const TICKS = [8, 10, 12, 14, 16]

export interface Unit {
  id: string
  name: string
  spec: string
  // The phone crop shows cranes only.
  crane: boolean
}

export const UNITS: Unit[] = [
  { id: 'c03', name: 'Crane 03', spec: '60 t mobile · North Yard', crane: true },
  { id: 'c07', name: 'Crane 07', spec: '40 t mobile · North Yard', crane: true },
  { id: 'c14', name: 'Crane 14', spec: '60 t mobile · South Yard', crane: true },
  { id: 'th02', name: 'Telehandler 02', spec: '4 t · North Yard', crane: false },
  { id: 'll05', name: 'Low-loader 05', spec: 'Transport · East Yard', crane: false },
]

export type Kind = 'job' | 'service' | 'transport'

export interface Booking {
  id: string
  unit: string
  day: DayKey
  start: number // decimal hours, 7.5 = 07:30
  end: number
  job?: string
  title: string
  kind: Kind
  lane?: 0 | 1
}

// Bookings that don't change between states.
export const BOOKINGS: Booking[] = [
  { id: 'b1', unit: 'c03', day: 'mon', start: 7, end: 15, job: 'JOB-284', title: 'Riverbend lift', kind: 'job' },
  { id: 'b2', unit: 'c03', day: 'wed', start: 8, end: 14, job: 'JOB-291', title: 'Civic clinic HVAC', kind: 'job', lane: 0 },
  { id: 'b3', unit: 'c03', day: 'fri', start: 7, end: 12, job: 'JOB-301', title: 'Harbor pump house', kind: 'job' },
  { id: 'b4', unit: 'c07', day: 'tue', start: 6.5, end: 16, job: 'JOB-288', title: 'Arena roof truss', kind: 'job' },
  { id: 'b5', unit: 'c07', day: 'wed', start: 7, end: 16, job: 'JOB-293', title: 'Dockside rail', kind: 'job' },
  { id: 'b6', unit: 'c07', day: 'thu', start: 7, end: 15, job: 'JOB-288', title: 'Arena roof truss', kind: 'job' },
  { id: 'b7', unit: 'c14', day: 'mon', start: 8, end: 12, title: 'Service', kind: 'service' },
  { id: 'b8', unit: 'c14', day: 'thu', start: 9, end: 17, job: 'JOB-299', title: 'Lakeview bridge', kind: 'job' },
  { id: 'b9', unit: 'th02', day: 'tue', start: 8, end: 16, job: 'JOB-299', title: 'Lakeview bridge', kind: 'job' },
  { id: 'b10', unit: 'th02', day: 'wed', start: 7, end: 12, job: 'JOB-302', title: 'Fairview solar', kind: 'job' },
  { id: 'b11', unit: 'th02', day: 'fri', start: 7, end: 16, job: 'JOB-302', title: 'Fairview solar', kind: 'job' },
  { id: 'b12', unit: 'll05', day: 'mon', start: 5.5, end: 8, title: 'Move Crane 07', kind: 'transport' },
  { id: 'b13', unit: 'll05', day: 'wed', start: 14, end: 17.5, title: 'Return Crane 07', kind: 'transport' },
]

// The booking that moves.
export const MOVING: Booking = {
  id: 'move', unit: 'c03', day: 'wed', start: 11, end: 17, job: 'JOB-295', title: 'Westline steel set', kind: 'job', lane: 1,
}
export const FROM_UNIT = 'c03'
export const TO_UNIT = 'c14'

export const OVERLAP = { start: 11, end: 14 }

export const STATES = [
  { key: 'conflict', step: '1', label: 'Conflict identified' },
  { key: 'resolved', step: '2', label: 'Conflict resolved' },
] as const

export const fmt = (h: number) => {
  const hh = Math.floor(h)
  const mm = Math.round((h - hh) * 60)
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`
}
