import { useEffect, useRef } from 'react'
import type { DialogueItem } from '../types/hud'

interface TranscriptAreaProps {
  dialogue: DialogueItem[]
}

const TOOL_STATUS_STYLES: Record<
  NonNullable<DialogueItem['tool']>['status'],
  { dot: string; label: string }
> = {
  running: { dot: 'bg-[#ff9f0a]', label: 'Running' },
  completed: { dot: 'bg-[#30d158]', label: 'Completed' },
  denied: { dot: 'bg-[#ff453a]', label: 'Cancelled' },
}

export function TranscriptArea({ dialogue }: TranscriptAreaProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [dialogue])

  if (dialogue.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <p className="text-[16px] font-medium tracking-[-0.015em] text-[#f5f5f7]">
          Ready when you are
        </p>
        <p className="mt-1.5 max-w-[36ch] text-[13px] leading-[1.45] text-[rgba(245,245,247,0.68)]">
          Say &ldquo;Hey Gipsy&rdquo; or ask below to inspect your screen, manage apps, or run a
          local macOS action.
        </p>
      </div>
    )
  }

  const visibleItems = dialogue.slice(-20)

  return (
    <div
      className="gipsy-scroll flex-1 min-h-0 space-y-4 overflow-y-auto px-1 py-3"
      role="log"
      aria-live="polite"
    >
      {visibleItems.map((item) => {
        if (item.sender === 'user') {
          return (
            <div key={item.id} className="gipsy-fade-in flex flex-col items-end">
              <div className="max-w-[78%] rounded-[18px] rounded-br-[5px] border border-white/[0.10] bg-white/[0.11] px-3.5 py-2.5 text-[14px] leading-[1.45] text-[#f5f5f7] select-text">
                {item.text}
              </div>
            </div>
          )
        }

        const toolMeta = item.tool ? TOOL_STATUS_STYLES[item.tool.status] : null

        return (
          <div key={item.id} className="gipsy-fade-in flex flex-col items-start">
            <div className="max-w-[90%] text-[14px] leading-[1.55] text-[#f5f5f7] select-text">
              <p className="whitespace-pre-wrap">{item.text}</p>
            </div>

            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              {item.tool && toolMeta && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.10] bg-white/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-[rgba(245,245,247,0.84)]">
                  <span className={`h-1.5 w-1.5 rounded-full ${toolMeta.dot}`} />
                  <span>{item.tool.name}</span>
                  <span className="text-[rgba(245,245,247,0.58)]">{toolMeta.label}</span>
                </span>
              )}
              <span className="font-mono text-[10px] tabular-nums text-[rgba(245,245,247,0.56)]">
                {item.timestamp}
              </span>
            </div>
          </div>
        )
      })}
      <div ref={bottomRef} />
    </div>
  )
}
