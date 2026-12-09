import { useEffect } from 'react'
import { Check, ShieldAlert, X } from 'lucide-react'
import type { ConfirmRequest } from '../types/hud'

interface ConfirmActionCardProps {
  request: ConfirmRequest
  onRespond: (requestId: string, approved: boolean) => void
}

export function ConfirmActionCard({ request, onRespond }: ConfirmActionCardProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        e.stopPropagation()
        onRespond(request.request_id, true)
      } else if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        onRespond(request.request_id, false)
      }
    }
    window.addEventListener('keydown', handleKeyDown, true)
    return () => window.removeEventListener('keydown', handleKeyDown, true)
  }, [request.request_id, onRespond])

  return (
    <div
      role="alertdialog"
      aria-labelledby="confirm-action-title"
      className="gipsy-fade-in gipsy-elevated rounded-2xl p-4"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#ff9f0a]/15 text-[#ff9f0a]">
          <ShieldAlert size={17} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              id="confirm-action-title"
              className="text-[13px] font-semibold tracking-[-0.01em] text-[#f5f5f7]"
            >
              Confirm Action
            </h3>
            <span className="rounded-md bg-white/[0.08] px-1.5 py-0.5 font-mono text-[11px] text-[#ff9f0a]">
              {request.tool}
            </span>
          </div>

          <pre className="gipsy-scroll mt-2 max-h-20 overflow-auto rounded-lg bg-black/35 px-2.5 py-2 font-mono text-[11px] leading-[1.45] text-[#f5f5f7]">
            {JSON.stringify(request.args, null, 2)}
          </pre>
        </div>
      </div>

      <div className="mt-3.5 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => onRespond(request.request_id, false)}
          className="gipsy-pressable inline-flex items-center gap-1.5 rounded-lg bg-white/[0.10] px-3 py-1.5 text-[12px] font-medium text-[#f5f5f7] hover:bg-white/[0.16]"
        >
          <X size={13} />
          <span>Deny</span>
          <kbd className="ml-0.5 rounded bg-black/30 px-1 py-[1px] font-mono text-[10px] text-[rgba(245,245,247,0.72)]">
            Esc
          </kbd>
        </button>

        <button
          type="button"
          onClick={() => onRespond(request.request_id, true)}
          className="gipsy-pressable inline-flex items-center gap-1.5 rounded-lg bg-[#ff453a] px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-[#ff5a50]"
        >
          <Check size={13} />
          <span>Approve</span>
          <kbd className="ml-0.5 rounded bg-black/25 px-1 py-[1px] font-mono text-[10px] text-white/90">
            ↵
          </kbd>
        </button>
      </div>
    </div>
  )
}
