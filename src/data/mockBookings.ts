import type {
  BookingRequest,
  BookingRules,
  CallPricing,
  DayKey,
  UnavailableRange,
  UpcomingCall,
  WeeklySchedule,
} from '../types'

export const DAYS_ORDER: DayKey[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]

export const TIME_OPTIONS = [
  '9:00 AM',
  '9:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '3:30 PM',
  '4:00 PM',
  '4:30 PM',
  '5:00 PM',
  '5:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
]

export const INITIAL_REQUESTS: BookingRequest[] = [
  {
    id: 'req-priya',
    name: 'Priya Sharma',
    handle: '@priya.wellness',
    initials: 'P',
    callType: 'Video',
    durationMin: 30,
    priceInr: 1500,
    respondIn: 'Respond in 22h',
    dateLabel: 'Thu, Oct 8',
    timeLabel: '4:00 – 4:30 PM',
    fanSince: 'Fan since Aug 2025',
    historyNote: 'First-time booking',
    conflictNote: '1 other request for this time — the first one you accept gets the slot',
    message:
      "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit.",
    source: 'fan',
  },
  {
    id: 'req-rohan',
    name: 'Rohan Mehta',
    handle: '@rohan.lifts',
    initials: 'R',
    callType: 'Voice',
    durationMin: 15,
    priceInr: 800,
    respondIn: 'Respond in 40h',
    dateLabel: 'Fri, Oct 9',
    timeLabel: '11:00 – 11:15 AM',
    fanSince: 'Fan since Mar 2025',
    historyNote: 'Booked 2 calls before',
    message: 'Quick fitness Q&A, following up on your last reel.',
    source: 'fan',
  },
]

export const INITIAL_UPCOMING: UpcomingCall[] = [
  {
    id: 'call-kabir',
    name: 'Kabir Singh',
    initials: 'K',
    dayTag: 'TODAY',
    dayNum: '5',
    isToday: true,
    dateShort: 'Today',
    timeRange: '4:00 – 4:30 PM',
    startTime: '4:00 PM',
    callType: 'Video',
    durationMin: 30,
    priceInr: 1500,
    startsInLabel: 'Starts in 2h 15m',
  },
  {
    id: 'call-ananya',
    name: 'Ananya Rao',
    initials: 'A',
    dayTag: 'WED',
    dayNum: '7',
    dateShort: 'Wed, Oct 21',
    timeRange: '6:00 – 6:15 PM',
    startTime: '6:00 PM',
    callType: 'Voice',
    durationMin: 15,
    priceInr: 800,
    startsInLabel: 'Wed, Oct 7',
  },
  {
    id: 'call-meera',
    name: 'Meera Iyer',
    initials: 'M',
    dayTag: 'SAT',
    dayNum: '10',
    dateShort: 'Sat, Oct 10',
    timeRange: '12:00 – 12:30 PM',
    startTime: '12:00 PM',
    callType: 'Video',
    durationMin: 30,
    priceInr: 1500,
    startsInLabel: 'Sat, Oct 10',
  },
]

export const PAST_CALLS = [
  {
    id: 'past-1',
    name: 'Vikram Nair',
    initials: 'V',
    date: 'Oct 2 · 5:00 PM',
    callType: 'Video' as const,
    durationMin: 30,
    priceInr: 1500,
    status: 'Completed',
  },
  {
    id: 'past-2',
    name: 'Neha Kulkarni',
    initials: 'N',
    date: 'Sep 29 · 11:30 AM',
    callType: 'Voice' as const,
    durationMin: 15,
    priceInr: 800,
    status: 'Completed',
  },
]

export const AI_BRAND_SUMMARIES = [
  {
    id: 'brand-zomato',
    brand: 'Zomato',
    contact: 'Aditi Verma · Brand Partnerships',
    budget: '₹45,000 – ₹60,000',
    timeline: 'Oct 18 – Oct 25',
    summary:
      'Interested in 2 Instagram reels + 1 story set around healthy weekday lunches. Wants your rate card and shoot availability.',
  },
  {
    id: 'brand-lenskart',
    brand: 'Lenskart',
    contact: 'Karan Malhotra · Creator Collabs',
    budget: '₹35,000',
    timeline: 'Early November',
    summary:
      'Looking for an everyday eyewear styling video for their Hustlr collection. Open to custom usage terms.',
  },
]

export const INITIAL_WEEKLY_SCHEDULE: WeeklySchedule = {
  Monday: {
    enabled: true,
    slots: [
      { id: 'mon-1', start: '10:00 AM', end: '1:00 PM' },
      { id: 'mon-2', start: '3:00 PM', end: '6:00 PM' },
    ],
  },
  Tuesday: {
    enabled: true,
    slots: [
      { id: 'tue-1', start: '10:00 AM', end: '1:00 PM' },
      { id: 'tue-2', start: '2:00 PM', end: '6:00 PM' },
    ],
  },
  Wednesday: {
    enabled: true,
    slots: [{ id: 'wed-1', start: '10:00 AM', end: '6:00 PM' }],
  },
  Thursday: {
    enabled: true,
    slots: [
      { id: 'thu-1', start: '11:00 AM', end: '1:00 PM' },
      { id: 'thu-2', start: '2:00 PM', end: '6:00 PM' },
    ],
  },
  Friday: {
    enabled: true,
    slots: [{ id: 'fri-1', start: '10:00 AM', end: '4:00 PM' }],
  },
  Saturday: {
    enabled: true,
    slots: [{ id: 'sat-1', start: '11:00 AM', end: '2:00 PM' }],
  },
  Sunday: {
    enabled: false,
    slots: [{ id: 'sun-1', start: '10:00 AM', end: '1:00 PM' }],
  },
}

export const INITIAL_UNAVAILABLE: UnavailableRange[] = [
  {
    id: 'unavail-1',
    monthLabel: 'OCT',
    dayRange: '15–18',
    note: 'Travelling',
    dates: [15, 16, 17, 18],
  },
]

export const DEFAULT_BOOKING_RULES: BookingRules = {
  breakMin: '15 min',
  noticeHours: '24 hours',
  bookAheadDays: '30 days ahead',
}

export const DEFAULT_PRICING: CallPricing = {
  video15: 900,
  video30: 1500,
  voice15: 800,
  voice30: 1200,
}

export const CONFLICT_MOCK_CALLS = [
  { day: 21, label: 'Ananya Rao', detail: 'Wed, Oct 21 · 6:00 PM · Voice' },
  { day: 22, label: 'Mamaearth', detail: 'Thu, Oct 22 · 2:00 PM · Video' },
]
