import { useState } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  DollarSign,
  Globe,
  Info,
  Plus,
  X,
} from 'lucide-react'
import {
  CONFLICT_MOCK_CALLS,
  DAYS_ORDER,
  DEFAULT_BOOKING_RULES,
  TIME_OPTIONS,
} from '../../data/mockBookings'
import type {
  BookingRules,
  CallPricing,
  DayKey,
  UnavailableRange,
  WeeklySchedule,
} from '../../types'
import { cls, Modal, ModalHeader, Toast } from '../ui'

interface Props {
  username: string
  schedule: WeeklySchedule
  unavailable: UnavailableRange[]
  rules: BookingRules
  pricing: CallPricing
  onSaveAll: (data: {
    schedule: WeeklySchedule
    unavailable: UnavailableRange[]
    rules: BookingRules
    pricing: CallPricing
    timezone: string
  }) => void
  onBack: () => void
}

const TIMEZONES = ['Asia/Kolkata (IST)', 'America/New_York (EST)', 'Europe/London (GMT)', 'Asia/Singapore (SGT)']

const RULE_FIELDS: { key: keyof BookingRules; label: string; options: string[] }[] = [
  { key: 'breakMin', label: 'Break between calls', options: ['No break', '15 min', '30 min', '45 min'] },
  { key: 'noticeHours', label: 'Notice before a booking', options: ['2 hours', '12 hours', '24 hours', '48 hours'] },
  { key: 'bookAheadDays', label: 'Book up to', options: ['14 days ahead', '30 days ahead', '60 days ahead', '90 days ahead'] },
]

