import { useEffect, useMemo, useState } from 'react'
import { useAudioPlayer } from '../context/AudioPlayerContext'
import { Controls } from './Controls'
import { ProgressBar } from './ProgressBar'

export function Player() {
  const {
    activeSong,
    isPlaying,
    toggle,
    next,
    prev,
    seek,
    currentTime,
    duration,
    volume,
    setVolume,
    isReady,
  } = useAudioPlayer()

  const [coverVisible, setCoverVisible] = useState(true)
  const coverKey = activeSong.id

  useEffect(() => {
    setCoverVisible(false)
    const t = window.setTimeout(() => setCoverVisible(true), 60)
    return () => window.clearTimeout(t)
  }, [coverKey])

  const volumePct = useMemo(() => Math.round(volume * 100), [volume])

  return (
    <section className="mx-auto w-full max-w-[620px]">
      <div className="rounded-3xl border border-subtle bg-panel p-4 sm:p-6">
        <div className="mb-5 sm:mb-6">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-subtle bg-[#0f0f0f]">
            <img
              key={coverKey}
              src={activeSong.coverSrc}
              alt={`${activeSong.title} cover`}
              className={[
                'h-full w-full object-cover',
                'transition-opacity duration-300 ease-out',
                coverVisible ? 'opacity-100' : 'opacity-0',
              ].join(' ')}
              draggable={false}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(15,15,15,0.64)] via-transparent to-transparent" />
          </div>
        </div>

        <header className="mb-5 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="truncate text-[22px] font-semibold tracking-[-0.02em] sm:text-[26px]">
              {activeSong.title}
            </h1>
            <p className="mt-1 truncate text-[13px] text-muted sm:text-[14px]">{activeSong.artist}</p>
          </div>
          <div className="shrink-0 rounded-full border border-subtle bg-[#0f0f0f] px-3 py-1.5 text-[12px] text-dim">
            {isReady ? 'Ready' : 'Loading'}
          </div>
        </header>

        <div className="mb-5">
          <ProgressBar value={currentTime} max={duration} onSeek={seek} />
        </div>

        <div className="mb-5">
          <Controls
            isPlaying={isPlaying}
            onPrev={() => void prev()}
            onToggle={() => void toggle()}
            onNext={() => void next()}
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="text-[12px] text-dim">Volume</div>
          <div className="flex w-full max-w-[360px] items-center gap-3">
            <input
              aria-label="Volume"
              type="range"
              min={0}
              max={100}
              value={volumePct}
              onChange={(e) => setVolume(Number(e.target.value) / 100)}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[rgba(245,245,245,0.10)] outline-none"
              style={{
                background: `linear-gradient(to right, rgba(245,245,245,0.32) ${volumePct}%, rgba(245,245,245,0.10) ${volumePct}%)`,
              }}
            />
            <div className="w-[40px] text-right text-[12px] text-dim tabular-nums">{volumePct}</div>
          </div>
        </div>
      </div>
    </section>
  )
}

