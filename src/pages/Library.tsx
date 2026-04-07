import { useNavigate } from 'react-router-dom'
import { LibraryList } from '../components/LibraryList'

export function LibraryPage() {
  const navigate = useNavigate()

  return (
    <section className="rounded-3xl border border-subtle bg-panel p-4 sm:p-6">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <div className="text-[12px] font-medium tracking-[0.16em] text-dim">LIBRARY</div>
          <h1 className="mt-2 text-[24px] font-semibold tracking-[-0.02em]">Pick a track</h1>
          <p className="mt-1 text-[13px] text-muted">Click any song to play instantly. Audio persists across pages.</p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/player')}
          className="hidden rounded-2xl border border-subtle bg-[#0f0f0f] px-4 py-2 text-[12px] font-semibold transition-transform duration-200 hover:scale-[1.02] active:scale-[0.99] sm:inline-flex"
        >
          Go to Player
        </button>
      </div>

      <div className="h-[min(560px,calc(100vh-220px))]">
        <LibraryList onPick={() => navigate('/player')} />
      </div>
    </section>
  )
}