export function AvailabilityPage({
  username,
  schedule: initialSchedule,
  unavailable: initialUnavailable,
  rules: initialRules,
  pricing: initialPricing,
  onSaveAll,
  onBack,
}: Props) {
  const [activeTab, setActiveTab] = useState<'availability' | 'pricing'>('availability')
  const [timezone, setTimezone] = useState(TIMEZONES[0])

  const [schedule, setSchedule] = useState<WeeklySchedule>(initialSchedule)
  const [unavailable, setUnavailable] = useState<UnavailableRange[]>(initialUnavailable)
  const [rules, setRules] = useState<BookingRules>(initialRules)
  const [pricing, setPricing] = useState<CallPricing>(initialPricing)
  const [isDirty, setIsDirty] = useState(false)

  const [saving, setSaving] = useState(false)
  const [savedToast, setSavedToast] = useState(false)

  const [addingDay, setAddingDay] = useState<DayKey | null>(null)
  const [newStart, setNewStart] = useState('7:00 PM')
  const [newEnd, setNewEnd] = useState('9:00 PM')

  const [copySource, setCopySource] = useState<DayKey | null>(null)
  const [copyTargets, setCopyTargets] = useState<DayKey[]>([])

  const [showUnavailModal, setShowUnavailModal] = useState(false)
  const [selectedDates, setSelectedDates] = useState<number[]>([20, 21, 22])
  const [unavailNote, setUnavailNote] = useState('Goa shoot')

  const [unsavedModal, setUnsavedModal] = useState<'leave' | 'tab' | null>(null)
  const [copiedLink, setCopiedLink] = useState(false)
  const [showPreview, setShowPreview] = useState(false)

  const bookingUrl = `creator.link/${username || 'aanya'}`
  const existingLocked = new Set(unavailable.flatMap((u) => u.dates))
  const conflicts = CONFLICT_MOCK_CALLS.filter((c) => selectedDates.includes(c.day))

  const slotsEqual = (a: { start: string; end: string }[], b: { start: string; end: string }[]) =>
    a.length === b.length && a.every((s, i) => s.start === b[i].start && s.end === b[i].end)

  function toggleDay(day: DayKey) {
    setSchedule((p) => ({ ...p, [day]: { ...p[day], enabled: !p[day].enabled } }))
    setIsDirty(true)
  }

  function removeSlot(day: DayKey, slotId: string) {
    setSchedule((p) => {
      const next = p[day].slots.filter((s) => s.id !== slotId)
      return { ...p, [day]: { enabled: next.length > 0 ? p[day].enabled : false, slots: next.length > 0 ? next : p[day].slots } }
    })
    setIsDirty(true)
  }

  function confirmAddHours(day: DayKey) {
    setSchedule((p) => ({
      ...p,
      [day]: { enabled: true, slots: [...p[day].slots, { id: `${day}-${Date.now()}`, start: newStart, end: newEnd }] },
    }))
    setAddingDay(null)
    setIsDirty(true)
  }

  function openCopy(day: DayKey) {
    setAddingDay(null)
    setCopySource(day)
    setCopyTargets(DAYS_ORDER.filter((d) => d !== day && schedule[d].enabled && !slotsEqual(schedule[d].slots, schedule[day].slots)))
  }

  function confirmCopy() {
    if (!copySource || copyTargets.length === 0) return
    const src = schedule[copySource].slots
    setSchedule((prev) => {
      const next = { ...prev }
      for (const t of copyTargets) {
        next[t] = { enabled: true, slots: src.map((s, i) => ({ id: `${t}-c-${Date.now()}-${i}`, start: s.start, end: s.end })) }
      }
      return next
    })
    setCopySource(null)
    setIsDirty(true)
  }

  function performSave(after?: () => void) {
    setSaving(true)
    window.setTimeout(() => {
      onSaveAll({ schedule, unavailable, rules, pricing, timezone })
      setSaving(false)
      setIsDirty(false)
      setSavedToast(true)
      window.setTimeout(() => setSavedToast(false), 3200)
      after?.()
    }, 550)
  }

  function addUnavailable() {
    if (selectedDates.length === 0) return
    const sorted = [...selectedDates].sort((a, b) => a - b)
    const dayRange = sorted.length === 1 ? `${sorted[0]}` : `${sorted[0]}–${sorted[sorted.length - 1]}`
    setUnavailable((p) => [...p, { id: `u-${Date.now()}`, monthLabel: 'OCT', dayRange, note: unavailNote.trim() || 'Unavailable', dates: sorted }])
    setShowUnavailModal(false)
    setIsDirty(true)
  }

  return (
    <div className="mx-auto max-w-[1060px] pb-20">
      <button type="button" onClick={() => (isDirty ? setUnsavedModal('leave') : onBack())} className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#525252] hover:text-[#141414]">
        <ArrowLeft className="h-3.5 w-3.5" /><span>Bookings</span>
      </button>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight">Availability &amp; pricing</h1>
          <p className="mt-0.5 text-[13px] text-[#737373]">Set when people can book you, and what your calls cost.</p>

          <div className="mt-4 inline-flex rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-1 text-[12px]">
            {([
              ['availability', 'Availability', Calendar],
              ['pricing', 'Pricing', DollarSign],
            ] as const).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  if (id === activeTab) return
                  if (activeTab === 'availability' && isDirty) return setUnsavedModal('tab')
                  setActiveTab(id)
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition ${activeTab === id ? 'bg-[#171717] text-white' : 'text-[#525252] hover:text-[#141414]'}`}
              >
                <Icon className="h-3.5 w-3.5" /><span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex items-center">
            <Globe className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#737373]" />
            <select value={timezone} onChange={(e) => { setTimezone(e.target.value); setIsDirty(true) }} className="rounded-lg border border-[#E5E5E5] bg-white py-2 pr-7 pl-8 text-[12px] font-medium outline-none">
              {TIMEZONES.map((tz) => <option key={tz} value={tz}>{tz}</option>)}
            </select>
          </div>
          <button
            type="button"
            disabled={!isDirty || saving}
            onClick={() => performSave()}
            className={`rounded-lg px-4 py-2 text-[12px] font-medium transition ${saving || isDirty ? 'bg-[#171717] text-white hover:bg-black' : 'cursor-not-allowed bg-[#EAE8E3] text-[#A3A3A3]'}`}
          >
            {saving ? 'Saving...' : 'Save availability'}
          </button>
        </div>
      </div>

      {activeTab === 'availability' ? (
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[1.45fr_0.9fr] lg:items-start">
          {/* Weekly Hours */}
          <div className={`${cls.card} p-5`}>
            <h2 className="text-[14px] font-semibold">Weekly hours</h2>
            <p className="mt-1 text-[12px] leading-relaxed text-[#737373]">
              Set when you&apos;re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent&apos;s hours while it&apos;s on.
            </p>

            <div className="mt-5 divide-y divide-[#F2F2F2]">
              {DAYS_ORDER.map((day) => {
                const dayData = schedule[day]
                const usedStarts = new Set(dayData.slots.map((s) => s.start))
                const identical = copySource
                  ? DAYS_ORDER.filter((d) => d !== copySource && schedule[d].enabled && slotsEqual(schedule[d].slots, schedule[copySource].slots))
                  : []

                return (
                  <div key={day} className="relative py-3.5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex min-w-[115px] items-center gap-2.5 pt-1">
                        <input type="checkbox" checked={dayData.enabled} onChange={() => toggleDay(day)} className="h-4 w-4 rounded accent-[#171717]" />
                        <span className={`text-[13px] font-medium ${dayData.enabled ? 'text-[#141414]' : 'text-[#A3A3A3]'}`}>{day}</span>
                      </div>

                      <div className="flex flex-1 flex-wrap items-center gap-2">
                        {dayData.enabled ? (
                          <>
                            {dayData.slots.map((slot) => (
                              <span key={slot.id} className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E5] px-2.5 py-1 text-[12px] font-medium">
                                <span>{slot.start} – {slot.end}</span>
                                {dayData.slots.length > 1 && (
                                  <button type="button" onClick={() => removeSlot(day, slot.id)} aria-label="Remove slot" className="text-[#A3A3A3] hover:text-[#141414]">
                                    <X className="h-3 w-3" />
                                  </button>
                                )}
                              </span>
                            ))}
                            <button type="button" onClick={() => { setCopySource(null); setAddingDay(day); setNewStart('7:00 PM'); setNewEnd('9:00 PM') }} aria-label={`Add hours to ${day}`} className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E5E5E5] text-[#525252] hover:bg-[#FAFAFA]">
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </>
                        ) : (
                          <span className="pt-1 text-[12px] text-[#A3A3A3]">Unavailable</span>
                        )}
                      </div>

                      <button type="button" onClick={() => openCopy(day)} className="pt-1 text-[11px] font-medium text-[#737373] hover:text-[#141414]">Copy</button>
                    </div>

                    {addingDay === day && (
                      <div className="mt-2.5 flex flex-wrap items-center gap-2 pl-0 sm:pl-[127px]">
                        <select value={newStart} onChange={(e) => setNewStart(e.target.value)} className="rounded-lg border border-[#E5E5E5] px-2.5 py-1.5 text-[12px] font-medium outline-none">
                          {TIME_OPTIONS.map((t) => <option key={t} value={t} disabled={usedStarts.has(t)}>{t}{usedStarts.has(t) ? ' (In use)' : ''}</option>)}
                        </select>
                        <span className="text-[12px] text-[#8C8C8C]">–</span>
                        <select value={newEnd} onChange={(e) => setNewEnd(e.target.value)} className="rounded-lg border border-[#E5E5E5] px-2.5 py-1.5 text-[12px] font-medium outline-none">
                          {TIME_OPTIONS.map((t) => <option key={t} value={t}>{t}</option>)}
                        </select>
                        <button type="button" onClick={() => confirmAddHours(day)} aria-label="Save time slot" className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#171717] text-white"><Check className="h-3.5 w-3.5" /></button>
                        <button type="button" onClick={() => setAddingDay(null)} aria-label="Cancel add slot" className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E5E5E5] text-[#737373]"><X className="h-3.5 w-3.5" /></button>
                      </div>
                    )}

                    {copySource === day && (
                      <div className="absolute right-0 z-40 mt-2 w-[280px] rounded-2xl border border-[#EAEAEA] bg-white p-4 shadow-modal">
                        <p className="text-[13px] font-semibold">Copy {day}&apos;s hours to</p>
                        <p className="mt-0.5 text-[11px] text-[#737373]">{dayData.slots.map((s) => `${s.start} – ${s.end}`).join(', ')}</p>
                        {identical.length > 0 && (
                          <div className="mt-2.5 rounded-lg bg-[#F5F5F4] px-2.5 py-2 text-[11px] text-[#525252]">
                            {identical.map((d) => d.slice(0, 3)).join(', ')} already have these hours — nothing to copy there.
                          </div>
                        )}
                        <div className="mt-3 space-y-2">
                          {DAYS_ORDER.filter((d) => d !== day).map((t) => {
                            const same = schedule[t].enabled && slotsEqual(schedule[t].slots, dayData.slots)
                            return (
                              <label key={t} className={`flex items-center justify-between text-[12px] ${same ? 'cursor-not-allowed text-[#A3A3A3]' : 'cursor-pointer'}`}>
                                <span className="flex items-center gap-2">
                                  <input
                                    type="checkbox"
                                    disabled={same}
                                    checked={same || copyTargets.includes(t)}
                                    onChange={() => setCopyTargets((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]))}
                                    className="h-3.5 w-3.5 rounded accent-[#171717]"
                                  />
                                  <span>{t}</span>
                                </span>
                                {same ? <span className="text-[10px]">Same hours</span> : !schedule[t].enabled ? <span className="text-[10px] text-[#8C8C8C]">Turns it on</span> : null}
                              </label>
                            )
                          })}
                        </div>
                        <p className="mt-3 text-[10px] text-[#8C8C8C]">Replaces the hours on the days you pick.</p>
                        <div className="mt-3 flex justify-end gap-2">
                          <button type="button" onClick={() => setCopySource(null)} className={`${cls.btnGhost} px-3 py-1.5 text-[11px] text-[#525252]`}>Cancel</button>
                          <button type="button" disabled={copyTargets.length === 0} onClick={confirmCopy} className={`${cls.btnDark} px-3 py-1.5 text-[11px]`}>
                            Copy to {copyTargets.length} {copyTargets.length === 1 ? 'day' : 'days'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#F5F5F4] px-3.5 py-2.5 text-[11px] leading-relaxed text-[#737373]">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>Changes to your hours only apply to new bookings — calls already booked won&apos;t change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.</span>
            </div>
          </div>

          {/* Right Cards */}
          <div className="space-y-4">
            <div className={`${cls.card} p-5`}>
              <h2 className="text-[14px] font-semibold">Unavailable days</h2>
              <p className="mt-1 text-[12px] leading-relaxed text-[#737373]">No one can book you on these days. If your AI agent is on, it still takes brand calls.</p>
              <div className="mt-3.5 space-y-2">
                {unavailable.map((item) => (
                  <div key={item.id} className="flex items-center justify-between rounded-xl bg-[#F5F5F4] px-3 py-2.5">
                    <div className="flex items-center gap-3">
                      <div className="text-center">
                        <span className="block text-[9px] font-semibold uppercase text-[#737373]">{item.monthLabel}</span>
                        <span className="block text-[13px] font-bold">{item.dayRange}</span>
                      </div>
                      <div>
                        <p className="text-[12px] font-semibold">{item.note}</p>
                        <p className="text-[10px] text-[#737373]">Unavailable all day</p>
                      </div>
                    </div>
                    <button type="button" onClick={() => { setUnavailable((p) => p.filter((x) => x.id !== item.id)); setIsDirty(true) }} aria-label="Remove unavailable dates" className="text-[#8C8C8C] hover:text-[#141414]">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
              <button type="button" onClick={() => { setSelectedDates([20, 21, 22]); setUnavailNote('Goa shoot'); setShowUnavailModal(true) }} className={`${cls.btnGhost} mt-3 w-full py-2 text-[12px]`}>
                Add unavailable days
              </button>
            </div>

            <div className={`${cls.card} p-5`}>
              <h2 className="text-[14px] font-semibold">Booking rules</h2>
              <p className="mt-1 text-[12px] text-[#737373]">Recommended settings — most creators keep these.</p>
              <div className="mt-4 space-y-3 text-[12px]">
                {RULE_FIELDS.map((f) => (
                  <div key={f.key} className="flex items-center justify-between gap-2">
                    <span className="font-medium">{f.label}</span>
                    <select value={rules[f.key]} onChange={(e) => { setRules((r) => ({ ...r, [f.key]: e.target.value })); setIsDirty(true) }} className="rounded-lg border border-[#E5E5E5] bg-white px-2.5 py-1.5 text-[12px] font-medium outline-none">
                      {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>
                ))}
              </div>
              <button type="button" onClick={() => { setRules(DEFAULT_BOOKING_RULES); setIsDirty(true) }} className="mt-4 text-[11px] font-semibold hover:underline">
                Reset to recommended
              </button>
            </div>

            <div className={`${cls.card} p-5`}>
              <h2 className="text-[14px] font-semibold">Barter collaborations</h2>
              <p className="mt-1 text-[12px] leading-relaxed text-[#737373]">Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count.</p>
              <p className="mt-3 flex items-center gap-2 text-[12px] font-medium"><span className="h-2 w-2 rounded-full bg-[#171717]" /><span>Available to you — under 10,000 Instagram followers</span></p>
              <p className="mt-2 text-[11px] leading-relaxed text-[#8C8C8C]">AI never takes a barter call, even if your AI agent is on. You&apos;ll handle those yourself.</p>
            </div>
          </div>
        </div>
      ) : (
        <div className={`mt-6 max-w-[680px] ${cls.card} p-6`}>
          <h2 className="text-[15px] font-semibold">1:1 Call Pricing</h2>
          <p className="mt-1 text-[12px] text-[#737373]">Set what fans and brands pay per session. Changes apply only to new requests.</p>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {([
              ['video15', 'Video Call · 15 min'],
              ['video30', 'Video Call · 30 min'],
              ['voice15', 'Voice Call · 15 min'],
              ['voice30', 'Voice Call · 30 min'],
            ] as const).map(([key, label]) => (
              <div key={key} className="rounded-xl border border-[#EAEAEA] p-4">
                <label className="text-[12px] font-medium text-[#525252]">{label}</label>
                <div className="mt-2 flex items-center rounded-lg border border-[#E5E5E5] px-3 py-2">
                  <span className="mr-1.5 text-[13px] font-semibold text-[#737373]">₹</span>
                  <input type="number" min={0} value={pricing[key]} onChange={(e) => { setPricing((p) => ({ ...p, [key]: Number(e.target.value) || 0 })); setIsDirty(true) }} className="w-full text-[14px] font-semibold outline-none" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Floating Booking Link Pill */}
      <div className="fixed right-4 bottom-4 z-20 flex items-center gap-2 rounded-full border border-[#EAEAEA] bg-white px-3.5 py-2 shadow-modal sm:right-6 sm:bottom-6">
        <Globe className="h-4 w-4 text-[#737373]" />
        <div className="text-[11px]">
          <span className="block text-[9px] text-[#8C8C8C]">Your booking page</span>
          <span className="font-semibold">{bookingUrl}</span>
        </div>
        <button type="button" onClick={() => { navigator.clipboard?.writeText(`https://${bookingUrl}`).catch(() => {}); setCopiedLink(true); window.setTimeout(() => setCopiedLink(false), 1800) }} className={`${cls.btnGhost} ml-1 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px]`}>
          <Copy className="h-3 w-3" /><span>{copiedLink ? 'Copied' : 'Copy'}</span>
        </button>
        <button type="button" onClick={() => setShowPreview(true)} className={`${cls.btnDark} inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px]`}>
          <ArrowUpRight className="h-3 w-3" /><span>Open</span>
        </button>
      </div>

      {/* C27 — Add Unavailable Days Modal */}
      <Modal open={showUnavailModal} onClose={() => setShowUnavailModal(false)} maxWidth="max-w-[420px]">
        <ModalHeader title="Add unavailable days" subtitle="Pick the days you're not available. No one can book you on these days." onClose={() => setShowUnavailModal(false)} />
        <div className="mt-4 rounded-xl border border-[#EAEAEA] p-4">
          <div className="flex items-center justify-between text-[12px] font-semibold">
            <ChevronLeft className="h-4 w-4 text-[#8C8C8C]" /><span>October 2026</span><ChevronRight className="h-4 w-4 text-[#8C8C8C]" />
          </div>
          <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[10px] font-medium text-[#8C8C8C]">
            {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => <span key={d}>{d}</span>)}
          </div>
          <div className="mt-2 grid grid-cols-7 gap-1 text-center text-[12px]">
            <span /><span /><span />
            {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => {
              const locked = existingLocked.has(d)
              const sel = selectedDates.includes(d)
              const edge = sel && (d === selectedDates[0] || d === selectedDates[selectedDates.length - 1])
              return (
                <button
                  key={d}
                  type="button"
                  disabled={locked}
                  onClick={() => setSelectedDates((p) => (p.includes(d) ? p.filter((x) => x !== d) : [...p, d].sort((a, b) => a - b)))}
                  className={`h-8 rounded-lg font-medium ${locked ? 'cursor-not-allowed text-[#D4D4D4] line-through' : edge ? 'bg-[#171717] text-white' : sel ? 'bg-[#E5E5E5]' : 'hover:bg-[#F5F5F4]'}`}
                >
                  {d}
                </button>
              )
            })}
          </div>
          <p className="mt-2.5 text-[10px] text-[#8C8C8C]">Oct 15–18 is already unavailable (Travelling)</p>
        </div>
        {selectedDates.length > 0 && (
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-[#F5F5F4] px-3 py-2 text-[11px] font-medium">
            <Calendar className="h-3.5 w-3.5 text-[#737373]" />
            <span>Oct {selectedDates[0]}{selectedDates.length > 1 ? ` – Oct ${selectedDates[selectedDates.length - 1]}` : ''} · {selectedDates.length} {selectedDates.length === 1 ? 'day' : 'days'} unavailable</span>
          </div>
        )}
        <div className="mt-3">
          <label className="text-[11px] font-medium text-[#404040]">Note for yourself (optional)</label>
          <input type="text" value={unavailNote} onChange={(e) => setUnavailNote(e.target.value)} placeholder="e.g. Travelling" className="mt-1 w-full rounded-lg border border-[#E5E5E5] px-3 py-2 text-[12px] outline-none focus:border-[#141414]" />
        </div>
        {conflicts.length > 0 && (
          <div className="mt-3 rounded-xl bg-[#FEF3C7]/75 p-3 text-[11px] text-[#92400E]">
            <p className="flex items-center gap-1.5 font-semibold"><AlertTriangle className="h-3.5 w-3.5" /><span>{conflicts.length} booked {conflicts.length === 1 ? 'call falls' : 'calls fall'} on these days</span></p>
            <ul className="mt-1.5 space-y-0.5">{conflicts.map((c) => <li key={c.label}><strong>{c.label}</strong> · {c.detail}</li>)}</ul>
            <p className="mt-1.5 text-[10px]">These calls stay booked. If you can&apos;t make one, cancel it from Upcoming — they&apos;ll get your booking link to pick another time.</p>
          </div>
        )}
        <div className="mt-5 flex justify-end gap-2.5">
          <button type="button" onClick={() => setShowUnavailModal(false)} className={`${cls.btnGhost} px-4 py-2 text-[12px] text-[#404040]`}>Cancel</button>
          <button type="button" disabled={selectedDates.length === 0} onClick={addUnavailable} className={`${cls.btnDark} px-4 py-2 text-[12px]`}>Add unavailable days</button>
        </div>
      </Modal>

      {/* C41 / C42 — Unsaved Changes Modal */}
      <Modal open={Boolean(unsavedModal)} onClose={() => setUnsavedModal(null)} maxWidth="max-w-[380px]">
        <div className="text-center">
          <h3 className="text-[16px] font-semibold">Save changes to availability?</h3>
          <p className="mt-1.5 text-[12px] leading-relaxed text-[#737373]">
            {unsavedModal === 'leave' ? "You changed your weekly hours. If you leave now, these changes won't be saved." : "You changed your weekly hours. Save them before you switch to Pricing, or they'll be lost."}
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <button type="button" onClick={() => { const m = unsavedModal; setIsDirty(false); setUnsavedModal(null); m === 'leave' ? onBack() : setActiveTab('pricing') }} className={`${cls.btnGhost} py-2 text-[12px]`}>
              Discard
            </button>
            <button type="button" onClick={() => { const m = unsavedModal; setUnsavedModal(null); performSave(() => (m === 'leave' ? onBack() : setActiveTab('pricing'))) }} className={`${cls.btnDark} py-2 text-[12px]`}>
              {unsavedModal === 'leave' ? 'Save and leave' : 'Save availability'}
            </button>
          </div>
          <button type="button" onClick={() => setUnsavedModal(null)} className="mt-3 text-[12px] font-semibold hover:underline">
            {unsavedModal === 'leave' ? 'Keep editing' : 'Stay on Availability'}
          </button>
        </div>
      </Modal>

      <Modal open={showPreview} onClose={() => setShowPreview(false)} maxWidth="max-w-[400px]">
        <ModalHeader title={`Book a 1:1 call with @${username || 'aanya'}`} subtitle={`Available hours follow your ${timezone} schedule.`} onClose={() => setShowPreview(false)} />
        <div className="mt-4 space-y-2 text-[12px]">
          <div className="flex justify-between rounded-xl border border-[#EAEAEA] p-3"><span>Video Call · 30 min</span><span className="font-semibold">₹{pricing.video30.toLocaleString('en-IN')}</span></div>
          <div className="flex justify-between rounded-xl border border-[#EAEAEA] p-3"><span>Voice Call · 15 min</span><span className="font-semibold">₹{pricing.voice15.toLocaleString('en-IN')}</span></div>
        </div>
      </Modal>

      <Toast message={savedToast ? 'Availability saved · Your booked calls stay as they are' : ''} />
    </div>
  )
}
