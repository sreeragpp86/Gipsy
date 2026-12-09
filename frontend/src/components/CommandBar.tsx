import { useState, type FormEvent } from 'react'
import { ArrowUp, Mic, MicOff } from 'lucide-react'

interface CommandBarProps {
  isMicActive: boolean
  isProcessing: boolean
  onSend: (command: string) => void
  onToggleMic: () => void
  onFocusChange?: (focused: boolean) => void
  onInputChange?: (hasText: boolean) => void
}

export function CommandBar({
  isMicActive,
  isProcessing,
  onSend,
  onToggleMic,
  onFocusChange,
  onInputChange,
}: CommandBarProps) {
  const [text, setText] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onSend(trimmed)
    setText('')
    onInputChange?.(false)
  }

  const handleChange = (value: string) => {
    setText(value)
    onInputChange?.(value.trim().length > 0)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 rounded-[14px] border border-white/[0.14] bg-white/[0.08] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors focus-within:border-[#0a84ff]/75 focus-within:bg-white/[0.10]"
    >
      <button
        type="button"
        onClick={onToggleMic}
        title={isMicActive ? 'Mute microphone' : 'Enable microphone'}
        aria-label={isMicActive ? 'Mute microphone' : 'Enable microphone'}
        className={`gipsy-pressable flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] ${
          isMicActive
            ? 'bg-[#0a84ff] text-white shadow-[0_0_12px_rgba(10,132,255,0.4)]'
            : 'bg-white/[0.08] text-[rgba(245,245,247,0.82)] hover:bg-white/[0.14] hover:text-white'
        }`}
      >
        {isMicActive ? <Mic size={15} /> : <MicOff size={15} />}
      </button>

      <input
        type="text"
        value={text}
        onChange={(e) => handleChange(e.target.value)}
        onFocus={() => onFocusChange?.(true)}
        onBlur={() => onFocusChange?.(false)}
        placeholder={isProcessing ? 'Gipsy is responding…' : 'Ask Gipsy or type a macOS command…'}
        className="min-w-0 flex-1 bg-transparent px-1.5 py-1 text-[14px] text-[#f5f5f7] focus:outline-none"
      />

      <button
        type="submit"
        disabled={!text.trim()}
        aria-label="Send command"
        className="gipsy-pressable flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#0a84ff] text-white hover:bg-[#1e8fff] disabled:cursor-default disabled:bg-white/[0.08] disabled:text-[rgba(245,245,247,0.35)]"
      >
        <ArrowUp size={16} strokeWidth={2.2} />
      </button>
    </form>
  )
}
