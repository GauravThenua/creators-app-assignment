import React, { useState } from 'react'
import {
  BarChart3,
  BookOpen,
  Calendar,
  ChevronRight,
  ChevronsUpDown,
  Handshake,
  Home,
  LogOut,
  Menu,
  MessageSquare,
  Send,
  Video,
  Wallet,
  X,
  Zap,
} from 'lucide-react'
import type { CreatorProfile } from '../../types'

export type NavSection =
  | 'Home'
  | 'Bookings'
  | 'Messages'
  | 'Analytics'
  | 'Brands & Work'
  | 'DM Automation'
  | 'Scheduling Posts'
  | 'Wallet & Earnings'
  | 'Learn & Earn'

export type CallAlertState = 'none' | 'soon' | 'live'

interface BookingsShellProps {
  profile: CreatorProfile
  activeNav: NavSection
  onSelectNav: (nav: NavSection) => void
  callAlert: CallAlertState
  onDismissAlert: () => void
  onOpenLobby: () => void
  onRemindLater: () => void
  onReplayAuth: () => void
  children: React.ReactNode
}

const NAV_GROUPS: {
  label: string
  items: { id: NavSection; icon: React.ComponentType<{ className?: string }>; badge?: number }[]
}[] = [
  {
    label: 'OVERVIEW',
    items: [
      { id: 'Home', icon: Home },
      { id: 'Bookings', icon: Calendar },
      { id: 'Messages', icon: MessageSquare },
      { id: 'Analytics', icon: BarChart3 },
    ],
  },
  {
    label: 'MAIN',
    items: [
      { id: 'Brands & Work', icon: Handshake, badge: 3 },
      { id: 'DM Automation', icon: Zap },
      { id: 'Scheduling Posts', icon: Send },
    ],
  },
  {
    label: 'MORE',
    items: [
      { id: 'Wallet & Earnings', icon: Wallet },
      { id: 'Learn & Earn', icon: BookOpen },
    ],
  },
]

