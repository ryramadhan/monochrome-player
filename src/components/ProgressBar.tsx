import React, { useMemo, useRef } from 'react'

type Props = {
  value: number
  max: number
  onSeek: (nextValue: number) => void
  ariaLabel?: string
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0:00'
  const s = Math.floor(seconds)
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${m}:${String(r).padStart(2, '0')}`
}

export function ProgressBar({ value, max, onSeek, ariaLabel = 'Seek' }: Props) {
  const trackRef = useRef<HTMLDivElement | null>(null)

  const pct = useMemo(() => {
    if (!max || max <= 0) return 0
    return Math.min(100, Math.max(0, (value / max) * 100))
  }, [value, max])

  const seekFromClientX = (clientX: number) => {
    const el = trackRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const p = (clientX - rect.left) / rect.width
    onSeek(Math.max(0, Math.min(max || 0, p * (max || 0))))
  }

  const onPointerDown: React.PointerEventHandler<HTMLDivElement> = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    seekFromClientX(e.clientX)
  }
  const onPointerMove: React.PointerEventHandler<HTMLDivElement> = (e) => {
    if (e.buttons !== 1) return
    seekFromClientX(e.clientX)
  }

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-[12px] text-dim">
        <span className="tabular-nums">{formatTime(value)}</span>
        <span className="tabular-nums">{formatTime(max)}</span>
      </div>

      <div
        ref={trackRef}
        role="slider"
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={Math.max(0, max || 0)}
        aria-valuenow={Math.max(0, Math.min(max || 0, value))}
        tabIndex={0}
        onKeyDown={(e) => {
          if (!max) return
          if (e.key === 'ArrowLeft') onSeek(Math.max(0, value - 5))
          if (e.key === 'ArrowRight') onSeek(Math.min(max, value + 5))
          if (e.key === 'Home') onSeek(0)
          if (e.key === 'End') onSeek(max)
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        className="group relative h-3 w-full cursor-pointer select-none rounded-full border border-subtle bg-panel/70 px-0.5 outline-none transition-colors focus:border-[rgba(245,245,245,0.16)]"
      >
        <div className="absolute inset-y-0 left-0 right-0 flex items-center">
          <div className="h-1.5 w-full rounded-full bg-[rgba(245,245,245,0.08)]" />
        </div>
        <div
          className="absolute inset-y-0 left-0 flex items-center"
          style={{ width: `${pct}%` }}
        >
          <div className="h-1.5 w-full rounded-full bg-[rgba(245,245,245,0.24)] transition-[width] duration-200" />
        </div>
        <div
          className="absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#f5f5f5] opacity-0 shadow-none transition-opacity duration-200 group-hover:opacity-100"
          style={{ left: `calc(${pct}% - 5px)` }}
        />
      </div>
    </div>
  )
}

