import { useNavigate } from 'react-router-dom'

export function HomePage() {
  const navigate = useNavigate()

  return (
    <section className="rounded-3xl border border-subtle bg-panel p-6 sm:p-10">
      <div className="mx-auto max-w-[720px]">
        <div className="mb-4 text-[12px] font-medium tracking-[0.16em] text-dim">PORTFOLIO FRONTEND</div>
        <h1 className="text-balance text-[34px] font-semibold tracking-[-0.03em] sm:text-[44px]">
          Minimalist Music Player
          <span className="text-muted"> built for focus.</span>
        </h1>
        <p className="mt-4 max-w-[58ch] text-[14px] leading-6 text-muted sm:text-[15px]">
          A monochrome, multi-page music player with a persistent audio engine, smooth seeking, and subtle interaction
          details. Clean UI, modern spacing, and zero backend.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => navigate('/player')}
            className="inline-flex items-center justify-center rounded-2xl border border-[rgba(245,245,245,0.14)] bg-[#f5f5f5] px-5 py-3 text-[13px] font-semibold text-[#0f0f0f] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.99]"
          >
            Open Player
          </button>
          <button
            type="button"
            onClick={() => navigate('/library')}
            className="inline-flex items-center justify-center rounded-2xl border border-subtle bg-panel px-5 py-3 text-[13px] font-semibold text-[#f5f5f5] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.99]"
          >
            Browse Library
          </button>
          <button
            type="button"
            onClick={() => navigate('/artist/daniel-caesar')}
            className="inline-flex items-center justify-center rounded-2xl border border-subtle bg-[#0f0f0f] px-5 py-3 text-[13px] font-semibold text-[#f5f5f5] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.99]"
          >
            Daniel Caesar
          </button>
          <button
            type="button"
            onClick={() => navigate('/artist/lana-del-rey')}
            className="inline-flex items-center justify-center rounded-2xl border border-subtle bg-[#0f0f0f] px-5 py-3 text-[13px] font-semibold text-[#f5f5f5] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.99]"
          >
            Lana Del Rey
          </button>
          <button
            type="button"
            onClick={() => navigate('/album/drake')}
            className="inline-flex items-center justify-center rounded-2xl border border-subtle bg-[#0f0f0f] px-5 py-3 text-[13px] font-semibold text-[#f5f5f5] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.99]"
          >
            Drake
          </button>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {[
            { k: 'Global audio', v: 'Music keeps playing across routes.' },
            { k: 'Smooth seeking', v: 'Custom progress with pointer drag.' },
            { k: 'Minimal UI', v: 'Whitespace, thin borders, subtle motion.' },
          ].map((x) => (
            <div key={x.k} className="rounded-2xl border border-subtle bg-[#0f0f0f] p-4">
              <div className="text-[12px] font-medium">{x.k}</div>
              <div className="mt-1 text-[12px] leading-5 text-dim">{x.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

