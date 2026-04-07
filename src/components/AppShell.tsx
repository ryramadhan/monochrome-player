import React from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAudioPlayer } from '../context/AudioPlayerContext'
import { LibraryList } from './LibraryList'

function NavItem({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          'rounded-full border px-3 py-1.5 text-[12px] font-medium tracking-[-0.01em]',
          'transition-colors duration-200 hover:bg-[rgba(245,245,245,0.04)]',
          isActive ? 'border-[rgba(245,245,245,0.16)] bg-[rgba(245,245,245,0.04)]' : 'border-subtle text-muted',
        ].join(' ')
      }
    >
      {children}
    </NavLink>
  )
}

function MiniNowPlaying() {
  const { activeSong, isPlaying, toggle, currentTime, duration } = useAudioPlayer()
  const location = useLocation()
  const navigate = useNavigate()

  // Avoid duplicating controls on Player screen (keep it clean)
  if (location.pathname === '/player') return null

  const pct = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0

  return (
    <div className="fixed inset-x-3 bottom-3 z-50 md:hidden">
      <div className="rounded-2xl border border-subtle bg-[#111] p-3 backdrop-blur">
        <div
          role="button"
          tabIndex={0}
          onClick={() => navigate('/player')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') navigate('/player')
          }}
          className="mb-2 flex w-full items-center gap-3 rounded-xl text-left outline-none focus-visible:ring-2 focus-visible:ring-[rgba(245,245,245,0.14)]"
        >
          <img
            src={activeSong.coverSrc}
            alt=""
            className="h-10 w-10 shrink-0 rounded-xl border border-subtle object-cover"
            draggable={false}
          />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-medium">{activeSong.title}</div>
            <div className="mt-0.5 truncate text-[12px] text-dim">{activeSong.artist}</div>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              void toggle()
            }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-subtle bg-panel transition-transform duration-200 hover:scale-[1.02] active:scale-[0.99]"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M7 5h3v14H7V5Zm7 0h3v14h-3V5Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M8 5v14l12-7-12-7Z" />
              </svg>
            )}
          </button>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[rgba(245,245,245,0.10)]">
          <div
            className="h-full bg-[rgba(245,245,245,0.26)] transition-[width] duration-200"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  )
}

export function AppShell() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-subtle bg-[#0f0f0f]/85 backdrop-blur">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-3 rounded-full border border-subtle bg-[#0f0f0f] px-3 py-2 transition-colors hover:bg-[rgba(245,245,245,0.04)]"
          >
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#f5f5f5]" />
            <span className="text-[13px] font-semibold tracking-[-0.01em]">Monochrome Player</span>
          </button>

          <nav className="flex items-center gap-2">
            <NavItem to="/">Home</NavItem>
            <NavItem to="/player">Player</NavItem>
            <NavItem to="/library">Library</NavItem>
            <NavItem to="/artist/daniel-caesar">Daniel Caesar</NavItem>
            <NavItem to="/artist/lana-del-rey">Lana Del Rey</NavItem>
            <NavItem to="/album/drake">Drake</NavItem>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1200px] px-4 pb-24 pt-6 md:pb-10">
        <div className="grid gap-6 md:grid-cols-[340px_1fr]">
          <aside className="hidden min-h-0 md:block">
            <div className="h-[calc(100vh-140px)] rounded-3xl border border-subtle bg-panel p-4">
              <LibraryList
                compact
                onPick={() => {
                  // keep user in the main area
                  navigate('/player')
                }}
              />
            </div>
          </aside>

          <div className="min-w-0">
            <Outlet />
          </div>
        </div>
      </main>

      <MiniNowPlaying />
    </div>
  )
}

