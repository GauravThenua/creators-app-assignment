import { Image as ImageIcon, Link2, Wallet } from 'lucide-react'
import type { ThemeColor, ThemeFont } from '../../types'
import { cls } from '../ui'

const COLORS: { id: ThemeColor; label: string; hex: string }[] = [
  { id: 'purple', label: 'Purple', hex: '#6E3BF5' },
  { id: 'charcoal', label: 'Charcoal', hex: '#141414' },
  { id: 'orange', label: 'Orange', hex: '#F97316' },
  { id: 'red', label: 'Red', hex: '#EF4444' },
]

const FONTS: ThemeFont[] = ['Geist', 'Figtree', 'DM Sans', 'Urbanist']

interface Props {
  fullName: string
  handle: string
  avatarUrl: string
  themeColor: ThemeColor
  themeFont: ThemeFont
  onChangeColor: (c: ThemeColor) => void
  onChangeFont: (f: ThemeFont) => void
  onFinish: () => void
}

export function WebsiteCustomizer({
  fullName,
  handle,
  avatarUrl,
  themeColor,
  themeFont,
  onChangeColor,
  onChangeFont,
  onFinish,
}: Props) {
  const hex = COLORS.find((c) => c.id === themeColor)?.hex ?? '#6E3BF5'

  return (
    <div className="min-h-screen bg-[#FAFAFA] px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-[1040px]">
        <div className="text-center">
          <h1 className="text-[26px] font-semibold tracking-tight text-[#141414] sm:text-[30px]">
            Here&apos;s your website
          </h1>
          <p className="mt-1.5 text-[14px] text-[#737373]">
            Preview and customize the look — you can always change this later.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.65fr_1fr] lg:items-start">
          {/* Browser Preview */}
          <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-card">
            <div className="flex items-center gap-3 border-b border-[#EFEFEF] bg-[#FBFBFB] px-4 py-2.5">
              <div className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-2.5 w-2.5 rounded-full bg-[#E5E5E5]" />
                ))}
              </div>
              <div className="mx-auto rounded-md bg-white px-4 py-1 text-[11px] font-medium text-[#737373] ring-1 ring-[#EAEAEA]">
                creators.app/{handle}
              </div>
            </div>

            <div className="p-4 sm:p-5" style={{ fontFamily: `'${themeFont}', sans-serif` }}>
              <div className="flex items-center justify-between border-b border-[#F2F2F2] pb-3 text-[11px]">
                <div className="flex gap-4 font-medium">
                  <span className="border-b-2 border-[#141414] pb-1 text-[#141414]">Home</span>
                  <span className="pb-1 text-[#737373]">Exclusives</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#525252]">Log In</span>
                  <span className="rounded-md px-2.5 py-1 font-medium text-white" style={{ backgroundColor: hex }}>
                    Join
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-[195px_1fr]">
                <div>
                  <div className="rounded-xl border border-[#EFEFEF] bg-white p-2.5 shadow-xs">
                    <div className="flex h-28 items-center justify-center rounded-lg bg-gradient-to-br from-[#FDBA74] via-[#F97316] to-[#7C2D12] text-[10px] font-medium text-white/80">
                      CREATOR COVER
                    </div>
                    <div className="-mt-7 flex justify-center">
                      {avatarUrl ? (
                        <img src={avatarUrl} alt={fullName} className="h-14 w-14 rounded-full border-2 border-white object-cover shadow-xs" />
                      ) : (
                        <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-[#141414] text-sm font-semibold text-white">
                          {fullName.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div className="mt-2 text-center">
                      <p className="text-[13px] font-semibold text-[#141414]">{fullName}</p>
                      <p className="mt-1 text-[10px] leading-relaxed text-[#737373]">
                        Yoga teacher &amp; wellness coach · slow living advocate. Sharing weekly habits &amp; 1:1 sessions.
                      </p>
                    </div>
                    <div className="mt-3 flex gap-1.5 text-[10px] font-medium">
                      <span className="flex-1 rounded-md py-1.5 text-center text-white" style={{ backgroundColor: hex }}>
                        Send Enquiry
                      </span>
                      <span className="rounded-md border border-[#E5E5E5] px-2 py-1.5 text-[#525252]">Connect ⌄</span>
                    </div>
                  </div>
                  <div className="mt-3 rounded-xl border border-[#EFEFEF] p-2.5">
                    <p className="text-[10px] font-medium text-[#737373]">Highlights</p>
                    <div className="mt-2 flex gap-2">
                      {['Yoga', 'Recipes', 'Studio', 'Q&A'].map((h) => (
                        <div key={h} className="flex flex-col items-center gap-1">
                          <div className="h-7 w-7 rounded-full bg-[#F3F3F3] ring-1 ring-[#E5E5E5]" />
                          <span className="text-[8px] text-[#737373]">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1.2fr_0.9fr]">
                  <div>
                    <div className="flex gap-1.5 text-[10px]">
                      <span className="rounded-full bg-[#141414] px-2.5 py-1 font-medium text-white">All</span>
                      <span className="rounded-full border border-[#E5E5E5] px-2.5 py-1 text-[#525252]">Members Only</span>
                      <span className="rounded-full border border-[#E5E5E5] px-2.5 py-1 text-[#525252]">Public</span>
                    </div>
                    <div className="mt-2.5 rounded-xl border border-[#EFEFEF] p-2.5">
                      <p className="text-[9px] text-[#8C8C8C]">Pinned · 2d ago</p>
                      <div className="mt-2 grid grid-cols-3 gap-1.5">
                        <div className="col-span-2 row-span-2 flex h-24 items-center justify-center rounded-md bg-[#E5E5E5]">
                          <ImageIcon className="h-4 w-4 text-[#A3A3A3]" />
                        </div>
                        <div className="flex h-[45px] items-center justify-center rounded-md bg-[#E5E5E5]">
                          <ImageIcon className="h-3 w-3 text-[#A3A3A3]" />
                        </div>
                        <div className="flex h-[45px] items-center justify-center rounded-md bg-[#404040] text-[10px] font-semibold text-white">
                          +3
                        </div>
                      </div>
                      <p className="mt-2 text-[10px] font-medium text-[#141414]">
                        Sunday market haul + what&apos;s in my studio bag this week
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div className="rounded-xl p-3 text-white" style={{ background: `linear-gradient(135deg, ${hex}, #1E1B4B)` }}>
                      <span className="inline-block rounded-full bg-white/20 px-2 py-0.5 text-[8px] font-semibold uppercase">
                        Upcoming Event
                      </span>
                      <p className="mt-2 text-[11px] font-semibold">Live Q&amp;A: Building a Slow Morning Routine</p>
                      <span className="mt-2.5 inline-block rounded-md bg-white px-2.5 py-1 text-[9px] font-semibold text-[#141414]">
                        Set Reminder
                      </span>
                    </div>
                    <div className="rounded-xl border border-[#EFEFEF] p-2.5">
                      <p className="text-[10px] font-semibold text-[#141414]">Subscriptions</p>
                      {[
                        { tier: 'Community', price: '₹199' },
                        { tier: 'Inner Circle', price: '₹499' },
                      ].map((t) => (
                        <div key={t.tier} className="mt-2 rounded-lg border border-[#F0F0F0] p-2">
                          <p className="text-[10px] font-medium text-[#525252]">{t.tier}</p>
                          <p className="text-[13px] font-bold text-[#141414]">
                            {t.price} <span className="text-[9px] font-normal text-[#8C8C8C]">/mo</span>
                          </p>
                          <div className="mt-1.5 rounded-md py-1 text-center text-[9px] font-semibold text-white" style={{ backgroundColor: hex }}>
                            Subscribe
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Customizer */}
          <div className="space-y-4">
            <div className={`${cls.card} p-5`}>
              <h2 className="text-[15px] font-semibold text-[#141414]">Make it yours</h2>
              <p className="mt-1 text-[12px] text-[#737373]">Pick a look for your site. You can change this anytime.</p>

              <p className="mt-4 text-[12px] font-medium text-[#141414]">Color</p>
              <div className="mt-2.5 flex items-center gap-4">
                {COLORS.map((c) => {
                  const active = themeColor === c.id
                  return (
                    <button key={c.id} type="button" onClick={() => onChangeColor(c.id)} className="flex flex-col items-center gap-1.5">
                      <span className={`flex h-9 w-9 items-center justify-center rounded-full ${active ? 'ring-2 ring-[#141414] ring-offset-2' : ''}`}>
                        <span className="h-7 w-7 rounded-full" style={{ backgroundColor: c.hex }} />
                      </span>
                      <span className={`text-[11px] ${active ? 'font-medium text-[#141414]' : 'text-[#737373]'}`}>{c.label}</span>
                    </button>
                  )
                })}
              </div>

              <p className="mt-5 text-[12px] font-medium text-[#141414]">Font</p>
              <div className="mt-2 space-y-2">
                {FONTS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => onChangeFont(f)}
                    style={{ fontFamily: `'${f}', sans-serif` }}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] transition ${
                      themeFont === f
                        ? 'border border-[#141414] bg-[#F5F4F0] font-medium text-[#141414]'
                        : 'border border-transparent bg-[#F5F4F0]/70 text-[#404040] hover:bg-[#EFECE6]'
                    }`}
                  >
                    <span className="text-[14px] font-semibold">Aa</span>
                    <span>{f}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className={`${cls.card} p-5`}>
              <ul className="space-y-3 text-[12px] text-[#525252]">
                <li className="flex items-center gap-2.5"><ImageIcon className="h-4 w-4 text-[#737373]" /><span>Post exclusive content for your subscribers</span></li>
                <li className="flex items-center gap-2.5"><Wallet className="h-4 w-4 text-[#737373]" /><span>Sell memberships &amp; one-off unlocks</span></li>
                <li className="flex items-center gap-2.5"><Link2 className="h-4 w-4 text-[#737373]" /><span>Replace every other bio link with this one</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={onFinish} className="rounded-lg bg-[#6E3BF5] px-5 py-2.5 text-[13px] font-medium text-white hover:bg-[#5B28E0]">
            Complete Building the Website
          </button>
          <button type="button" onClick={onFinish} className={`${cls.btnGhost} px-5 py-2.5 text-[13px] text-[#404040]`}>
            Skip to Dashboard
          </button>
        </div>
      </div>
    </div>
  )
}
