import { useState } from 'react'
import {
  AlertCircle,
  Calendar,
  Check,
  Clock,
  CreditCard,
  Info,
  MoreHorizontal,
  Phone,
  Radio,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Video,
  X,
} from 'lucide-react'
import { AI_BRAND_SUMMARIES, PAST_CALLS } from '../../data/mockBookings'
import type { BookingRequest, UpcomingCall } from '../../types'
import { cls, Modal, ModalHeader, Toast } from '../ui'
import type { CallAlertState } from './BookingsShell'

export type CallPhase = 'default' | 'soon' | 'live'

interface Props {
  requests: BookingRequest[]
  upcoming: UpcomingCall[]
  earnedInr: number
  callPhase: CallPhase
  onChangeCallPhase: (phase: CallPhase, alert?: CallAlertState) => void
  onAcceptRequest: (req: BookingRequest) => void
  onDeclineRequest: (req: BookingRequest) => void
  onCancelCall: (callId: string) => void
  onCancelAllCalls: () => void
  onManageAvailability: () => void
  onShowIntro: () => void
  onOpenLobby: (call: UpcomingCall) => void
}

const DECLINE_REASONS = [
  "I'm not available then",
  'Not something I offer',
  'Fully booked this week',
  'Other',
]

const KPI_META = [
  { label: 'Total live streams', value: '1,000', icon: Radio },
  { label: 'Total video calls', value: '1,000', icon: Video },
  { label: 'Total audio calls', value: '1,000', icon: Phone },
  { label: 'Total bookings', value: '1,000', icon: Calendar },
]

