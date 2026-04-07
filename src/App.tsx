import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { AlbumDrakePage } from './pages/AlbumDrake'
import { ArtistDanielCaesarPage } from './pages/ArtistDanielCaesar'
import { ArtistLanaDelReyPage } from './pages/ArtistLanaDelRey'
import { HomePage } from './pages/Home'
import { LibraryPage } from './pages/Library'
import { PlayerPage } from './pages/Player'

export function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/player" element={<PlayerPage />} />
        <Route path="/library" element={<LibraryPage />} />
        <Route path="/artist/daniel-caesar" element={<ArtistDanielCaesarPage />} />
        <Route path="/artist/lana-del-rey" element={<ArtistLanaDelReyPage />} />
        <Route path="/album/drake" element={<AlbumDrakePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