export function BookingsShell({
  profile,
  activeNav,
  onSelectNav,
  callAlert,
  onDismissAlert,
  onOpenLobby,
  onRemindLater,
  onReplayAuth,
  children,
}: BookingsShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const initials =
    `${profile.firstName?.[0] ?? 'A'}${profile.lastName?.[0] ?? 'K'}`.toUpperCase()
  const fullName = `${profile.firstName} ${profile.lastName}`.trim() || 'Aanya Kapoor'

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#FAFAFA] px-3.5 py-4">
      <div>
        {/* Brand */}
        <div className="flex items-center justify-between px-1.5">
          <div className="flex items-center gap-2">
            <span className="h-5 w-5 rounded-md bg-[#141414]" />
            <span className="text-[14px] font-semibold tracking-tight text-[#141414]">
              Creators.app
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-md p-1 text-[#737373] hover:bg-[#EFEFEF] lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Your Website */}
        <div className="mt-5">
          <p className="px-1.5 text-[10px] font-semibold tracking-wider text-[#8C8C8C]">
            YOUR WEBSITE
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectNav('Home')
              setMobileOpen(false)
            }}
            className="mt-2 flex w-full items-center justify-between rounded-xl border border-[#EAEAEA] bg-white px-2.5 py-2 text-left shadow-xs transition hover:border-[#D4D4D4]"
          >
            <span className="flex min-w-0 items-center gap-2">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={fullName}
                  className="h-6 w-6 shrink-0 rounded-full object-cover"
                />
              ) : (
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#171717] text-[10px] font-semibold text-white">
                  {initials}
                </span>
              )}
              <span className="truncate text-[12px] font-medium text-[#141414]">
                creators.app/{profile.username || 'aanya'}
              </span>
            </span>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#8C8C8C]" />
          </button>
        </div>

        {/* Navigation Groups */}
        <nav className="mt-5 space-y-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <p className="px-2 text-[10px] font-semibold tracking-wider text-[#8C8C8C]">
                {group.label}
              </p>
              <ul className="mt-1.5 space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon
                  const isActive = activeNav === item.id
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectNav(item.id)
                          setMobileOpen(false)
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-[13px] transition ${
                          isActive
                            ? 'bg-white font-medium text-[#141414] shadow-xs ring-1 ring-[#EAEAEA]'
                            : 'text-[#525252] hover:bg-[#F0EFEA] hover:text-[#141414]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon
                            className={`h-4 w-4 ${
                              isActive ? 'text-[#141414]' : 'text-[#737373]'
                            }`}
                          />
                          <span>{item.id}</span>
                        </span>
                        {item.badge && (
                          <span className="flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[#EF4444] px-1 text-[10px] font-semibold text-white">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom User Card */}
      <div className="relative pt-4">
        {userMenuOpen && (
          <div className="mb-2 rounded-xl border border-[#EAEAEA] bg-white p-1.5 shadow-modal">
            <button
              type="button"
              onClick={() => {
                setUserMenuOpen(false)
                onReplayAuth()
              }}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[12px] font-medium text-[#525252] hover:bg-[#F5F5F5] hover:text-[#141414]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign out / Login flow</span>
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => setUserMenuOpen((o) => !o)}
          className="flex w-full items-center justify-between rounded-xl border border-[#EAEAEA] bg-white px-2.5 py-2 text-left shadow-xs hover:border-[#D4D4D4]"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#171717] text-[10px] font-semibold text-white">
              {initials}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[12px] font-semibold text-[#141414]">
                {fullName}
              </span>
              <span className="block truncate text-[10px] text-[#737373]">
                {profile.email || 'aanya@example.com'}
              </span>
            </span>
          </span>
          <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 text-[#8C8C8C]" />
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-white">
      {/* Desktop Sidebar */}
      <aside className="hidden w-[232px] shrink-0 border-r border-[#EAEAEA] lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">{sidebarContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/30"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-[250px] max-w-[82vw] border-r border-[#EAEAEA] bg-[#FAFAFA] shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="relative flex min-w-0 flex-1 flex-col">
        {/* Mobile Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#EAEAEA] bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="rounded-lg border border-[#EAEAEA] p-1.5 text-[#141414]"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
            <div className="flex items-center gap-2">
              <span className="h-4.5 w-4.5 rounded bg-[#141414]" />
              <span className="text-[14px] font-semibold text-[#141414]">Creators.app</span>
            </div>
          </div>
          <span className="rounded-full bg-[#F5F4F0] px-2.5 py-1 text-[11px] font-medium text-[#525252]">
            {activeNav}
          </span>
        </header>

        {/* Global Call Notifications (C51 & C51b) */}
        {callAlert !== 'none' && (
          <div className="fixed top-4 right-4 z-40 w-[calc(100%-2rem)] max-w-[320px] rounded-2xl border border-[#EAEAEA] bg-white p-4 shadow-modal sm:top-16 sm:right-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F3F3F3] text-[12px] font-semibold text-[#141414]">
                  K
                </span>
                <div>
                  <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        callAlert === 'live' ? 'bg-[#EF4444]' : 'bg-[#22C55E]'
                      }`}
                    />
                    <span className={callAlert === 'live' ? 'text-[#EF4444]' : 'text-[#737373]'}>
                      {callAlert === 'live' ? 'Live Now' : 'Starts in 10 Min'}
                    </span>
                  </p>
                  <p className="mt-1 text-[13px] font-semibold leading-snug text-[#141414]">
                    {callAlert === 'live'
                      ? 'Kabir is waiting — your call has started'
                      : 'Your call with Kabir is coming up'}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#737373]">
                    Kabir Singh · Video · 30 min
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onDismissAlert}
                aria-label="Close notification"
                className="text-[#8C8C8C] hover:text-[#141414]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={callAlert === 'live' ? onDismissAlert : onRemindLater}
                className="rounded-lg border border-[#E5E5E5] bg-white px-3 py-1.5 text-[12px] font-medium text-[#404040] hover:bg-[#FAFAFA]"
              >
                {callAlert === 'live' ? 'Dismiss' : 'Remind me in 5 min'}
              </button>
              <button
                type="button"
                onClick={onOpenLobby}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-medium text-white ${
                  callAlert === 'live'
                    ? 'bg-[#DC2626] hover:bg-[#B91C1C]'
                    : 'bg-[#171717] hover:bg-black'
                }`}
              >
                <Video className="h-3.5 w-3.5" />
                <span>{callAlert === 'live' ? 'Join now' : 'Open lobby'}</span>
              </button>
            </div>
          </div>
        )}

        <main className="flex-1 px-4 py-6 sm:px-8 sm:py-7">{children}</main>
      </div>
    </div>
  )
}
