import React, { useEffect, useRef, useState } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  ChevronDown,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Mail,
  Plus,
  Smartphone,
  User,
} from 'lucide-react'
import type { CreatorProfile, ThemeColor, ThemeFont } from '../../types'
import { cls, FieldError } from '../ui'
import { WebsiteCustomizer } from './WebsiteCustomizer'

type AuthStep =
  | 'landing'
  | 'entry'
  | 'password-existing'
  | 'password-new'
  | 'forgot-request'
  | 'forgot-sent'
  | 'otp'
  | 'profile'
  | 'crop-photo'
  | 'upload-failed'
  | 'customize'

interface AuthFlowProps {
  initialProfile: CreatorProfile
  onComplete: (profile: CreatorProfile) => void
}

const TAKEN_USERNAMES = ['taken', 'admin', 'creator', 'maya']
const USERNAME_SUGGESTIONS = ['aanya.kapoor', 'aanya_k', 'itsaanya']
const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
const isStrongPw = (v: string) => v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v) && /[^A-Za-z0-9]/.test(v)

function EmailPill({ email, onEdit }: { email: string; onEdit: () => void }) {
  return (
    <div className="mt-4 flex items-center justify-between rounded-lg bg-[#F2F0EB] px-3.5 py-2.5 text-[13px]">
      <span className="truncate text-[#404040]">{email}</span>
      <button type="button" onClick={onEdit} className="ml-3 shrink-0 font-semibold text-[#141414] hover:underline">
        Edit
      </button>
    </div>
  )
}

