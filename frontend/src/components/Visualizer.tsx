import { useEffect, useRef } from 'react'
import type { AssistantState } from '../types/hud'

interface VisualizerProps {
  state: AssistantState
  audioAmplitude: number
  size?: number
}

interface OrbPalette {
  core: string
  ring: string
  glow: string
  speed: number
  ripple: number
}

const ORB_PALETTES: Record<AssistantState, OrbPalette> = {
  IDLE: {
    core: 'rgba(142, 142, 147, 0.9)',
    ring: 'rgba(245, 245, 247, 0.34)',
    glow: 'rgba(142, 142, 147, 0.22)',
    speed: 0.45,
    ripple: 0.04,
  },
  LISTENING: {
    core: '#0a84ff',
    ring: 'rgba(100, 210, 255, 0.85)',
    glow: 'rgba(10, 132, 255, 0.42)',
    speed: 1.5,
    ripple: 0.24,
  },
  PROCESSING: {
    core: '#5e5ce6',
    ring: 'rgba(191, 90, 242, 0.8)',
    glow: 'rgba(94, 92, 230, 0.4)',
    speed: 2.3,
    ripple: 0.14,
  },
  EXECUTING_TOOL: {
    core: '#ff9f0a',
    ring: 'rgba(255, 214, 10, 0.82)',
    glow: 'rgba(255, 159, 10, 0.38)',
    speed: 2.0,
    ripple: 0.16,
  },
  SPEAKING: {
    core: '#30d158',
    ring: 'rgba(100, 230, 150, 0.85)',
    glow: 'rgba(48, 209, 88, 0.42)',
    speed: 1.85,
    ripple: 0.26,
  },
}

export function Visualizer({ state, audioAmplitude, size = 36 }: VisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const stateRef = useRef<AssistantState>(state)
  const amplitudeRef = useRef<number>(audioAmplitude)

  useEffect(() => {
    stateRef.current = state
  }, [state])

  useEffect(() => {
    amplitudeRef.current = audioAmplitude
  }, [audioAmplitude])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = size * dpr
    canvas.height = size * dpr

    let frameId = 0
    let phase = 0
    let smoothedAmp = 0

    const drawFrame = () => {
      const palette = ORB_PALETTES[stateRef.current]
      const targetAmp = reducedMotion.matches ? 0 : Math.min(1, Math.max(0, amplitudeRef.current))
      smoothedAmp += (targetAmp - smoothedAmp) * 0.2

      if (!reducedMotion.matches) {
        phase += 0.028 * palette.speed
      }

      ctx.save()
      ctx.scale(dpr, dpr)
      ctx.clearRect(0, 0, size, size)

      const cx = size / 2
      const cy = size / 2
      const baseRadius = size * 0.3

      const halo = ctx.createRadialGradient(cx, cy, baseRadius * 0.25, cx, cy, size * 0.5)
      halo.addColorStop(0, palette.glow)
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = halo
      ctx.beginPath()
      ctx.arc(cx, cy, size * 0.5, 0, Math.PI * 2)
      ctx.fill()

      // Outer harmonic ring reactive to live mic/TTS amplitude
      ctx.beginPath()
      const segments = 48
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2
        const wave =
          Math.sin(theta * 3 + phase * 1.4) * (palette.ripple + smoothedAmp * 0.22) +
          Math.cos(theta * 2 - phase) * (palette.ripple * 0.5)
        const r = baseRadius * (1.15 + wave * 0.35 + smoothedAmp * 0.14)
        const x = cx + Math.cos(theta) * r
        const y = cy + Math.sin(theta) * r
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.closePath()
      ctx.strokeStyle = palette.ring
      ctx.lineWidth = 1.4
      ctx.stroke()

      const coreRadius = size * (0.16 + smoothedAmp * 0.04)
      ctx.beginPath()
      ctx.arc(cx, cy, coreRadius, 0, Math.PI * 2)
      ctx.fillStyle = palette.core
      ctx.fill()

      ctx.beginPath()
      ctx.arc(cx - coreRadius * 0.28, cy - coreRadius * 0.28, coreRadius * 0.34, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.38)'
      ctx.fill()

      ctx.restore()
      frameId = requestAnimationFrame(drawFrame)
    }

    frameId = requestAnimationFrame(drawFrame)
    return () => cancelAnimationFrame(frameId)
  }, [size])

  return (
    <div
      className="relative flex shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06]"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} style={{ width: size, height: size }} />
    </div>
  )
}
