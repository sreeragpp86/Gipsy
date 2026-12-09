import { Activity, Battery, BatteryCharging, Cpu, HardDrive, Wifi, WifiOff } from 'lucide-react'
import type { TelemetryData } from '../types/hud'

interface TelemetryStripProps {
  telemetry: TelemetryData
  isDrawerOpen: boolean
  logCount: number
  onToggleDrawer: () => void
}

export function TelemetryStrip({
  telemetry,
  isDrawerOpen,
  logCount,
  onToggleDrawer,
}: TelemetryStripProps) {
  const batteryPercent = telemetry.battery?.percent ?? null
  const isCharging = telemetry.battery?.power_plugged ?? false
  const isLowBattery = batteryPercent !== null && batteryPercent < 20 && !isCharging

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-2.5 text-[12px] text-[rgba(245,245,247,0.74)] tabular-nums">
      <div className="flex flex-wrap items-center gap-3.5">
        <span className="inline-flex items-center gap-1.5" title="CPU utilization">
          <Cpu size={13} className="text-[rgba(245,245,247,0.58)]" />
          <span className="font-mono text-[11px] text-[#f5f5f7]">
            {telemetry.cpuUsage.toFixed(0)}%
          </span>
        </span>

        <span className="inline-flex items-center gap-1.5" title="Memory usage">
          <HardDrive size={13} className="text-[rgba(245,245,247,0.58)]" />
          <span className="font-mono text-[11px] text-[#f5f5f7]">
            {telemetry.memoryUsed.toFixed(1)}/{telemetry.memoryTotal.toFixed(0)} GB
          </span>
        </span>

        {batteryPercent !== null && (
          <span className="inline-flex items-center gap-1.5" title="Battery status">
            {isCharging ? (
              <BatteryCharging size={14} className="text-[#30d158]" />
            ) : (
              <Battery
                size={14}
                className={isLowBattery ? 'text-[#ff453a]' : 'text-[rgba(245,245,247,0.58)]'}
              />
            )}
            <span
              className={`font-mono text-[11px] ${
                isCharging ? 'text-[#30d158]' : isLowBattery ? 'text-[#ff453a]' : 'text-[#f5f5f7]'
              }`}
            >
              {batteryPercent}%
            </span>
          </span>
        )}

        <span
          className="inline-flex items-center gap-1.5"
          title={telemetry.isConnected ? 'WebSocket latency' : 'Backend disconnected'}
        >
          {telemetry.isConnected ? (
            <Wifi size={13} className="text-[#30d158]" />
          ) : (
            <WifiOff size={13} className="text-[#ff453a]" />
          )}
          <span
            className={`font-mono text-[11px] ${
              telemetry.isConnected ? 'text-[rgba(245,245,247,0.78)]' : 'text-[#ff453a]'
            }`}
          >
            {telemetry.isConnected ? `${telemetry.pingMs}ms` : 'Offline'}
          </span>
        </span>
      </div>

      <button
        type="button"
        onClick={onToggleDrawer}
        aria-expanded={isDrawerOpen}
        className={`gipsy-pressable inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${
          isDrawerOpen
            ? 'border-[#0a84ff]/45 bg-[#0a84ff]/20 text-[#64d2ff]'
            : 'border-white/[0.10] bg-white/[0.06] text-[rgba(245,245,247,0.84)] hover:bg-white/[0.12] hover:text-white'
        }`}
      >
        <Activity size={12} />
        <span>Events</span>
        <span className="rounded-full bg-white/[0.12] px-1.5 py-[1px] font-mono text-[10px] text-[#f5f5f7]">
          {logCount}
        </span>
      </button>
    </div>
  )
}
