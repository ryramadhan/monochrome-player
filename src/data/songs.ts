import cover01 from '../assets/covers/cover-01.svg'
import cover02 from '../assets/covers/cover-02.svg'
import cover03 from '../assets/covers/cover-03.svg'
import cover04 from '../assets/covers/cover-04.svg'

export type Song = {
  id: string
  title: string
  artist: string
  audioSrc: string
  coverSrc: string
}

export const songs: Song[] = [
  {
    id: 'noir-01',
    title: 'Static Bloom',
    artist: 'Midnight Patterns',
    audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverSrc: cover01,
  },
  {
    id: 'noir-02',
    title: 'Greyline',
    artist: 'Minimal Drift',
    audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    coverSrc: cover02,
  },
  {
    id: 'noir-03',
    title: 'Soft Current',
    artist: 'Monochrome Atlas',
    audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    coverSrc: cover03,
  },
  {
    id: 'noir-04',
    title: 'Glass Frequency',
    artist: 'Quiet Systems',
    audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    coverSrc: cover04,
  },
]

