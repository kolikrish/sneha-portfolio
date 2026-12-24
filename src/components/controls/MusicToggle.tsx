import { useEffect, useRef, useState } from 'react'
import musicTrack from '@/assets/audio/pass-cutted-version.mp3'
import '@/components/controls/MusicToggle.scss'

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    let cancelled = false
    const start = async () => {
      try {
        await audio.play()
        if (!cancelled) setPlaying(true)
      } catch {
        // Browsers may require a gesture before starting audio.
        if (!cancelled) setPlaying(false)
      }
    }

    void start()
    return () => {
      cancelled = true
    }
  }, [])

  const togglePlayback = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        await audio.play()
        setPlaying(true)
      } catch {
        setPlaying(false)
      }
    } else {
      audio.pause()
      setPlaying(false)
    }
  }

  return (
    <>
      <audio ref={audioRef} src={musicTrack} loop preload="auto" />
      <button
        type="button"
        className="music-toggle"
        onClick={togglePlayback}
        aria-label={playing ? 'Stop background music' : 'Play background music'}
        aria-pressed={playing}
        data-cursor-interactive="true"
        data-cursor-hide="true"
      >
        <span className={`music-toggle__indicator${playing ? ' is-playing' : ''}`} aria-hidden="true" />
        {playing ? 'Music on' : 'Music off'}
      </button>
    </>
  )
}
