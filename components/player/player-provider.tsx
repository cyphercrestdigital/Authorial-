'use client'

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'

export type Track = {
  id: string
  title: string
  subtitle: string
  cover?: string
  src: string
  live?: boolean
}

type PlayerContextValue = {
  current: Track | null
  isPlaying: boolean
  progress: number
  duration: number
  play: (track: Track) => void
  toggle: () => void
  seek: (seconds: number) => void
  close: () => void
}

const PlayerContext = createContext<PlayerContextValue | null>(null)

export function usePlayer() {
  const ctx = useContext(PlayerContext)
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider')
  return ctx
}

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [current, setCurrent] = useState<Track | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    audioRef.current = new Audio()
    const audio = audioRef.current

    const onTime = () => setProgress(audio.currentTime)
    const onMeta = () => setDuration(audio.duration || 0)
    const onEnd = () => setIsPlaying(false)
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)

    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('loadedmetadata', onMeta)
    audio.addEventListener('ended', onEnd)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)

    return () => {
      audio.pause()
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('loadedmetadata', onMeta)
      audio.removeEventListener('ended', onEnd)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
    }
  }, [])

  const play = (track: Track) => {
    const audio = audioRef.current
    if (!audio) return
    if (current?.id === track.id) {
      void audio.play()
      return
    }
    setCurrent(track)
    setProgress(0)
    setDuration(0)
    audio.src = track.src
    audio.load()
    void audio.play().catch(() => setIsPlaying(false))
  }

  const toggle = () => {
    const audio = audioRef.current
    if (!audio || !current) return
    if (audio.paused) void audio.play()
    else audio.pause()
  }

  const seek = (seconds: number) => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = seconds
    setProgress(seconds)
  }

  const close = () => {
    const audio = audioRef.current
    if (audio) {
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
    }
    setCurrent(null)
    setIsPlaying(false)
    setProgress(0)
    setDuration(0)
  }

  return (
    <PlayerContext.Provider
      value={{ current, isPlaying, progress, duration, play, toggle, seek, close }}
    >
      {children}
    </PlayerContext.Provider>
  )
}