export function BookingsDashboard({
  requests,
  upcoming,
  earnedInr,
  callPhase,
  onChangeCallPhase,
  onAcceptRequest,
  onDeclineRequest,
  onCancelCall,
  onCancelAllCalls,
  onManageAvailability,
  onShowIntro,
  onOpenLobby,
}: Props) {
  const [selectedReq, setSelectedReq] = useState<BookingRequest | null>(null)
  const [declineTarget, setDeclineTarget] = useState<BookingRequest | null>(null)
  const [declineReason, setDeclineReason] = useState(DECLINE_REASONS[0])
  const [declineMsg, setDeclineMsg] = useState('')
  const [sendLink, setSendLink] = useState(true)

  const [openMenuId, setOpenMenuId] = useState<string | null>(null)
  const [detailCall, setDetailCall] = useState<UpcomingCall | null>(null)
  const [confirmCancelAll, setConfirmCancelAll] = useState(false)
  const [showPast, setShowPast] = useState(false)
  const [showAi, setShowAi] = useState(false)
  const [toast, setToast] = useState('')

  const nextCall = upcoming[0] ?? null
  const fanCount = requests.filter((r) => r.source === 'fan').length
  const brandCount = requests.filter((r) => r.source === 'brand').length

  function flash(msg: string) {
    setToast(msg)
    window.setTimeout(() => setToast((cur) => (cur === msg ? '' : cur)), 3500)
  }

  function openDecline(req: BookingRequest) {
    setSelectedReq(null)
    setDeclineReason(DECLINE_REASONS[0])
    setDeclineMsg('')
    setSendLink(true)
    setDeclineTarget(req)
  }

  function confirmDecline() {
    if (!declineTarget) return
    const target = declineTarget
    onDeclineRequest(target)
    setDeclineTarget(null)
    flash(`Request declined · ₹${target.priceInr.toLocaleString('en-IN')} refunded to ${target.name.split(' ')[0]}`)
  }

  function acceptReq(req: BookingRequest) {
    onAcceptRequest(req)
    setSelectedReq(null)
    flash(`Call accepted · ${req.name} added to Upcoming`)
  }

  return (
    <div className="mx-auto max-w-[1060px]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight text-[#141414]">Bookings</h1>
          <p className="mt-0.5 text-[13px] text-[#737373]">
            Manage 1:1 call requests from fans and brands, and your upcoming calls.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] p-0.5 text-[11px]">
            {([
              ['default', 'Default', 'none'],
              ['soon', '10m before', 'soon'],
              ['live', 'Live now', 'live'],
            ] as const).map(([id, label, alert]) => (
              <button
                key={id}
                type="button"
                onClick={() => onChangeCallPhase(id, alert)}
                className={`rounded-md px-2.5 py-1 font-medium transition ${
                  callPhase === id ? 'bg-white text-[#141414] shadow-xs' : 'text-[#737373] hover:text-[#141414]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button type="button" onClick={onShowIntro} className={`${cls.btnGhost} px-3 py-2 text-[12px] text-[#525252]`}>
            Setup guide
          </button>
          <button type="button" onClick={onManageAvailability} className={`${cls.btnGhost} inline-flex items-center gap-1.5 px-3.5 py-2 text-[12px] shadow-xs`}>
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Manage availability &amp; Pricing</span>
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {KPI_META.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-xl border border-[#EAEAEA] bg-white p-3.5 shadow-card">
            <div className="rounded-lg bg-[#F5F5F4] px-3 py-2.5">
              <div className="flex items-center gap-1.5 text-[11px] text-[#737373]">
                <Icon className="h-3.5 w-3.5 text-[#8B5CF6]" /><span>{label}</span>
              </div>
              <p className="mt-1 text-[20px] font-semibold tracking-tight text-[#141414]">{value}</p>
            </div>
            <p className="mt-2.5 flex items-center gap-1 text-[11px] text-[#737373]">
              <TrendingUp className="h-3.5 w-3.5 text-[#16A34A]" />
              <span className="font-semibold text-[#16A34A]">+12</span><span>from last week</span>
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.65fr_0.95fr] lg:items-start">
        {/* Left: Requests & Upcoming */}
        <div>
          <div className="flex justify-end">
            <button type="button" onClick={() => setShowPast(true)} className="text-[12px] font-medium text-[#525252] hover:text-[#141414]">
              Past calls &gt;
            </button>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h2 className="text-[11px] font-semibold uppercase tracking-wider text-[#525252]">Needs Your Response</h2>
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-md bg-[#F3F3F3] px-1.5 text-[11px] font-semibold">{requests.length}</span>
            </div>
            <p className="text-[11px] text-[#8C8C8C]">Unanswered requests expire after 48h, or 2h before the call.</p>
          </div>

          <div className="mt-3 space-y-3">
            {requests.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#E5E5E5] bg-[#FAFAFA] px-5 py-8 text-center">
                <p className="text-[13px] font-medium text-[#141414]">All caught up!</p>
                <p className="mt-1 text-[12px] text-[#737373]">No pending fan or brand call requests right now.</p>
              </div>
            ) : (
              requests.map((req) => (
                <div key={req.id} className={`${cls.card} p-4 transition hover:border-[#D4D4D4] sm:p-5`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F3F3] text-[13px] font-semibold">{req.initials}</span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-[14px] font-semibold text-[#141414]">{req.name}</h3>
                          <span className="inline-flex items-center gap-1 text-[11px] text-[#737373]">
                            {req.callType === 'Video' ? <Video className="h-3 w-3" /> : <Phone className="h-3 w-3" />}
                            <span>{req.callType} · {req.durationMin} min</span>
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11px] text-[#737373]">{req.handle} · {req.historyNote}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[14px] font-semibold text-[#141414]">₹{req.priceInr.toLocaleString('en-IN')}</p>
                      <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-medium text-[#B45309]">
                        <Clock className="h-2.5 w-2.5" /><span>{req.respondIn}</span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-3.5 space-y-1.5 text-[12px] text-[#404040]">
                    <p className="flex items-center gap-2 font-medium">
                      <Calendar className="h-3.5 w-3.5 text-[#737373]" /><span>{req.dateLabel} · {req.timeLabel}</span>
                    </p>
                    {req.conflictNote && (
                      <p className="flex items-center gap-2 text-[11px] text-[#737373]">
                        <Info className="h-3.5 w-3.5 shrink-0 text-[#8C8C8C]" /><span>{req.conflictNote}</span>
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F4F4F4] pt-3.5">
                    <button type="button" onClick={() => setSelectedReq(req)} className="text-[12px] font-medium text-[#404040] hover:text-[#141414]">
                      View details &gt;
                    </button>
                    <div className="flex gap-2">
                      <button type="button" onClick={() => openDecline(req)} className={`${cls.btnGhost} px-4 py-1.5 text-[12px]`}>Decline</button>
                      <button type="button" onClick={() => acceptReq(req)} className={`${cls.btnDark} inline-flex items-center gap-1 px-4 py-1.5 text-[12px]`}>
                        <Check className="h-3.5 w-3.5" /><span>Accept</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-7 flex items-center gap-2">
            <h2 className="text-[11px] font-semibold uppercase tracking-wider text-[#525252]">Upcoming</h2>
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-md bg-[#F3F3F3] px-1.5 text-[11px] font-semibold">{upcoming.length}</span>
          </div>

          <div className={`mt-3 divide-y divide-[#F0F0F0] ${cls.card}`}>
            {upcoming.length === 0 ? (
              <div className="px-5 py-7 text-center text-[12px] text-[#737373]">No upcoming calls scheduled.</div>
            ) : (
              upcoming.map((call, idx) => {
                const isFirst = idx === 0
                return (
                  <div key={call.id} className="relative flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
                    <div className="flex items-center gap-3.5">
                      <div className={`flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl ${call.isToday ? 'bg-[#171717] text-white' : 'bg-[#F3F3F3] text-[#525252]'}`}>
                        <span className="text-[8px] font-semibold uppercase leading-none">{call.dayTag}</span>
                        <span className="mt-0.5 text-[15px] font-bold leading-none">{call.dayNum}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F3F3F3] text-[11px] font-semibold sm:flex">{call.initials}</span>
                        <div>
                          <p className="text-[13px] font-semibold text-[#141414]">{call.name}</p>
                          <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-[#737373]">
                            {call.callType === 'Video' ? <Video className="h-3 w-3" /> : <Phone className="h-3 w-3" />}
                            <span>{call.timeRange} · {call.callType} · {call.durationMin} min · ₹{call.priceInr.toLocaleString('en-IN')}</span>
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="ml-auto flex items-center gap-2">
                      {isFirst && callPhase === 'soon' ? (
                        <>
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2.5 py-1 text-[11px] font-medium text-[#15803D]">
                            <Clock className="h-3 w-3" /><span>Starts in 8 min</span>
                          </span>
                          <button type="button" onClick={() => onOpenLobby(call)} className={`${cls.btnDark} inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px]`}>
                            <Video className="h-3.5 w-3.5" /><span>Join</span>
                          </button>
                        </>
                      ) : isFirst && callPhase === 'live' ? (
                        <>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEE2E2] px-2.5 py-1 text-[11px] font-medium text-[#DC2626]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" /><span>Live</span>
                          </span>
                          <button type="button" onClick={() => onOpenLobby(call)} className="inline-flex items-center gap-1.5 rounded-lg bg-[#DC2626] px-3 py-1.5 text-[12px] font-medium text-white hover:bg-[#B91C1C]">
                            <Video className="h-3.5 w-3.5" /><span>Join now</span>
                          </button>
                        </>
                      ) : isFirst && call.isToday ? (
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#737373]">
                          <Clock className="h-3 w-3" /><span>{call.startsInLabel}</span>
                        </span>
                      ) : (
                        <button type="button" onClick={() => setDetailCall(call)} className={`${cls.btnGhost} px-3 py-1 text-[11px]`}>
                          Details
                        </button>
                      )}

                      <div className="relative">
                        <button type="button" onClick={() => setOpenMenuId((c) => (c === call.id ? null : call.id))} aria-label="More options" className="rounded-lg p-1.5 text-[#737373] hover:bg-[#F3F3F3] hover:text-[#141414]">
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                        {openMenuId === call.id && (
                          <div className="absolute right-0 z-20 mt-1 w-48 rounded-xl border border-[#EAEAEA] bg-white p-1.5 shadow-modal">
                            <button type="button" onClick={() => { setOpenMenuId(null); setDetailCall(call) }} className="block w-full rounded-lg px-3 py-1.5 text-left text-[12px] hover:bg-[#F5F5F5]">
                              View details
                            </button>
                            <button type="button" onClick={() => { setOpenMenuId(null); onCancelCall(call.id); flash(`Cancelled call with ${call.name} · Refund issued`) }} className="block w-full rounded-lg px-3 py-1.5 text-left text-[12px] text-[#DC2626] hover:bg-[#FEF2F2]">
                              Cancel call
                            </button>
                            <div className="my-1 border-t border-[#F2F2F2]" />
                            <button type="button" onClick={() => { setOpenMenuId(null); setConfirmCancelAll(true) }} className="block w-full rounded-lg px-3 py-1.5 text-left text-[12px] font-medium text-[#DC2626] hover:bg-[#FEF2F2]">
                              Cancel all upcoming calls
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>

        {/* Right Summary Column */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className={`${cls.card} p-4`}>
              <p className="text-[11px] text-[#737373]">Needs your response</p>
              <p className="mt-2 text-[22px] font-semibold">{String(requests.length).padStart(2, '0')}</p>
              <p className="mt-1 text-[10px] text-[#8C8C8C]">{fanCount} from fans · {brandCount} from brands</p>
            </div>
            <div className={`${cls.card} p-4`}>
              <p className="text-[11px] text-[#737373]">Upcoming this week</p>
              <p className="mt-2 text-[22px] font-semibold">{String(upcoming.length).padStart(2, '0')}</p>
              <p className="mt-1 text-[10px] text-[#8C8C8C]">{nextCall ? `Next: ${nextCall.dateShort}, ${nextCall.startTime}` : 'None scheduled'}</p>
            </div>
          </div>

          <div className={`${cls.card} p-4`}>
            <p className="text-[11px] text-[#737373]">Earned from calls · Oct</p>
            <p className="mt-1.5 text-[24px] font-semibold">₹{earnedInr.toLocaleString('en-IN')}</p>
            <p className="mt-1 text-[11px] font-medium text-[#16A34A]">+18% vs September</p>
          </div>

          {nextCall && (
            <div className="rounded-2xl bg-[#141416] p-4.5 text-white shadow-card">
              <div className="flex items-center justify-between text-[11px]">
                <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${callPhase === 'live' ? 'bg-[#DC2626]/20 text-[#FCA5A5]' : 'bg-white/10 text-[#D4D4D8]'}`}>
                  {callPhase === 'live' ? 'Live now' : 'Next call'}
                </span>
                <span className="text-[#A1A1AA]">{callPhase === 'live' ? 'Started 2 min ago' : callPhase === 'soon' ? 'in 8 min' : 'in 2h 15m'}</span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/12 text-[12px] font-semibold">{nextCall.initials}</span>
                <div>
                  <p className="text-[14px] font-semibold">{nextCall.name}</p>
                  <p className="text-[11px] text-[#A1A1AA]">{nextCall.dateShort} · {nextCall.startTime} · {nextCall.callType} · {nextCall.durationMin} min</p>
                </div>
              </div>
              {callPhase === 'live' ? (
                <button type="button" onClick={() => onOpenLobby(nextCall)} className="mt-4 w-full rounded-lg bg-[#DC2626] py-2.5 text-[12px] font-semibold text-white hover:bg-[#B91C1C]">Join now</button>
              ) : callPhase === 'soon' ? (
                <button type="button" onClick={() => onOpenLobby(nextCall)} className="mt-4 w-full rounded-lg bg-white py-2.5 text-[12px] font-semibold text-[#141414] hover:bg-[#F3F3F3]">Join call</button>
              ) : (
                <button type="button" disabled className="mt-4 w-full cursor-not-allowed rounded-lg bg-white/10 py-2.5 text-[12px] font-medium text-[#A1A1AA]">Opens at 3:50 PM</button>
              )}
              <p className="mt-2.5 text-[11px] text-[#71717A]">
                {callPhase === 'live' ? `${nextCall.name.split(' ')[0]} is waiting for you.` : callPhase === 'soon' ? `Check your camera and mic in the lobby before ${nextCall.name.split(' ')[0]} joins.` : 'You can join 10 minutes before the call.'}
              </p>
            </div>
          )}

          <div className={`flex items-center justify-between gap-3 ${cls.card} p-4`}>
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F5F4]"><Sparkles className="h-4 w-4" /></span>
              <p className="text-[12px] leading-snug text-[#404040]">
                Your AI agent spoke with <strong className="text-[#141414]">2 brands</strong> — Zomato and Lenskart
              </p>
            </div>
            <button type="button" onClick={() => setShowAi(true)} className="shrink-0 text-[12px] font-semibold hover:underline">View all &gt;</button>
          </div>
        </div>
      </div>

      {/* C23 — Fan Request Side Panel */}
      {selectedReq && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/30">
          <div className="fixed inset-0" onClick={() => setSelectedReq(null)} />
          <aside className="relative z-10 flex h-full w-full max-w-[400px] flex-col justify-between bg-white shadow-2xl">
            <div className="overflow-y-auto p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3F3F3] text-[14px] font-semibold">{selectedReq.initials}</span>
                  <div>
                    <h3 className="text-[16px] font-semibold">{selectedReq.name}</h3>
                    <p className="text-[12px] text-[#737373]">{selectedReq.handle} · {selectedReq.fanSince}</p>
                  </div>
                </div>
                <button type="button" onClick={() => setSelectedReq(null)} aria-label="Close panel" className="rounded-lg p-1 text-[#737373] hover:bg-[#F3F3F3]">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3.5 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#F3F3F3] px-2.5 py-0.5 text-[11px] font-medium text-[#404040]">{selectedReq.historyNote}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-medium text-[#B45309]">
                  <Clock className="h-3 w-3" /><span>{selectedReq.respondIn}</span>
                </span>
              </div>
              <div className="mt-6 space-y-4 border-t border-[#F0F0F0] pt-5 text-[13px]">
                <div className="flex items-start gap-3">
                  {selectedReq.callType === 'Video' ? <Video className="mt-0.5 h-4 w-4 text-[#737373]" /> : <Phone className="mt-0.5 h-4 w-4 text-[#737373]" />}
                  <div><p className="text-[11px] text-[#8C8C8C]">Call</p><p className="font-medium">{selectedReq.callType} call · {selectedReq.durationMin} min</p></div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-4 w-4 text-[#737373]" />
                  <div>
                    <p className="text-[11px] text-[#8C8C8C]">When</p>
                    <p className="font-medium">{selectedReq.dateLabel} · {selectedReq.timeLabel} IST</p>
                    {selectedReq.conflictNote && <p className="mt-0.5 text-[11px] text-[#737373]">{selectedReq.conflictNote}</p>}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CreditCard className="mt-0.5 h-4 w-4 text-[#737373]" />
                  <div>
                    <p className="text-[11px] text-[#8C8C8C]">Payment</p>
                    <p className="font-medium">₹{selectedReq.priceInr.toLocaleString('en-IN')} paid</p>
                    <p className="mt-0.5 text-[11px] text-[#737373]">Held safely until you accept. Refunded to {selectedReq.name.split(' ')[0]} automatically if you decline.</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 rounded-xl bg-[#F5F5F4] p-4">
                <p className="text-[11px] font-medium text-[#737373]">Message from {selectedReq.name.split(' ')[0]}</p>
                <p className="mt-1.5 text-[13px] leading-relaxed">&ldquo;{selectedReq.message}&rdquo;</p>
              </div>
            </div>
            <div className="flex justify-end gap-2.5 border-t border-[#EFEFEF] px-6 py-4">
              <button type="button" onClick={() => openDecline(selectedReq)} className="rounded-lg border border-[#FECACA] px-4 py-2 text-[13px] font-medium text-[#DC2626] hover:bg-[#FEF2F2]">Decline</button>
              <button type="button" onClick={() => acceptReq(selectedReq)} className={`${cls.btnDark} px-5 py-2 text-[13px]`}>Accept</button>
            </div>
          </aside>
        </div>
      )}

      {/* C36 — Decline Request Modal */}
      <Modal open={Boolean(declineTarget)} onClose={() => setDeclineTarget(null)} maxWidth="max-w-[460px]">
        {declineTarget && (
          <>
            <ModalHeader
              title={`Decline ${declineTarget.name.split(' ')[0]}'s request?`}
              subtitle={`${declineTarget.dateLabel} · ${declineTarget.timeLabel} · ${declineTarget.callType} · ${declineTarget.durationMin} min · ₹${declineTarget.priceInr.toLocaleString('en-IN')}`}
              onClose={() => setDeclineTarget(null)}
            />
            <p className="mt-5 text-[12px] font-medium">Reason</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {DECLINE_REASONS.map((r) => (
                <button key={r} type="button" onClick={() => setDeclineReason(r)} className={`rounded-full px-3 py-1.5 text-[11px] font-medium ${declineReason === r ? 'bg-[#171717] text-white' : 'border border-[#E5E5E5] text-[#404040] hover:bg-[#FAFAFA]'}`}>
                  {r}
                </button>
              ))}
            </div>
            <div className="mt-4">
              <label className="text-[12px] font-medium">Message for {declineTarget.name.split(' ')[0]} <span className="font-normal text-[#8C8C8C]">(optional)</span></label>
              <p className="mt-0.5 text-[11px] text-[#737373]">{declineTarget.name.split(' ')[0]} will see this. A short note on why helps.</p>
              <textarea
                rows={3}
                maxLength={300}
                value={declineMsg}
                onChange={(e) => setDeclineMsg(e.target.value)}
                placeholder={`e.g. "So sorry ${declineTarget.name.split(' ')[0]}, I'm travelling that day — would love to chat another time!"`}
                className="mt-2 w-full resize-none rounded-xl border border-[#E5E5E5] p-3 text-[12px] outline-none focus:border-[#141414]"
              />
              <p className="mt-1 text-right text-[10px] text-[#8C8C8C]">{declineMsg.length} / 300</p>
            </div>
            <label className="mt-2 flex cursor-pointer items-start gap-2.5">
              <input type="checkbox" checked={sendLink} onChange={(e) => setSendLink(e.target.checked)} className="mt-0.5 h-4 w-4 rounded accent-[#171717]" />
              <span>
                <span className="block text-[12px] font-medium">Send my booking link so {declineTarget.name.split(' ')[0]} can pick another time</span>
                <span className="block text-[11px] text-[#737373]">They&apos;ll see your open times for the next 30 days.</span>
              </span>
            </label>
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#F5F5F4] px-3.5 py-2.5 text-[11px] text-[#525252]">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#737373]" />
              <span>{declineTarget.name.split(' ')[0]} gets her ₹{declineTarget.priceInr.toLocaleString('en-IN')} back automatically. The slot opens up for others.</span>
            </div>
            <div className="mt-5 flex justify-end gap-2.5">
              <button type="button" onClick={() => setDeclineTarget(null)} className={`${cls.btnGhost} px-4 py-2 text-[12px] text-[#404040]`}>Cancel</button>
              <button type="button" onClick={confirmDecline} className="rounded-lg bg-[#EF4444] px-4 py-2 text-[12px] font-medium text-white hover:bg-[#DC2626]">Decline request</button>
            </div>
          </>
        )}
      </Modal>

      <Modal open={confirmCancelAll} onClose={() => setConfirmCancelAll(false)} maxWidth="max-w-[400px]">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]" />
          <div>
            <h3 className="text-[15px] font-semibold">Cancel all upcoming calls?</h3>
            <p className="mt-1 text-[12px] text-[#737373]">All {upcoming.length} booked callers will receive an automatic refund and your booking link to reschedule.</p>
          </div>
        </div>
        <div className="mt-5 flex justify-end gap-2.5">
          <button type="button" onClick={() => setConfirmCancelAll(false)} className={`${cls.btnGhost} px-4 py-2 text-[12px] text-[#404040]`}>Keep calls</button>
          <button type="button" onClick={() => { onCancelAllCalls(); setConfirmCancelAll(false); flash('All upcoming calls cancelled · Refunds sent automatically') }} className="rounded-lg bg-[#DC2626] px-4 py-2 text-[12px] font-medium text-white hover:bg-[#B91C1C]">
            Cancel all calls
          </button>
        </div>
      </Modal>

      <Modal open={Boolean(detailCall)} onClose={() => setDetailCall(null)} maxWidth="max-w-[380px]">
        {detailCall && (
          <>
            <ModalHeader title={detailCall.name} subtitle={`${detailCall.dateShort} · ${detailCall.timeRange}`} onClose={() => setDetailCall(null)} />
            <div className="mt-4 space-y-2 rounded-xl bg-[#F5F5F4] p-4 text-[12px] text-[#404040]">
              <p><strong>Format:</strong> {detailCall.callType} call · {detailCall.durationMin} min</p>
              <p><strong>Amount:</strong> ₹{detailCall.priceInr.toLocaleString('en-IN')} (Confirmed)</p>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => { onCancelCall(detailCall.id); setDetailCall(null); flash(`Cancelled call with ${detailCall.name}`) }} className="rounded-lg border border-[#FECACA] px-3.5 py-2 text-[12px] font-medium text-[#DC2626] hover:bg-[#FEF2F2]">
                Cancel call
              </button>
              <button type="button" onClick={() => { const t = detailCall; setDetailCall(null); onOpenLobby(t) }} className={`${cls.btnDark} px-4 py-2 text-[12px]`}>
                Open lobby
              </button>
            </div>
          </>
        )}
      </Modal>

      <Modal open={showPast} onClose={() => setShowPast(false)} maxWidth="max-w-[440px]">
        <ModalHeader title="Past calls" onClose={() => setShowPast(false)} />
        <div className="mt-4 divide-y divide-[#F0F0F0]">
          {PAST_CALLS.map((p) => (
            <div key={p.id} className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F3F3] text-[12px] font-semibold">{p.initials}</span>
                <div>
                  <p className="text-[13px] font-semibold">{p.name}</p>
                  <p className="text-[11px] text-[#737373]">{p.date} · {p.callType} · {p.durationMin} min</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[13px] font-semibold">₹{p.priceInr.toLocaleString('en-IN')}</p>
                <p className="text-[10px] font-medium text-[#16A34A]">{p.status}</p>
              </div>
            </div>
          ))}
        </div>
      </Modal>

      <Modal open={showAi} onClose={() => setShowAi(false)} maxWidth="max-w-[460px]">
        <ModalHeader title="AI Brand Call Summaries" onClose={() => setShowAi(false)} />
        <div className="mt-4 space-y-3">
          {AI_BRAND_SUMMARIES.map((b) => (
            <div key={b.id} className="rounded-xl border border-[#EAEAEA] p-4">
              <div className="flex items-center justify-between">
                <p className="text-[14px] font-semibold">{b.brand}</p>
                <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-medium text-[#15803D]">{b.budget}</span>
              </div>
              <p className="mt-0.5 text-[11px] text-[#737373]">{b.contact} · {b.timeline}</p>
              <p className="mt-2 text-[12px] leading-relaxed text-[#404040]">{b.summary}</p>
            </div>
          ))}
        </div>
      </Modal>

      <Toast message={toast} />
    </div>
  )
}
