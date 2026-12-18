import { useState } from 'react'
import { Mic, MicOff, Video, VideoOff, X } from 'lucide-react'
import { AuthFlow } from './components/auth/AuthFlow'
import { AvailabilityPage } from './components/bookings/AvailabilityPage'
import { BookingsDashboard, type CallPhase } from './components/bookings/BookingsDashboard'
import { BookingsIntro } from './components/bookings/BookingsIntro'
import {
  BookingsShell,
  type CallAlertState,
  type NavSection,
} from './components/bookings/BookingsShell'
import {
  DEFAULT_BOOKING_RULES,
  DEFAULT_PRICING,
  INITIAL_REQUESTS,
  INITIAL_UNAVAILABLE,
  INITIAL_UPCOMING,
  INITIAL_WEEKLY_SCHEDULE,
} from './data/mockBookings'
import type {
  BookingRequest,
  BookingRules,
  CallPricing,
  CreatorProfile,
  UnavailableRange,
  UpcomingCall,
  WeeklySchedule,
} from './types'

type BookingsView = 'intro' | 'dashboard' | 'availability'

export function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [profile, setProfile] = useState<CreatorProfile>({
    firstName: 'Aanya',
    lastName: 'Kapoor',
    username: 'aanya',
    email: 'aanya@example.com',
    avatarUrl: '',
    themeColor: 'purple',
    themeFont: 'Geist',
  })

  const [activeNav, setActiveNav] = useState<NavSection>('Bookings')
  const [bookingsView, setBookingsView] = useState<BookingsView>('intro')
  const [aiEnabled, setAiEnabled] = useState(false)

  const [requests, setRequests] = useState<BookingRequest[]>(INITIAL_REQUESTS)
  const [upcoming, setUpcoming] = useState<UpcomingCall[]>(INITIAL_UPCOMING)
  const [earnedInr, setEarnedInr] = useState(24300)

  const [schedule, setSchedule] = useState<WeeklySchedule>(INITIAL_WEEKLY_SCHEDULE)
  const [unavailable, setUnavailable] = useState<UnavailableRange[]>(INITIAL_UNAVAILABLE)
  const [rules, setRules] = useState<BookingRules>(DEFAULT_BOOKING_RULES)
  const [pricing, setPricing] = useState<CallPricing>(DEFAULT_PRICING)

  const [callPhase, setCallPhase] = useState<CallPhase>('default')
  const [callAlert, setCallAlert] = useState<CallAlertState>('none')

  const [lobbyCall, setLobbyCall] = useState<UpcomingCall | null>(null)
  const [inCall, setInCall] = useState(false)
  const [micOn, setMicOn] = useState(true)
  const [camOn, setCamOn] = useState(true)

  function handleAuthComplete(completed: CreatorProfile) {
    setProfile(completed)
    setIsAuthenticated(true)
    setActiveNav('Bookings')
    setBookingsView('intro')
  }

  function handleAcceptRequest(req: BookingRequest) {
    setRequests((prev) => prev.filter((r) => r.id !== req.id))
    const newCall: UpcomingCall = {
      id: `call-${req.id}`,
      name: req.name,
      initials: req.initials,
      dayTag: req.dateLabel.slice(0, 3).toUpperCase(),
      dayNum: req.dateLabel.match(/\d+/)?.[0] ?? '8',
      dateShort: req.dateLabel,
      timeRange: req.timeLabel,
      startTime: req.timeLabel.split('–')[0].trim(),
      callType: req.callType,
      durationMin: req.durationMin,
      priceInr: req.priceInr,
      startsInLabel: req.dateLabel,
    }
    setUpcoming((prev) => [...prev, newCall])
    setEarnedInr((v) => v + req.priceInr)
  }

  function handleDeclineRequest(req: BookingRequest) {
    setRequests((prev) => prev.filter((r) => r.id !== req.id))
  }

  function handleCancelCall(callId: string) {
    setUpcoming((prev) => prev.filter((c) => c.id !== callId))
  }

  function handleCancelAllCalls() {
    setUpcoming([])
  }

  function handleOpenLobby(call?: UpcomingCall) {
    setCallAlert('none')
    setInCall(false)
    setLobbyCall(call ?? upcoming[0] ?? INITIAL_UPCOMING[0])
  }

  if (!isAuthenticated) {
    return <AuthFlow initialProfile={profile} onComplete={handleAuthComplete} />
  }

  return (
    <>
      <BookingsShell
        profile={profile}
        activeNav={activeNav}
        onSelectNav={(nav) => {
          setActiveNav(nav)
          if (nav === 'Bookings' && bookingsView === 'availability') {
            setBookingsView('dashboard')
          }
        }}
        callAlert={callAlert}
        onDismissAlert={() => setCallAlert('none')}
        onRemindLater={() => setCallAlert('none')}
        onOpenLobby={() => handleOpenLobby()}
        onReplayAuth={() => setIsAuthenticated(false)}
      >
        {activeNav === 'Bookings' ? (
          bookingsView === 'intro' ? (
            <BookingsIntro
              aiEnabled={aiEnabled}
              onEnableAi={() => setAiEnabled((v) => !v)}
              onSetupBookings={() => setBookingsView('availability')}
              onSkipToDashboard={() => setBookingsView('dashboard')}
            />
          ) : bookingsView === 'availability' ? (
            <AvailabilityPage
              username={profile.username}
              schedule={schedule}
              unavailable={unavailable}
              rules={rules}
              pricing={pricing}
              onSaveAll={(data) => {
                setSchedule(data.schedule)
                setUnavailable(data.unavailable)
                setRules(data.rules)
                setPricing(data.pricing)
              }}
              onBack={() => setBookingsView('dashboard')}
            />
          ) : (
            <BookingsDashboard
              requests={requests}
              upcoming={upcoming}
              earnedInr={earnedInr}
              callPhase={callPhase}
              onChangeCallPhase={(phase, alert) => {
                setCallPhase(phase)
                if (alert !== undefined) setCallAlert(alert)
              }}
              onAcceptRequest={handleAcceptRequest}
              onDeclineRequest={handleDeclineRequest}
              onCancelCall={handleCancelCall}
              onCancelAllCalls={handleCancelAllCalls}
              onManageAvailability={() => setBookingsView('availability')}
              onShowIntro={() => setBookingsView('intro')}
              onOpenLobby={(call) => handleOpenLobby(call)}
            />
          )
        ) : (
          /* Clean Skeleton Placeholder Page matching C51 / C51b */
          <div className="mx-auto max-w-[1060px]">
            <h1 className="text-[22px] font-semibold tracking-tight text-[#141414]">
              Good afternoon, {profile.firstName || 'Aanya'}
            </h1>
            <p className="mt-0.5 text-[13px] text-[#737373]">
              Here&apos;s what&apos;s happening with your page today.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="rounded-2xl border border-[#EAEAEA] bg-white p-5 shadow-card"
                >
                  <div className="h-2.5 w-16 rounded-full bg-[#E5E2DC]" />
                  <div className="mt-3 h-4 w-12 rounded-md bg-[#EAE8E3]" />
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
              {[1, 2].map((n) => (
                <div
                  key={n}
                  className="h-64 rounded-2xl border border-[#EAEAEA] bg-white p-6 shadow-card"
                >
                  <div className="h-3 w-48 rounded-full bg-[#D9D6CE]" />
                  <div className="mt-4 space-y-3">
                    <div className="h-2.5 w-full rounded-full bg-[#EAE8E3]" />
                    <div className="h-2.5 w-5/6 rounded-full bg-[#EAE8E3]" />
                    <div className="h-2.5 w-4/5 rounded-full bg-[#EAE8E3]" />
                    <div className="h-2.5 w-2/3 rounded-full bg-[#EAE8E3]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </BookingsShell>

      {/* Call Lobby Modal */}
      {lobbyCall && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[420px] rounded-2xl bg-[#141416] p-6 text-white shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA]">
                  {inCall ? 'Live Session' : 'Call Lobby'}
                </p>
                <h3 className="mt-1 text-[17px] font-semibold">
                  {lobbyCall.callType} call with {lobbyCall.name}
                </h3>
                <p className="mt-0.5 text-[12px] text-[#A1A1AA]">
                  {inCall ? 'Connected · 00:01' : `${lobbyCall.dateShort} · ${lobbyCall.timeRange}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => { setInCall(false); setLobbyCall(null) }}
                className="rounded-lg p-1 text-[#A1A1AA] hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex h-44 flex-col items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/12 text-[18px] font-semibold">
                {profile.firstName?.[0] ?? 'A'}
                {profile.lastName?.[0] ?? 'K'}
              </div>
              <p className="mt-3 text-[12px] text-[#A1A1AA]">
                {inCall ? `${lobbyCall.name.split(' ')[0]} is in the call` : `${camOn ? 'Camera ready' : 'Camera is off'} · ${micOn ? 'Mic ready' : 'Mic muted'}`}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setMicOn((v) => !v)}
                className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
                  micOn ? 'bg-white/12 text-white' : 'bg-[#EF4444] text-white'
                }`}
                aria-label="Toggle microphone"
              >
                {micOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => setCamOn((v) => !v)}
                className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
                  camOn ? 'bg-white/12 text-white' : 'bg-[#EF4444] text-white'
                }`}
                aria-label="Toggle camera"
              >
                {camOn ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
              </button>
            </div>

            <button
              type="button"
              onClick={() => (inCall ? (setInCall(false), setLobbyCall(null)) : setInCall(true))}
              className={`mt-5 w-full rounded-lg py-2.5 text-[13px] font-semibold transition ${
                inCall ? 'bg-[#DC2626] text-white hover:bg-[#B91C1C]' : 'bg-white text-[#141414] hover:bg-[#F3F3F3]'
              }`}
            >
              {inCall ? 'End call' : 'Join call now'}
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default App
