import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Eye, EyeOff, Lock, X } from 'lucide-react'
import type { AdminAuthChallenge } from '../types/hud'

interface AdminAuthModalProps {
  challenge: AdminAuthChallenge
  onSubmit: (challengeId: string, password: string) => void
  onCancel: (challengeId: string) => void
}

export function AdminAuthModal({ challenge, onSubmit, onCancel }: AdminAuthModalProps) {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [timeLeft, setTimeLeft] = useState(challenge.expires_in)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setPassword('')
    setIsSubmitting(false)
    setTimeLeft(challenge.expires_in)
    const timer = setTimeout(() => inputRef.current?.focus(), 40)
    return () => clearTimeout(timer)
  }, [challenge.challenge_id, challenge.expires_in])

  useEffect(() => {
    if (timeLeft <= 0) {
      onCancel(challenge.challenge_id)
      return
    }
    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [timeLeft, challenge.challenge_id, onCancel])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        onCancel(challenge.challenge_id)
      }
    }
    window.addEventListener('keydown', handleKeyDown, true)
    return () => window.removeEventListener('keydown', handleKeyDown, true)
  }, [challenge.challenge_id, onCancel])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!password.trim() || isSubmitting) return
    setIsSubmitting(true)
    onSubmit(challenge.challenge_id, password)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-auth-title"
      className="absolute inset-0 z-50 flex items-center justify-center bg-black/45 p-5 backdrop-blur-md"
    >
      <form
        onSubmit={handleSubmit}
        className="gipsy-fade-in gipsy-elevated w-full max-w-[400px] rounded-2xl p-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ff9f0a]/15 text-[#ff9f0a]">
              <Lock size={17} />
            </div>
            <div>
              <h2
                id="admin-auth-title"
                className="text-[15px] font-semibold tracking-[-0.015em] text-[#f5f5f7]"
              >
                Administrator Approval
              </h2>
              <p className="font-mono text-[11px] tabular-nums text-[rgba(245,245,247,0.62)]">
                Expires in {timeLeft}s
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onCancel(challenge.challenge_id)}
            aria-label="Cancel authorization"
            className="gipsy-pressable flex h-7 w-7 items-center justify-center rounded-lg text-[rgba(245,245,247,0.72)] hover:bg-white/[0.10] hover:text-white"
          >
            <X size={15} />
          </button>
        </div>

        <p className="mt-3.5 text-[13px] leading-[1.45] text-[rgba(245,245,247,0.86)]">
          {challenge.prompt}
        </p>

        <div className="gipsy-scroll mt-2.5 max-h-20 overflow-auto rounded-lg bg-black/35 px-3 py-2 font-mono text-[11px] leading-[1.45] text-[rgba(245,245,247,0.88)]">
          <span className="text-[#ff9f0a]">{challenge.tool_name}</span>{' '}
          <span>{JSON.stringify(challenge.arguments)}</span>
        </div>

        <div className="mt-4">
          <label
            htmlFor="gipsy-admin-password"
            className="block text-[12px] font-medium text-[rgba(245,245,247,0.74)]"
          >
            macOS Password
          </label>
          <div className="mt-1.5 flex items-center rounded-xl border border-white/[0.14] bg-white/[0.07] px-3 py-2 focus-within:border-[#0a84ff]">
            <input
              id="gipsy-admin-password"
              ref={inputRef}
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              autoComplete="current-password"
              className="min-w-0 flex-1 bg-transparent text-[13px] text-[#f5f5f7] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="ml-2 text-[rgba(245,245,247,0.62)] hover:text-white"
            >
              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => onCancel(challenge.challenge_id)}
            className="gipsy-pressable rounded-lg bg-white/[0.10] px-3.5 py-1.5 text-[12px] font-medium text-[#f5f5f7] hover:bg-white/[0.16]"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!password.trim() || isSubmitting}
            className="gipsy-pressable rounded-lg bg-[#0a84ff] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-[#1e8fff] disabled:cursor-default disabled:opacity-40"
          >
            {isSubmitting ? 'Verifying…' : 'Authorize'}
          </button>
        </div>
      </form>
    </div>
  )
}
