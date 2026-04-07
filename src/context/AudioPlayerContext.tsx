import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { Song } from '../data/songs'
import { songs as defaultQueue } from '../data/songs'

type AudioPlayerState = {
  queue: Song[]
  activeIndex: number
  activeSong: Song
  isPlaying: boolean
  volume: number
  currentTime: number
  duration: number
  isReady: boolean
}

type AudioPlayerActions = {
  play: () => Promise<void>
  pause: () => void
  toggle: () => Promise<void>
  next: () => Promise<void>
  prev: () => Promise<void>
  seek: (timeSeconds: number) => void
  setVolume: (volume01: number) => void
  setQueueAndPlay: (songs: Song[], index: number) => Promise<void>
  playIndex: (index: number) => Promise<void>
}

type AudioPlayerContextValue = AudioPlayerState & AudioPlayerActions

const AudioPlayerContext = createContext<AudioPlayerContextValue | null>(null)

function clamp01(v: number) {
  if (Number.isNaN(v)) return 0
  return Math.min(1, Math.max(0, v))
}

function clamp(v: number, min: number, max: number) {
  if (Number.isNaN(v)) return min
  return Math.min(max, Math.max(min, v))
}

async function safePlay(audio: HTMLAudioElement) {
  try {
    await audio.play()
  } catch {
    // Autoplay / gesture restrictions — ignore silently.
  }
}

export function AudioPlayerProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const rafRef = useRef<number | null>(null)
  const activeIndexRef = useRef(0)
  const queueLenRef = useRef(0)
  const shouldAutoPlayNextLoadRef = useRef(false)

  const [queue, setQueue] = useState<Song[]>(defaultQueue)
  const [activeIndex, setActiveIndex] = useState(0)

  const [isReady, setIsReady] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolumeState] = useState(0.9)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const activeSong = queue[Math.min(activeIndex, queue.length - 1)] ?? defaultQueue[0]

  useEffect(() => {
    activeIndexRef.current = activeIndex
    queueLenRef.current = queue.length
  }, [activeIndex, queue.length])

  if (!audioRef.current) {
    const audio = new Audio()
    audio.preload = 'auto'
    audioRef.current = audio
  }

  const stopRaf = () => {
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }

  const startRaf = () => {
    stopRaf()
    const tick = () => {
      const audio = audioRef.current
      if (audio) setCurrentTime(audio.currentTime || 0)
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
  }

  const loadSong = async (song: Song, shouldPlay: boolean) => {
    const audio = audioRef.current!
    setIsReady(false)
    stopRaf()
    setCurrentTime(0)
    setDuration(0)

    // Swap source (fade visuals handled by UI)
    audio.src = song.audioSrc
    audio.load()

    // Keep current volume instantly (no "jump")
    audio.volume = clamp01(volume)

    if (shouldPlay) {
      await safePlay(audio)
    }
  }

  // Initial + whenever song changes
  useEffect(() => {
    const shouldPlay = shouldAutoPlayNextLoadRef.current || isPlaying
    shouldAutoPlayNextLoadRef.current = false
    void loadSong(activeSong, shouldPlay)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSong.id])

  // Hook audio element events once
  useEffect(() => {
    const audio = audioRef.current!

    const onPlay = () => {
      setIsPlaying(true)
      startRaf()
    }
    const onPause = () => {
      setIsPlaying(false)
      stopRaf()
    }
    const onLoaded = () => {
      setIsReady(true)
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0)
      setCurrentTime(audio.currentTime || 0)
      if (!audio.paused) startRaf()
    }
    const onEnded = () => {
      // Auto-next
      void (async () => {
        const len = queueLenRef.current || 1
        const nextIndex = (activeIndexRef.current + 1) % len
        shouldAutoPlayNextLoadRef.current = true
        setIsPlaying(true)
        setActiveIndex(nextIndex)
      })()
    }

    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('loadedmetadata', onLoaded)
    audio.addEventListener('durationchange', onLoaded)
    audio.addEventListener('ended', onEnded)

    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('loadedmetadata', onLoaded)
      audio.removeEventListener('durationchange', onLoaded)
      audio.removeEventListener('ended', onEnded)
      stopRaf()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Keep volume in sync
  useEffect(() => {
    const audio = audioRef.current
    if (audio) audio.volume = clamp01(volume)
  }, [volume])

  const actions: AudioPlayerActions = useMemo(
    () => ({
      play: async () => {
        await safePlay(audioRef.current!)
      },
      pause: () => {
        audioRef.current!.pause()
      },
      toggle: async () => {
        const audio = audioRef.current!
        if (audio.paused) await safePlay(audio)
        else audio.pause()
      },
      next: async () => {
        const nextIndex = (activeIndex + 1) % queue.length
        shouldAutoPlayNextLoadRef.current = true
        setIsPlaying(true)
        setActiveIndex(nextIndex)
      },
      prev: async () => {
        const audio = audioRef.current!
        if (audio.currentTime > 2.5) {
          audio.currentTime = 0
          return
        }
        const prevIndex = (activeIndex - 1 + queue.length) % queue.length
        shouldAutoPlayNextLoadRef.current = true
        setIsPlaying(true)
        setActiveIndex(prevIndex)
      },
      seek: (timeSeconds: number) => {
        const audio = audioRef.current!
        const d = Number.isFinite(audio.duration) ? audio.duration : duration
        audio.currentTime = clamp(timeSeconds, 0, Math.max(0, d || 0))
        setCurrentTime(audio.currentTime || 0)
      },
      setVolume: (volume01: number) => {
        setVolumeState(clamp01(volume01))
      },
      setQueueAndPlay: async (songs: Song[], index: number) => {
        const safeIndex = clamp(index, 0, Math.max(0, songs.length - 1))
        setQueue(songs)
        setActiveIndex(safeIndex)
        setIsPlaying(true)
        shouldAutoPlayNextLoadRef.current = true
      },
      playIndex: async (index: number) => {
        const safeIndex = clamp(index, 0, Math.max(0, queue.length - 1))
        setActiveIndex(safeIndex)
        setIsPlaying(true)
        shouldAutoPlayNextLoadRef.current = true
      },
    }),
    [activeIndex, duration, queue.length]
  )

  const value: AudioPlayerContextValue = {
    queue,
    activeIndex,
    activeSong,
    isPlaying,
    volume,
    currentTime,
    duration,
    isReady,
    ...actions,
  }

  return <AudioPlayerContext.Provider value={value}>{children}</AudioPlayerContext.Provider>
}

export function useAudioPlayer() {
  const ctx = useContext(AudioPlayerContext)
  if (!ctx) throw new Error('useAudioPlayer must be used within AudioPlayerProvider')
  return ctx
}

