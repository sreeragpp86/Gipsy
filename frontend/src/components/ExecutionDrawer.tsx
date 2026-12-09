import { Trash2, X } from 'lucide-react'
import type { LogEntry } from '../types/hud'

interface ExecutionDrawerProps {
  isOpen: boolean
  logs: LogEntry[]
  onClose: () => void
  onClear: () => void
}

const LEVEL_DOT: Record<LogEntry['level'], string> = {
  action: 'bg-[#30d158]',
  system: 'bg-[#0a84ff]',
  info: 'bg-[#8e8e93]',
}

export function ExecutionDrawer({ isOpen, logs, onClose, onClear }: ExecutionDrawerProps) {
  if (!isOpen) return null

  return (
    <section
      aria-label="System Activity Log"
      className="gipsy-fade-in gipsy-elevated rounded-xl p-3"
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
        <h2 className="text-[12px] font-semibold tracking-[-0.01em] text-[#f5f5f7]">
          Activity Log
        </h2>
        <div className="flex items-center gap-1.5">
          {logs.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="gipsy-pressable inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-[rgba(245,245,247,0.72)] hover:bg-white/[0.08] hover:text-white"
            >
              <Trash2 size={11} />
              <span>Clear</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close activity log"
            className="gipsy-pressable flex h-6 w-6 items-center justify-center rounded-md text-[rgba(245,245,247,0.72)] hover:bg-white/[0.08] hover:text-white"
          >
            <X size={13} />
          </button>
        </div>
      </div>

      <div className="gipsy-scroll mt-2 max-h-40 space-y-1.5 overflow-y-auto pr-1">
        {logs.length === 0 ? (
          <p className="py-4 text-center text-[12px] text-[rgba(245,245,247,0.60)]">
            No recent system events.
          </p>
        ) : (
          logs.map((entry) => (
            <div
              key={entry.id}
              className="flex items-start gap-2 rounded-lg px-2 py-1.5 hover:bg-white/[0.04]"
            >
              <span
                className={`mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full ${LEVEL_DOT[entry.level]}`}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-[12px] font-medium text-[#f5f5f7]">
                    {entry.message}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] tabular-nums text-[rgba(245,245,247,0.58)]">
                    {entry.timestamp}
                  </span>
                </div>
                {entry.detail && (
                  <p className="mt-0.5 truncate text-[11px] text-[rgba(245,245,247,0.68)]">
                    {entry.detail}
                  </p>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  )
}
