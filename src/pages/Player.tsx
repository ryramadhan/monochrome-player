import { Player } from '../components/Player'
import { LibraryList } from '../components/LibraryList'

export function PlayerPage() {
  return (
    <div className="space-y-6">
      <Player />

      <section className="rounded-3xl border border-subtle bg-panel p-4 md:hidden">
        <LibraryList />
      </section>
    </div>
  )
}

