export type ThemeColor = 'purple' | 'charcoal' | 'orange' | 'red'
export type ThemeFont = 'Geist' | 'Figtree' | 'DM Sans' | 'Urbanist'

export interface CreatorProfile {
  firstName: string
  lastName: string
  username: string
  email: string
  phone?: string
  avatarUrl: string
  themeColor: ThemeColor
  themeFont: ThemeFont
}

export type CallType = 'Video' | 'Voice'

export interface BookingRequest {
  id: string
  name: string
  handle: string
  initials: string
  callType: CallType
  durationMin: number
  priceInr: number
  respondIn: string
  dateLabel: string
  timeLabel: string
  fanSince: string
  historyNote: string
  conflictNote?: string
  message: string
  source: 'fan' | 'brand'
}

export interface UpcomingCall {
  id: string
  name: string
  initials: string
  dayTag: string
  dayNum: string
  isToday?: boolean
  dateShort: string
  timeRange: string
  startTime: string
  callType: CallType
  durationMin: number
  priceInr: number
  startsInLabel: string
}

export type DayKey =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday'

export interface TimeSlot {
  id: string
  start: string
  end: string
}

export type WeeklySchedule = Record<
  DayKey,
  {
    enabled: boolean
    slots: TimeSlot[]
  }
>

export interface UnavailableRange {
  id: string
  monthLabel: string
  dayRange: string
  note: string
  dates: number[]
}

export interface BookingRules {
  breakMin: string
  noticeHours: string
  bookAheadDays: string
}

export interface CallPricing {
  video15: number
  video30: number
  voice15: number
  voice30: number
}