function PasswordInput({
  value,
  onChange,
  placeholder,
  hasError,
}: {
  value: string
  onChange: (v: string) => void
  placeholder: string
  hasError: boolean
}) {
  const [show, setShow] = useState(false)
  return (
    <div className="relative mt-4">
      <input
        type={show ? 'text' : 'password'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`${cls.input} pr-10 ${hasError ? 'border-[#EF4444]' : 'border-[#E5E5E5] focus:border-[#141414]'}`}
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label="Toggle password visibility"
        className="absolute top-1/2 right-3 -translate-y-1/2 text-[#737373] hover:text-[#141414]"
      >
        {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  )
}

export function AuthFlow({ initialProfile, onComplete }: AuthFlowProps) {
  const [step, setStep] = useState<AuthStep>('landing')
  const [entryMode, setEntryMode] = useState<'email' | 'phone'>('email')
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const [phone, setPhone] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [password, setPassword] = useState('')
  const [passwordError, setPasswordError] = useState('')

  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', ''])
  const [otpError, setOtpError] = useState('')
  const [resendSec, setResendSec] = useState(30)
  const otpRefs = useRef<(HTMLInputElement | null)[]>([])

  const [firstName, setFirstName] = useState(initialProfile.firstName)
  const [lastName, setLastName] = useState(initialProfile.lastName)
  const [username, setUsername] = useState(initialProfile.username)
  const [avatarUrl, setAvatarUrl] = useState(initialProfile.avatarUrl)
  const [pendingPhoto, setPendingPhoto] = useState('')
  const [cropZoom, setCropZoom] = useState(1.15)
  const [photoError, setPhotoError] = useState('')
  const [usernameError, setUsernameError] = useState('')
  const fileRef = useRef<HTMLInputElement | null>(null)

  const [themeColor, setThemeColor] = useState<ThemeColor>(initialProfile.themeColor)
  const [themeFont, setThemeFont] = useState<ThemeFont>(initialProfile.themeFont)
  const [resendBanner, setResendBanner] = useState(false)

  useEffect(() => {
    if (step !== 'otp' || resendSec <= 0) return
    const t = window.setInterval(() => setResendSec((s) => (s > 0 ? s - 1 : 0)), 1000)
    return () => window.clearInterval(t)
  }, [step, resendSec])

  const displayEmail = email.trim() || 'aanya@example.com'
  const displayPhone = phone.trim() || '+91 98765 43210'
  const cleanHandle = username.trim().toLowerCase() || 'username'

  function finish() {
    onComplete({
      firstName: firstName.trim() || 'Aanya',
      lastName: lastName.trim() || 'Kapoor',
      username: username.trim().toLowerCase() || 'aanya',
      email: displayEmail,
      phone: phone.trim() || undefined,
      avatarUrl,
      themeColor,
      themeFont,
    })
  }

  function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!isValidEmail(email)) return setEmailError('Please enter a valid email address.')
    setEmailError('')
    setPassword('')
    setPasswordError('')
    const lower = email.trim().toLowerCase()
    setStep(lower === 'aanya@example.com' || lower.includes('existing') ? 'password-existing' : 'password-new')
  }

  function handlePhoneSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (phone.replace(/\D/g, '').length < 10) return setPhoneError('Please enter a valid mobile number.')
    setPhoneError('')
    setOtpDigits(['', '', '', '', '', ''])
    setOtpError('')
    setResendSec(30)
    setStep('otp')
  }

  function handleOtpChange(idx: number, raw: string) {
    const clean = raw.replace(/\D/g, '')
    const next = [...otpDigits]
    if (!clean) {
      next[idx] = ''
      setOtpDigits(next)
      return setOtpError('')
    }
    clean.slice(0, 6).split('').forEach((c, i) => { if (idx + i < 6) next[idx + i] = c })
    setOtpDigits(next)
    setOtpError('')
    otpRefs.current[Math.min(idx + clean.length, 5)]?.focus()
  }

  function handlePhotoSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (file.size > 5 * 1024 * 1024) return setPhotoError('This file is too large. Please use a PNG or JPG under 5MB.')
    if (!['image/png', 'image/jpeg', 'image/jpg', 'image/webp'].includes(file.type)) return setPhotoError('Please choose a PNG or JPG image.')
    setPhotoError('')
    if (file.name.toLowerCase().includes('fail')) return setStep('upload-failed')
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPendingPhoto(reader.result)
        setCropZoom(1.1)
        setStep('crop-photo')
      }
    }
    reader.readAsDataURL(file)
  }

  function saveCroppedPhoto() {
    const img = new Image()
    img.onload = () => {
      const size = 320
      const canvas = document.createElement('canvas')
      canvas.width = size
      canvas.height = size
      const ctx = canvas.getContext('2d')
      if (ctx) {
        const cropDim = Math.min(img.width, img.height) / cropZoom
        ctx.drawImage(img, (img.width - cropDim) / 2, (img.height - cropDim) / 2, cropDim, cropDim, 0, 0, size, size)
        setAvatarUrl(canvas.toDataURL('image/jpeg', 0.9))
      } else {
        setAvatarUrl(pendingPhoto)
      }
      setPhotoError('')
      setStep('profile')
    }
    img.src = pendingPhoto
  }

  if (step === 'customize') {
    return (
      <WebsiteCustomizer
        fullName={`${firstName.trim() || 'Aanya'} ${lastName.trim() || 'Kapoor'}`}
        handle={cleanHandle}
        avatarUrl={avatarUrl}
        themeColor={themeColor}
        themeFont={themeFont}
        onChangeColor={setThemeColor}
        onChangeFont={setThemeFont}
        onFinish={finish}
      />
    )
  }

  return (
    <div className="relative min-h-screen bg-white">
      {/* Lo-Fi Dummy Landing Page */}
      <div className={step !== 'landing' ? 'pointer-events-none select-none opacity-45 blur-[2px] transition' : 'transition'}>
        <header className="mx-auto flex max-w-[1160px] items-center justify-between px-4 py-4 sm:px-8">
          <div className="h-6 w-24 rounded bg-[#D4D4D4]" />
          <nav className="hidden gap-7 text-[13px] text-[#737373] md:flex">
            {['Nav 1', 'Nav 2', 'Nav 3', 'Nav 4'].map((n) => <span key={n}>{n}</span>)}
          </nav>
          <div className="flex items-center gap-3 sm:gap-4">
            <button type="button" onClick={() => setStep('entry')} className="text-[13px] font-medium text-[#141414] hover:text-[#525252]">
              Sign In
            </button>
            <button type="button" onClick={() => setStep('entry')} className="rounded-md bg-[#262626] px-3.5 py-2 text-[12px] font-medium text-white hover:bg-[#141414]">
              Join as a Creator
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-[920px] px-4 pt-14 pb-16 text-center sm:px-8 sm:pt-20">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8C8C8C]">Placeholder Eyebrow Text</p>
          <h1 className="mx-auto mt-3 max-w-[520px] text-[34px] font-bold leading-[1.12] tracking-tight text-[#262626] sm:text-[44px]">
            Lo-Fi Dummy Headline Goes Here
          </h1>
          <p className="mx-auto mt-4 max-w-[440px] text-[13px] leading-relaxed text-[#737373]">
            Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content is finalized.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button type="button" onClick={() => setStep('entry')} className="rounded-md bg-[#262626] px-5 py-2.5 text-[12px] font-medium text-white hover:bg-[#141414]">
              Get Started
            </button>
            <button type="button" onClick={() => setStep('entry')} className={`${cls.btnGhost} px-5 py-2.5 text-[12px] text-[#525252]`}>
              Learn More
            </button>
          </div>
          <div className="mx-auto mt-12 flex h-[280px] max-w-[680px] items-center justify-center rounded-sm bg-[#D9D9D9] text-[11px] font-medium uppercase tracking-widest text-[#737373] sm:h-[340px]">
            Image Placeholder
          </div>
        </main>
      </div>

      {/* Auth Modal Overlay */}
      {step !== 'landing' && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/15 p-4">
          {step === 'entry' && (
            <div className={`${cls.modalCard} max-w-[400px] sm:p-8`}>
              <div className="mx-auto h-12 w-12 rounded-full border border-[#EAEAEA] bg-[radial-gradient(#d4d4d4_1px,transparent_1px)] [background-size:6px_6px]" />
              <div className="mt-4 text-center">
                <h2 className="text-[18px] font-semibold text-[#141414]">Welcome to Creators.app</h2>
                <p className="mt-1 text-[13px] text-[#737373]">Please sign in or sign up below.</p>
              </div>

              {entryMode === 'email' ? (
                <form onSubmit={handleEmailSubmit} className="mt-6">
                  <div className="flex items-center justify-between text-[12px]">
                    <label htmlFor="auth-email" className="font-medium text-[#141414]">Email</label>
                    <button type="button" onClick={() => { setEntryMode('phone'); setEmailError('') }} className="inline-flex items-center gap-1.5 font-medium text-[#525252] hover:text-[#141414]">
                      <Smartphone className="h-3.5 w-3.5" /><span>Use Mobile Number</span>
                    </button>
                  </div>
                  <input
                    id="auth-email"
                    type="text"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); if (emailError) setEmailError('') }}
                    placeholder="you@email.com"
                    className={`${cls.input} mt-2 ${emailError ? 'border-[#EF4444]' : 'border-[#E5E5E5] focus:border-[#141414]'}`}
                  />
                  <FieldError message={emailError} />
                  <button type="submit" disabled={!email.trim()} className={`${cls.btnDark} mt-3 w-full py-2.5 text-[13px]`}>
                    Continue with Email
                  </button>
                  <div className="my-5 border-t border-[#EFEFEF]" />
                  <div className="space-y-2.5">
                    {['Google', 'Apple'].map((provider) => (
                      <button
                        key={provider}
                        type="button"
                        onClick={() => { setEmail('aanya@example.com'); setStep('profile') }}
                        className={`${cls.btnGhost} flex w-full items-center justify-center gap-2.5 py-2.5 text-[13px]`}
                      >
                        {provider === 'Google' ? (
                          <span className="text-[14px] font-bold text-[#4285F4]">G</span>
                        ) : (
                          <span className="text-[14px]"></span>
                        )}
                        <span>Sign in with {provider}</span>
                      </button>
                    ))}
                  </div>
                </form>
              ) : (
                <form onSubmit={handlePhoneSubmit} className="mt-6">
                  <div className="flex items-center justify-between text-[12px]">
                    <label htmlFor="auth-phone" className="font-medium text-[#141414]">Mobile number</label>
                    <button type="button" onClick={() => { setEntryMode('email'); setPhoneError('') }} className="inline-flex items-center gap-1.5 font-medium text-[#525252] hover:text-[#141414]">
                      <Mail className="h-3.5 w-3.5" /><span>Use Email</span>
                    </button>
                  </div>
                  <input
                    id="auth-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => { setPhone(e.target.value); if (phoneError) setPhoneError('') }}
                    placeholder="+91 00000 00000"
                    className={`${cls.input} mt-2 ${phoneError ? 'border-[#EF4444]' : 'border-[#E5E5E5] focus:border-[#141414]'}`}
                  />
                  <FieldError message={phoneError} />
                  <button type="submit" disabled={!phone.trim()} className={`${cls.btnDark} mt-3 w-full py-2.5 text-[13px]`}>
                    Send Code
                  </button>
                </form>
              )}
            </div>
          )}

          {step === 'password-existing' && (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (password === 'wrong') return setPasswordError('Incorrect password. Try again or reset it.')
                setPasswordError('')
                setStep('profile')
              }}
              className={`${cls.modalCard} max-w-[400px] sm:p-8`}
            >
              <button type="button" onClick={() => setStep('entry')} aria-label="Back" className="text-[#737373] hover:text-[#141414]">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <EmailPill email={displayEmail} onEdit={() => setStep('entry')} />
              <h2 className="mt-5 text-[17px] font-semibold text-[#141414]">Enter your password</h2>
              <p className="mt-1 text-[12px] text-[#737373]">Welcome back! Enter your password to continue.</p>
              <PasswordInput value={password} onChange={(v) => { setPassword(v); if (passwordError) setPasswordError('') }} placeholder="Enter your password" hasError={Boolean(passwordError)} />
              <FieldError message={passwordError} />
              <div className="mt-2.5 flex justify-end">
                <button type="button" onClick={() => { setResendBanner(false); setStep('forgot-request') }} className="text-[12px] font-semibold text-[#141414] hover:underline">
                  Forgot password?
                </button>
              </div>
              <button type="submit" disabled={!password} className={`${cls.btnDark} mt-4 w-full py-2.5 text-[13px]`}>Log In</button>
            </form>
          )}

          {step === 'password-new' && (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (!isStrongPw(password)) return setPasswordError('Password must be 8+ characters and include a letter, a number, and a symbol.')
                setPasswordError('')
                setStep('profile')
              }}
              className={`${cls.modalCard} max-w-[400px] sm:p-8`}
            >
              <button type="button" onClick={() => setStep('entry')} aria-label="Back" className="text-[#737373] hover:text-[#141414]">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <EmailPill email={displayEmail} onEdit={() => setStep('entry')} />
              <h2 className="mt-5 text-[17px] font-semibold text-[#141414]">Create a password</h2>
              <p className="mt-1 text-[12px] text-[#737373]">You&apos;re creating a new Creators.app account.</p>
              <PasswordInput value={password} onChange={(v) => { setPassword(v); if (passwordError) setPasswordError('') }} placeholder="Create a password" hasError={Boolean(passwordError)} />
              {passwordError ? (
                <FieldError message={passwordError} />
              ) : (
                <p className="mt-2 text-[11px] text-[#737373]">Use 8+ characters with a mix of letters, numbers &amp; symbols.</p>
              )}
              <button type="submit" disabled={!password || Boolean(passwordError)} className={`${cls.btnDark} mt-4 w-full py-2.5 text-[13px]`}>
                Create Account
              </button>
            </form>
          )}

          {(step === 'forgot-request' || step === 'forgot-sent') && (
            <div className={`${cls.modalCard} max-w-[400px] sm:p-8`}>
              <button type="button" onClick={() => setStep(step === 'forgot-request' ? 'password-existing' : 'forgot-request')} aria-label="Back" className="text-[#737373] hover:text-[#141414]">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <EmailPill email={displayEmail} onEdit={() => setStep('entry')} />
              <h2 className="mt-5 text-[17px] font-semibold text-[#141414]">
                {step === 'forgot-request' ? 'Reset your password' : 'Check your inbox'}
              </h2>
              <p className="mt-1 text-[12px] text-[#737373]">
                {step === 'forgot-request'
                  ? "We'll send a reset link to the email above."
                  : `We've sent a password reset link to ${displayEmail}.`}
              </p>
              <button
                type="button"
                onClick={() => setStep(step === 'forgot-request' ? 'forgot-sent' : 'password-existing')}
                className={`${cls.btnDark} mt-5 w-full py-2.5 text-[13px]`}
              >
                {step === 'forgot-request' ? 'Send Reset Link' : 'Back to Log In'}
              </button>
              {step === 'forgot-sent' && (
                <>
                  <p className="mt-4 text-center text-[12px] text-[#737373]">
                    Didn&apos;t get it?{' '}
                    <button type="button" onClick={() => setResendBanner(true)} className="font-semibold text-[#141414] hover:underline">
                      Resend link
                    </button>
                  </p>
                  {resendBanner && <p className="mt-2 text-center text-[11px] font-medium text-[#16A34A]">Reset link sent again.</p>}
                </>
              )}
            </div>
          )}

          {step === 'otp' && (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (otpDigits.join('') === '000000') return setOtpError("That code didn't match. Try again.")
                setOtpError('')
                setStep('profile')
              }}
              className={`${cls.modalCard} max-w-[400px] sm:p-8`}
            >
              <button type="button" onClick={() => setStep('entry')} aria-label="Back" className="text-[#737373] hover:text-[#141414]">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <h2 className="mt-4 text-[17px] font-semibold text-[#141414]">Enter verification code</h2>
              <p className="mt-1 text-[12px] text-[#737373]">We sent a 6-digit code to {displayPhone}.</p>
              <div className="mt-5 grid grid-cols-6 gap-2">
                {otpDigits.map((d, i) => (
                  <input
                    key={i}
                    ref={(el) => { otpRefs.current[i] = el }}
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={d}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Backspace' && !d && i > 0) otpRefs.current[i - 1]?.focus() }}
                    className={`h-11 w-full rounded-lg border text-center text-[15px] font-semibold text-[#141414] outline-none ${otpError ? 'border-[#EF4444]' : 'border-[#E5E5E5] focus:border-[#141414]'}`}
                  />
                ))}
              </div>
              <FieldError message={otpError} />
              <p className="mt-4 text-center text-[12px] text-[#737373]">
                Didn&apos;t get a code?{' '}
                {resendSec > 0 ? (
                  <span className="font-semibold text-[#141414]">Resend in 00:{String(resendSec).padStart(2, '0')}</span>
                ) : (
                  <button type="button" onClick={() => setResendSec(30)} className="font-semibold text-[#141414] hover:underline">Resend</button>
                )}
              </p>
              <button type="submit" disabled={otpDigits.join('').length < 6} className={`${cls.btnDark} mt-4 w-full py-2.5 text-[13px]`}>
                Verify
              </button>
            </form>
          )}

          {step === 'profile' && (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (!avatarUrl) return setPhotoError('A profile photo is required')
                if (!username.trim() || TAKEN_USERNAMES.includes(username.trim().toLowerCase())) {
                  return setUsernameError('This username is already taken.')
                }
                setPhotoError('')
                setUsernameError('')
                setStep('customize')
              }}
              className={`${cls.modalCard} max-w-[400px] sm:p-8`}
            >
              <div className="text-center">
                <h2 className="text-[18px] font-semibold text-[#141414]">Complete your profile</h2>
                <p className="mt-1 text-[12px] text-[#737373]">This is how fans will see you.</p>
              </div>
              <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" onChange={handlePhotoSelected} className="hidden" />
              <div className="mt-5 flex flex-col items-center">
                <button type="button" onClick={() => fileRef.current?.click()} className="group relative">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Profile avatar" className="h-[72px] w-[72px] rounded-full object-cover ring-1 ring-[#E5E5E5]" />
                  ) : (
                    <div className={`flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#D9D9D9] ${photoError ? 'ring-2 ring-[#EF4444]' : 'group-hover:bg-[#CECECE]'}`}>
                      <User className="h-8 w-8 text-[#737373]" />
                    </div>
                  )}
                  {!avatarUrl && (
                    <span className="absolute right-0 bottom-0 flex h-6 w-6 items-center justify-center rounded-full bg-[#171717] text-white ring-2 ring-white">
                      <Plus className="h-3.5 w-3.5" />
                    </span>
                  )}
                </button>
                {avatarUrl && (
                  <button type="button" onClick={() => fileRef.current?.click()} className="mt-2 text-[11px] font-medium text-[#525252] underline hover:text-[#141414]">
                    Replace Photo
                  </button>
                )}
                <FieldError message={photoError} />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  { label: 'First Name', val: firstName, set: setFirstName, ph: 'First name' },
                  { label: 'Last Name', val: lastName, set: setLastName, ph: 'Last name' },
                ].map((f) => (
                  <div key={f.label}>
                    <label className="text-[11px] font-medium text-[#404040]">{f.label}</label>
                    <input
                      type="text"
                      value={f.val}
                      onChange={(e) => f.set(e.target.value)}
                      placeholder={f.ph}
                      className="mt-1 w-full rounded-lg border border-[#E5E5E5] px-3 py-2 text-[13px] outline-none focus:border-[#141414]"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-3.5">
                <label className="text-[11px] font-medium text-[#404040]">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => { setUsername(e.target.value); if (usernameError) setUsernameError('') }}
                  placeholder="Choose a username"
                  className={`mt-1 w-full rounded-lg border px-3 py-2 text-[13px] outline-none ${usernameError ? 'border-[#EF4444]' : 'border-[#E5E5E5] focus:border-[#141414]'}`}
                />
                {usernameError && (
                  <div className="mt-1">
                    <FieldError message={usernameError} />
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px] text-[#737373]">
                      <span>Try:</span>
                      {USERNAME_SUGGESTIONS.map((s) => (
                        <button key={s} type="button" onClick={() => { setUsername(s); setUsernameError('') }} className="rounded-full bg-[#F3F3F3] px-2.5 py-0.5 font-medium text-[#141414] hover:bg-[#E5E5E5]">
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <p className="mt-4 text-center text-[11px] text-[#8C8C8C]">creators.app/{cleanHandle}</p>
              <button
                type="submit"
                disabled={!firstName.trim() || !lastName.trim() || !username.trim()}
                className={`mt-3 w-full rounded-lg py-2.5 text-[13px] font-medium transition ${
                  avatarUrl && firstName.trim() && lastName.trim() && username.trim()
                    ? 'bg-[#6E3BF5] text-white hover:bg-[#5B28E0]'
                    : firstName.trim() && lastName.trim() && username.trim()
                    ? 'bg-[#171717] text-white hover:bg-black'
                    : 'cursor-not-allowed bg-[#E5E5E5] text-[#A3A3A3]'
                }`}
              >
                Continue
              </button>
            </form>
          )}

          {step === 'crop-photo' && (
            <div className={`${cls.modalCard} max-w-[380px]`}>
              <div className="text-center">
                <h2 className="text-[16px] font-semibold text-[#141414]">Crop your photo</h2>
                <p className="mt-1 text-[11px] text-[#737373]">For best results, use a PNG or JPG image at least 300 × 300px.</p>
              </div>
              <div className="relative mt-4 aspect-square overflow-hidden rounded-xl bg-[#1F1F1F]">
                <img src={pendingPhoto} alt="Crop preview" className="h-full w-full object-cover" style={{ transform: `scale(${cropZoom})` }} />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="h-[72%] w-[72%] rounded-full border-2 border-white shadow-[0_0_0_9999px_rgba(0,0,0,0.45)]" />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <ImageIcon className="h-3.5 w-3.5 text-[#8C8C8C]" />
                <input type="range" min={1} max={2.4} step={0.05} value={cropZoom} onChange={(e) => setCropZoom(Number(e.target.value))} className="h-1.5 w-full accent-[#171717]" />
                <ImageIcon className="h-4.5 w-4.5 text-[#404040]" />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <button type="button" onClick={() => setStep('profile')} className={`${cls.btnGhost} py-2 text-[13px] text-[#404040]`}>Cancel</button>
                <button type="button" onClick={saveCroppedPhoto} className={`${cls.btnDark} py-2 text-[13px]`}>Save Photo</button>
              </div>
            </div>
          )}

          {step === 'upload-failed' && (
            <div className={`${cls.modalCard} max-w-[360px]`}>
              <div className="text-center">
                <h2 className="text-[16px] font-semibold text-[#141414]">Upload failed</h2>
                <p className="mt-1 text-[11px] text-[#737373]">Check your connection and try again.</p>
              </div>
              <div className="mt-4 flex aspect-square flex-col items-center justify-center gap-2 rounded-xl bg-[#F2F0EB] text-[#737373]">
                <AlertTriangle className="h-6 w-6" /><span className="text-[12px] font-medium">Upload failed</span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <button type="button" onClick={() => setStep('profile')} className={`${cls.btnGhost} py-2 text-[13px] text-[#404040]`}>Cancel</button>
                <button type="button" onClick={() => { setStep('profile'); fileRef.current?.click() }} className={`${cls.btnDark} py-2 text-[13px]`}>Try Again</button>
              </div>
            </div>
          )}
        </div>
      )}

      {step === 'landing' && (
        <div className="fixed right-4 bottom-4 z-30">
          <button
            type="button"
            onClick={finish}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E5] bg-white/90 px-3.5 py-1.5 text-[11px] font-medium text-[#525252] shadow-sm backdrop-blur hover:bg-[#F5F5F5]"
          >
            <span>Skip to Bookings</span>
            <ChevronDown className="h-3 w-3 -rotate-90" />
          </button>
        </div>
      )}
    </div>
  )
}
