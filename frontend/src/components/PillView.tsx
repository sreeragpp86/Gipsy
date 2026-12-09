import { Maximize2, Mic, MicOff } from 'lucide-react'
import type { AssistantState } from '../types/hud'

interface PillViewProps {
  assistantState: AssistantState
  audioAmplitude: number
  isMicActive: boolean
  isConnected: boolean
  onExpand: () => void
  onToggleMic: () => void
}

const STATE_DOT_COLOR: Record<AssistantState, string> = {
  IDLE: 'bg-[#8e8e93]',
  LISTENING: 'bg-[#0a84ff]',
  PROCESSING: 'bg-[#bf5af2]',
  EXECUTING_TOOL: 'bg-[#ff9f0a]',
  SPEAKING: 'bg-[#30d158]',
}

const STATE_LABEL: Record<AssistantState, string> = {
  IDLE: 'Standby',
  LISTENING: 'Listening',
  PROCESSING: 'Thinking',
  EXECUTING_TOOL: 'Running',
  SPEAKING: 'Speaking',
}

export function PillView({
  assistantState,
  audioAmplitude,
  isMicActive,
  isConnected,
  onExpand,
  onToggleMic,
}: PillViewProps) {
  const effectiveAmp = assistantState === 'IDLE' ? 0 : Math.min(1, audioAmplitude * 1.45)

  return (
    <div
      data-tauri-drag-region
      className="gipsy-pill flex h-[44px] w-[264px] items-center justify-between gap-2 rounded-full px-2.5 text-[#f5f5f7] cursor-grab active:cursor-grabbing"
    >
      <div
        data-tauri-drag-region
        className="flex min-w-0 items-center gap-2 pl-1 pointer-events-none"
      >
        <span
          className={`h-2 w-2 shrink-0 rounded-full ${
            isConnected ? STATE_DOT_COLOR[assistantState] : 'bg-[#ff453a]'
          }`}
        />
        <span className="truncate text-[13px] font-medium tracking-[-0.01em] text-[#f5f5f7]">
          {isConnected ? STATE_LABEL[assistantState] : 'Offline'}
        </span>
      </div>

      <div className="flex items-center gap-[3px] pointer-events-none" aria-hidden="true">
        {[0.55, 0.9, 1.0, 0.8, 0.5].map((weight, index) => {
          const barHeight =
            assistantState === 'IDLE'
              ? 4
              : Math.max(4, Math.min(16, Math.round(4 + effectiveAmp * 12 * weight)))
          return (
            <span
              key={index}
              className="w-[2px] rounded-full transition-[height,background-color] duration-100"
              style={{
                height: `${barHeight}px`,
                backgroundColor:
                  assistantState === 'SPEAKING'
                    ? '#30d158'
                    : assistantState === 'LISTENING'
                      ? '#0a84ff'
                      : assistantState === 'EXECUTING_TOOL'
                        ? '#ff9f0a'
                        : 'rgba(245, 245, 247, 0.35)',
              }}
            />
          )
        })}
      </div>

      <div className="flex shrink-0 items-center gap-1" onMouseDown={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={onToggleMic}
          title={isMicActive ? 'Mute microphone' : 'Enable microphone'}
          aria-label={isMicActive ? 'Mute microphone' : 'Enable microphone'}
          className={`gipsy-pressable flex h-[30px] w-[30px] items-center justify-center rounded-full ${
            isMicActive
              ? 'bg-[#0a84ff] text-white shadow-[0_0_12px_rgba(10,132,255,0.45)]'
              : 'bg-white/10 text-[rgba(245,245,247,0.82)] hover:bg-white/[0.16] hover:text-white'
          }`}
        >
          {isMicActive ? <Mic size={14} /> : <MicOff size={14} />}
        </button>

        <button
          type="button"
          onClick={onExpand}
          title="Open Gipsy HUD"
          aria-label="Open Gipsy HUD"
          className="gipsy-pressable flex h-[30px] w-[30px] items-center justify-center rounded-full bg-white/10 text-[rgba(245,245,247,0.85)] hover:bg-white/[0.16] hover:text-white"
        >
          <Maximize2 size={13} />
        </button>
      </div>
    </div>
  )
}
