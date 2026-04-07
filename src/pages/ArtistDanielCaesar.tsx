import { useNavigate } from 'react-router-dom'

const SPOTIFY_SRC =
  'https://open.spotify.com/embed/artist/20wkVLutqVOYrc0kxFs7rA?utm_source=generator&theme=0'

export function ArtistDanielCaesarPage() {
  const navigate = useNavigate()

  return (
    <section className="rounded-3xl border border-subtle bg-panel p-4 sm:p-6">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <div className="text-[12px] font-medium tracking-[0.16em] text-dim">ARTIST</div>
          <h1 className="mt-2 text-[24px] font-semibold tracking-[-0.02em]">Daniel Caesar</h1>
          <p className="mt-1 text-[13px] text-muted">
            Spotify embed for quick discovery.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/player')}
          className="hidden rounded-2xl border border-subtle bg-[#0f0f0f] px-4 py-2 text-[12px] font-semibold transition-transform duration-200 hover:scale-[1.02] active:scale-[0.99] sm:inline-flex"
        >
          Back to Player
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-subtle bg-[#0f0f0f]">
        <iframe
          data-testid="embed-iframe"
          style={{ borderRadius: 12 }}
          src={SPOTIFY_SRC}
          width="100%"
          height="352"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          title="Daniel Caesar on Spotify"
          allowFullScreen
        />
      </div>

      <div className="mt-4 text-[12px] leading-5 text-dim">
        Tip: If the embed is blocked by network policy, open the artist in Spotify directly.
      </div>
    </section>
  )
}

