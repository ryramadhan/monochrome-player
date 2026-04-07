import { useAudioPlayer } from '../context/AudioPlayerContext'

export function LibraryList({
  compact,
  onPick,
}: {
  compact?: boolean
  onPick?: () => void
}) {
  const { queue, activeIndex, playIndex, isPlaying } = useAudioPlayer()

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="mb-3 flex items-center justify-between">
        <div className="text-[12px] font-medium tracking-[0.14em] text-dim">LIBRARY</div>
        <div className="text-[12px] text-dim">{queue.length} tracks</div>
      </div>

      <div className="min-h-0 overflow-auto pr-1 [scrollbar-color:rgba(245,245,245,0.18)_transparent] [scrollbar-width:thin]">
        <ul className="space-y-1.5">
          {queue.map((song, i) => {
            const active = i === activeIndex
            return (
              <li key={song.id}>
                <button
                  type="button"
                  onClick={() => {
                    void playIndex(i)
                    onPick?.()
                  }}
                  className={[
                    'group flex w-full items-center gap-3 rounded-2xl border px-3 py-2 text-left',
                    'transition-colors duration-200',
                    'hover:border-[rgba(245,245,245,0.14)] hover:bg-[rgba(245,245,245,0.04)]',
                    active ? 'border-[rgba(245,245,245,0.16)] bg-[rgba(245,245,245,0.05)]' : 'border-subtle bg-transparent',
                  ].join(' ')}
                >
                  <img
                    src={song.coverSrc}
                    alt=""
                    className="h-10 w-10 shrink-0 rounded-xl border border-subtle object-cover"
                    draggable={false}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13px] font-medium">{song.title}</div>
                    <div className="mt-0.5 truncate text-[12px] text-dim">{song.artist}</div>
                  </div>
                  <div
                    className={[
                      'shrink-0 rounded-full border border-subtle px-2 py-1 text-[11px] text-dim',
                      active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100',
                      'transition-opacity duration-200',
                    ].join(' ')}
                  >
                    {active ? (isPlaying ? 'Playing' : 'Paused') : compact ? 'Play' : '▶'}
                  </div>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

