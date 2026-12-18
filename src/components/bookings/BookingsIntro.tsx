import { ArrowUpRight, SlidersHorizontal } from 'lucide-react'

interface BookingsIntroProps {
  onSetupBookings: () => void
  onSkipToDashboard: () => void
  onEnableAi?: () => void
  aiEnabled: boolean
}

export function BookingsIntro({
  onSetupBookings,
  onSkipToDashboard,
  onEnableAi,
  aiEnabled,
}: BookingsIntroProps) {
  const doneCount = aiEnabled ? 1 : 0

  return (
    <div className="mx-auto max-w-[960px]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight text-[#141414]">Bookings</h1>
          <p className="mt-0.5 text-[13px] text-[#737373]">
            Get booked for 1:1 calls by fans and brands.
          </p>
        </div>
        <button
          type="button"
          onClick={onSkipToDashboard}
          className="text-[12px] font-medium text-[#525252] underline-offset-4 hover:text-[#141414] hover:underline"
        >
          View active dashboard →
        </button>
      </div>

      {/* Hero Banner */}
      <div className="relative mt-6 overflow-hidden rounded-2xl bg-[#141416] px-6 py-7 text-white sm:px-9 sm:py-9">
        {/* Subtle concentric rings */}
        <div className="pointer-events-none absolute top-1/2 right-8 hidden -translate-y-1/2 sm:block">
          <div className="flex h-64 w-64 items-center justify-center rounded-full border border-white/[0.06]">
            <div className="flex h-44 w-44 items-center justify-center rounded-full border border-white/[0.07]">
              <div className="h-24 w-24 rounded-full border border-white/[0.08]" />
            </div>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.25fr_0.95fr]">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9CA3AF]">
              Bookings · 1:1 Calls
            </p>
            <h2 className="mt-3 max-w-[360px] text-[26px] font-semibold leading-[1.15] tracking-tight sm:text-[32px]">
              Get paid for your time, and let brands come to you
            </h2>
            <p className="mt-3 max-w-[380px] text-[13px] leading-relaxed text-[#A1A1AA]">
              Fans book paid video or voice calls with you. Brands book calls to talk collabs. You
              set the hours and prices — and approve every request.
            </p>

            <button
              type="button"
              onClick={onSetupBookings}
              className="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2.5 text-[13px] font-medium text-[#141414] transition hover:bg-[#F3F3F3]"
            >
              <span>Set up bookings</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <p className="mt-4 text-[11px] text-[#71717A]">
              Takes about 3 minutes. Nothing goes live until you share your link.
            </p>
          </div>

          {/* Tilted Floating Preview Card */}
          <div className="flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[260px] rotate-2 rounded-2xl bg-white p-4 text-[#141414] shadow-2xl">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F3F3F3] text-[11px] font-semibold">
                    P
                  </span>
                  <div>
                    <p className="text-[12px] font-semibold">Priya Sharma</p>
                    <p className="text-[10px] text-[#737373]">Video · 30 min · Thu 4:00 PM</p>
                  </div>
                </div>
                <span className="text-[12px] font-semibold">₹1,500</span>
              </div>

              <div className="mt-3.5 grid grid-cols-2 gap-2">
                <span className="rounded-lg border border-[#E5E5E5] py-1.5 text-center text-[11px] font-medium text-[#525252]">
                  Decline
                </span>
                <span className="rounded-lg bg-[#171717] py-1.5 text-center text-[11px] font-medium text-white">
                  Accept
                </span>
              </div>
            </div>

            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#141414] shadow-lg">
              <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
              <span>Nike wants a collab call</span>
            </div>
          </div>
        </div>
      </div>

      {/* Get Started Checklist */}
      <div className="mt-6 rounded-2xl border border-[#EAEAEA] bg-white p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F2F2F2] pb-3.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#525252]">
            Get Started · 2 Steps + 1 Optional
          </p>
          <div className="flex items-center gap-2.5">
            <div className="flex gap-1">
              <span className="h-1.5 w-6 rounded-full bg-[#EAEAEA]" />
              <span
                className={`h-1.5 w-6 rounded-full ${
                  aiEnabled ? 'bg-[#171717]' : 'bg-[#EAEAEA]'
                }`}
              />
            </div>
            <span className="text-[11px] font-medium text-[#737373]">{doneCount} of 2 done</span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 divide-y divide-[#F2F2F2] md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="pb-4 md:pr-6 md:pb-0">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#F3F3F3] text-[11px] font-semibold text-[#525252]">
              1
            </span>
            <h3 className="mt-3 text-[14px] font-semibold text-[#141414]">
              Set your hours &amp; prices
            </h3>
            <p className="mt-1 text-[12px] leading-relaxed text-[#737373]">
              Pick when people can book you and what each call costs — all on one page.
            </p>
            <button
              type="button"
              onClick={onSetupBookings}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#171717] px-3.5 py-2 text-[12px] font-medium text-white transition hover:bg-black"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Set hours &amp; prices</span>
            </button>
          </div>

          <div className="pt-4 md:pt-0 md:pl-6">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#F3F3F3] text-[11px] font-semibold text-[#525252]">
              2
            </span>
            <div className="mt-3 flex items-center gap-2">
              <h3 className="text-[14px] font-semibold text-[#141414]">Let AI take brand calls</h3>
              <span className="rounded bg-[#F3F3F3] px-2 py-0.5 text-[10px] font-medium text-[#737373]">
                Optional
              </span>
            </div>
            <p className="mt-1 text-[12px] leading-relaxed text-[#737373]">
              Your AI agent talks in your voice, finds out budget and timeline, and sends you a
              summary.
            </p>
            {onEnableAi && (
              <button
                type="button"
                onClick={onEnableAi}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2 text-[12px] font-medium text-[#141414] transition hover:bg-[#FAFAFA]"
              >
                <span>{aiEnabled ? 'AI agent enabled ✓' : 'Enable AI agent'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
