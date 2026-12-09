import { useEffect, useState } from 'react'
import { Minimize2, Pin, PinOff } from 'lucide-react'
import { AdminAuthModal } from './components/AdminAuthModal'
import { CommandBar } from './components/CommandBar'
import { ConfirmActionCard } from './components/ConfirmActionCard'
import { ExecutionDrawer } from './components/ExecutionDrawer'
import { PillView } from './components/PillView'
import { TelemetryStrip } from './components/TelemetryStrip'
import { TranscriptArea } from './components/TranscriptArea'
import { Visualizer } from './components/Visualizer'
import { useGipsySocket } from './hooks/useGipsySocket'
import { startWindowDrag, useTauriWindow } from './hooks/useTauriWindow'
import type { AssistantState } from './types/hud'

const HEADER_STATE_LABEL: Record<AssistantState, string> = {
  IDLE: 'Standby',
  LISTENING: 'Listening',
  PROCESSING: 'Thinking',
  EXECUTING_TOOL: 'Running tool',
  SPEAKING: 'Speaking',
}

export function App() {
  const {
    status,
    assistantState,
    isMicActive,
    isDrawerOpen,
    setIsDrawerOpen,
    audioAmplitude,
    adminChallenge,
    confirmRequest,
    telemetry,
    dialogue,
    logs,
    sendCommand,
    toggleMic,
    clearLogs,
    submitAdminAuth,
    cancelAdminAuth,
    respondToConfirm,
  } = useGipsySocket()

  const { hudMode, setHudMode } = useTauriWindow()
  const [isPinned, setIsPinned] = useState(false)
  const [expandSource, setExpandSource] = useState<'auto' | 'manual'>('auto')
  const [isInputFocused, setIsInputFocused] = useState(false)
  const [hasDraftText, setHasDraftText] = useState(false)

  useEffect(() => {
    if (adminChallenge || confirmRequest || assistantState !== 'IDLE') {
      setHudMode('expanded')
      setExpandSource('auto')
      return
    }

    if (
      hudMode !== 'expanded' ||
      isPinned ||
      expandSource === 'manual' ||
      isInputFocused ||
      hasDraftText ||
      isDrawerOpen
    ) {
      return
    }

    const timer = setTimeout(() => {
      setHudMode('pill')
    }, 8000)

    return () => clearTimeout(timer)
  }, [
    adminChallenge,
    assistantState,
    confirmRequest,
    expandSource,
    hasDraftText,
    hudMode,
    isDrawerOpen,
    isInputFocused,
    isPinned,
    setHudMode,
  ])

  const handleExpand = () => {
    setExpandSource('manual')
    setHudMode('expanded')
  }

  const handleCollapse = () => {
    setExpandSource('auto')
    setHudMode('pill')
  }

  if (hudMode === 'pill') {
    return (
      <div
        data-tauri-drag-region
        onMouseDown={startWindowDrag}
        className="flex h-screen w-screen items-center justify-center bg-transparent p-0 select-none cursor-grab active:cursor-grabbing"
      >
        <PillView
          assistantState={assistantState}
          audioAmplitude={audioAmplitude}
          isMicActive={isMicActive}
          isConnected={status === 'connected'}
          onExpand={handleExpand}
          onToggleMic={toggleMic}
        />
      </div>
    )
  }

  const isConnected = status === 'connected'
  const statusSummary = isConnected
    ? `${HEADER_STATE_LABEL[assistantState]} • Local qwen3.5:4b`
    : status === 'connecting'
      ? 'Connecting to backend…'
      : 'Disconnected from backend'

  return (
    <div className="gipsy-shell relative flex h-screen w-screen flex-col overflow-hidden rounded-2xl px-4 pb-4 pt-3.5 text-[#f5f5f7]">
      <header
        data-tauri-drag-region
        onMouseDown={startWindowDrag}
        className="flex shrink-0 items-center justify-between gap-3 pb-3 cursor-grab active:cursor-grabbing"
      >
        <div
          data-tauri-drag-region
          className="flex min-w-0 items-center gap-3 pointer-events-none"
        >
          <Visualizer state={assistantState} audioAmplitude={audioAmplitude} size={36} />
          <div className="min-w-0">
            <h1 className="truncate text-[14px] font-semibold leading-tight tracking-[-0.015em] text-[#f5f5f7]">
              Gipsy
            </h1>
            <p className="truncate text-[11px] leading-tight text-[rgba(245,245,247,0.66)]">
              {statusSummary}
            </p>
          </div>
        </div>

        <div
          className="flex shrink-0 items-center gap-1.5"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => setIsPinned((prev) => !prev)}
            title={isPinned ? 'Unpin HUD (auto-collapse)' : 'Pin HUD open'}
            aria-label={isPinned ? 'Unpin HUD' : 'Pin HUD open'}
            aria-pressed={isPinned}
            className={`gipsy-pressable flex h-7 w-7 items-center justify-center rounded-lg border ${
              isPinned
                ? 'border-[#0a84ff]/45 bg-[#0a84ff]/20 text-[#64d2ff]'
                : 'border-white/[0.10] bg-white/[0.06] text-[rgba(245,245,247,0.78)] hover:bg-white/[0.12] hover:text-white'
            }`}
          >
            {isPinned ? <Pin size={13} /> : <PinOff size={13} />}
          </button>

          <button
            type="button"
            onClick={handleCollapse}
            title="Collapse to notch pill"
            aria-label="Collapse to notch pill"
            className="gipsy-pressable flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.10] bg-white/[0.06] text-[rgba(245,245,247,0.78)] hover:bg-white/[0.12] hover:text-white"
          >
            <Minimize2 size={13} />
          </button>
        </div>
      </header>

      <TelemetryStrip
        telemetry={telemetry}
        isDrawerOpen={isDrawerOpen}
        logCount={logs.length}
        onToggleDrawer={() => setIsDrawerOpen((prev) => !prev)}
      />

      {isDrawerOpen && (
        <div className="mt-2.5 shrink-0">
          <ExecutionDrawer
            isOpen={isDrawerOpen}
            logs={logs}
            onClose={() => setIsDrawerOpen(false)}
            onClear={clearLogs}
          />
        </div>
      )}

      <TranscriptArea dialogue={dialogue} />

      <div className="shrink-0 space-y-2.5 pt-2">
        {confirmRequest && (
          <ConfirmActionCard request={confirmRequest} onRespond={respondToConfirm} />
        )}

        <CommandBar
          isMicActive={isMicActive}
          isProcessing={assistantState === 'PROCESSING' || assistantState === 'EXECUTING_TOOL'}
          onSend={sendCommand}
          onToggleMic={toggleMic}
          onFocusChange={setIsInputFocused}
          onInputChange={setHasDraftText}
        />
      </div>

      {adminChallenge && (
        <AdminAuthModal
          challenge={adminChallenge}
          onSubmit={submitAdminAuth}
          onCancel={cancelAdminAuth}
        />
      )}
    </div>
  )
}

export default App
