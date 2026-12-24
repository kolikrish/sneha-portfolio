import { useEffect, useLayoutEffect, useRef, type CSSProperties } from 'react'
import '@/components/animations/Preloader.scss'

declare global {
  interface Window {
    __plActive?: boolean
    __plRelease?: () => void
  }
}

interface PhotoConfig {
  src: string
  w: number
  h: number
  fx: number
  fy: number
  z: number
}

type Beat =
  | {
      kind: 'word'
      ms: number
      word: string
      full?: boolean
      invert?: boolean
    }
  | {
      kind: 'photo'
      ms: number
      photo: keyof typeof PRELOADER_PHOTOS
      flip?: boolean
      invert?: boolean
    }

/**
 * Swap any entry below with your own image in `public/` (e.g. '/preloader-drive.webp')
 * to replace the default monochrome shutter-cut crops of the existing hero image.
 */
const PRELOADER_PHOTOS: Record<'drive' | 'scarf' | 'paris' | 'porsche', PhotoConfig> = {
  drive: { src: '/assets/images/portfolio/7.jpeg', w: 1200, h: 1500, fx: 0.45, fy: 0.35, z: 1.15 },
  scarf: { src: '/assets/images/portfolio/4.jpeg', w: 1080, h: 1920, fx: 0.5, fy: 0.42, z: 1.15 },
  paris: { src: '/assets/images/portfolio/5.jpeg', w: 1200, h: 800, fx: 0.5, fy: 0.45, z: 1.2 },
  porsche: { src: '/assets/images/portfolio/8.jpeg', w: 1200, h: 1600, fx: 0.55, fy: 0.42, z: 1.15 },
}

// Inline 256×256 SVG film-grain tile (works offline with zero extra image files)
const GRAIN_DATA_URL =
  'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27256%27 height=%27256%27%3E%3Cfilter id=%27g%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.85%27 numOctaves=%272%27 stitchTiles=%27stitch%27/%3E%3CfeColorMatrix type=%27saturate%27 values=%270%27/%3E%3C/filter%3E%3Crect width=%27256%27 height=%27256%27 filter=%27url(%23g)%27 opacity=%270.85%27/%3E%3C/svg%3E")'

// 31-beat accelerando sequence & millisecond timings (3,730 ms total)
const BEATS: Beat[] = [
  { kind: 'word', ms: 420, word: 'NEED' },
  { kind: 'photo', ms: 360, photo: 'drive' },
  { kind: 'word', ms: 310, word: 'MONEY' },
  { kind: 'photo', ms: 270, photo: 'scarf' },
  { kind: 'word', ms: 230, word: 'FOR' },
  { kind: 'photo', ms: 200, photo: 'paris' },
  { kind: 'word', ms: 170, word: 'MY' },
  { kind: 'photo', ms: 150, photo: 'porsche' },
  { kind: 'word', ms: 190, word: 'PORSCHE', full: true },
  { kind: 'photo', ms: 110, photo: 'drive' },
  { kind: 'word', ms: 90, word: 'NEED' },
  { kind: 'photo', ms: 80, photo: 'scarf', flip: true },
  { kind: 'word', ms: 70, word: 'MONEY' },
  { kind: 'photo', ms: 60, photo: 'paris' },
  { kind: 'word', ms: 60, word: 'FOR', invert: true },
  { kind: 'photo', ms: 60, photo: 'porsche' },
  { kind: 'word', ms: 60, word: 'MY' },
  { kind: 'photo', ms: 60, photo: 'drive', flip: true },
  { kind: 'word', ms: 60, word: 'PORSCHE' },
  { kind: 'photo', ms: 60, photo: 'scarf', invert: true },
  { kind: 'word', ms: 60, word: 'NEED', invert: true },
  { kind: 'photo', ms: 60, photo: 'paris' },
  { kind: 'word', ms: 60, word: 'MONEY' },
  { kind: 'photo', ms: 60, photo: 'porsche' },
  { kind: 'word', ms: 60, word: 'FOR' },
  { kind: 'photo', ms: 60, photo: 'drive', invert: true },
  { kind: 'word', ms: 60, word: 'MY', invert: true },
  { kind: 'photo', ms: 60, photo: 'scarf' },
  { kind: 'word', ms: 60, word: 'PORSCHE' },
  { kind: 'photo', ms: 60, photo: 'paris' },
  { kind: 'word', ms: 60, word: 'NEED', invert: true },
]

function measureCapRatio(): number {
  try {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    if (!ctx) return 0.79
    ctx.font = '400 100px Impact, "Anton", "Arial Narrow", sans-serif'
    const ascent = ctx.measureText('H').actualBoundingBoxAscent
    return ascent > 0 ? ascent / 100 : 0.79
  } catch {
    return 0.79
  }
}

function createShutterSynth() {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AudioCtx) return null

  let ctx: AudioContext | null = null
  let noiseBuf: AudioBuffer | null = null
  let ready = false

  const init = async () => {
    try {
      ctx = new AudioCtx()
      const sampleRate = ctx.sampleRate
      noiseBuf = ctx.createBuffer(1, Math.floor(sampleRate * 0.08), sampleRate)
      const data = noiseBuf.getChannelData(0)
      for (let i = 0; i < data.length; i++) {
        data[i] = Math.random() * 2 - 1
      }
      await Promise.race([
        ctx.resume(),
        new Promise<void>((resolve) => setTimeout(resolve, 150)),
      ])
      ready = ctx.state === 'running'
    } catch {
      ready = false
    }
  }

  const triggerBurst = (
    startOffset: number,
    freq: number,
    q: number,
    gainVal: number,
    durSec: number,
  ) => {
    if (!ctx || !noiseBuf || !ready) return
    const t = ctx.currentTime + startOffset
    const src = ctx.createBufferSource()
    src.buffer = noiseBuf

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = freq
    filter.Q.value = q

    const gain = ctx.createGain()
    // Master 0.8 × shutter 1.9, kept tasteful via soft cap
    const peak = Math.min(1, gainVal * 0.36)
    gain.gain.setValueAtTime(peak, t)
    gain.gain.exponentialRampToValueAtTime(0.001, t + durSec)

    src.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)
    src.start(t)
    src.stop(t + durSec + 0.01)
  }

  const click = (beatMs: number) => {
    if (!ready || !ctx) return
    // Open click
    triggerBurst(0, 3800, 6, 1.4, 0.018)
    triggerBurst(0, 900, 3, 0.8, 0.012)
    // Close click
    const closeDelay = Math.min(0.045, (beatMs / 1000) * 0.45)
    triggerBurst(closeDelay, 2400, 5, 1.0, 0.025)
    triggerBurst(closeDelay, 600, 2, 0.6, 0.02)
  }

  const close = () => {
    try {
      ctx?.close()
    } catch {
      // Ignore close error
    }
    ctx = null
    ready = false
  }

  return { init, click, close }
}

interface PreloaderProps {
  onComplete: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const probeRef = useRef<HTMLSpanElement>(null)
  const barTopRef = useRef<HTMLSpanElement>(null)
  const barBotRef = useRef<HTMLSpanElement>(null)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useLayoutEffect(() => {
    document.documentElement.classList.remove('pl-cover')
  }, [])

  useEffect(() => {
    const root = rootRef.current
    const frame = frameRef.current
    const probe = probeRef.current
    const barTop = barTopRef.current
    const barBot = barBotRef.current
    if (!root || !frame || !probe || !barTop || !barBot) return

    let cancelled = false
    const timers: number[] = []
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms)
      timers.push(id)
      return id
    }

    const capRatio = measureCapRatio()
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const synth = reducedMotion ? null : createShutterSynth()

    const setBars = (scaleY: number) => {
      const transform = `scaleY(${scaleY.toFixed(4)})`
      barTop.style.transform = transform
      barBot.style.transform = transform
    }

    const renderWord = (word: string, opts?: { full?: boolean; invert?: boolean }) => {
      frame.className = `pl-frame ${opts?.invert ? 'is-purple' : 'is-black'}`
      probe.textContent = word
      const vw = window.innerWidth
      const vh = window.innerHeight
      const probeW = probe.getBoundingClientRect().width || 300
      const targetW = (opts?.full ? 1.0 : 0.9) * vw
      const targetH = (opts?.full ? 1.0 : 0.76) * vh
      const fontSize = Math.min((100 * targetW) / probeW, targetH / capRatio)

      const span = document.createElement('span')
      span.className = 'pl-word'
      span.textContent = word
      span.style.fontSize = `${fontSize.toFixed(2)}px`
      frame.replaceChildren(span)
    }

    const renderPhoto = (
      key: keyof typeof PRELOADER_PHOTOS,
      opts?: { flip?: boolean; invert?: boolean },
    ) => {
      frame.className = 'pl-frame is-black'
      const photo = PRELOADER_PHOTOS[key]
      const vw = window.innerWidth
      const vh = window.innerHeight

      // Focal-point cover calculation
      const scale = Math.max(vw / photo.w, vh / photo.h) * photo.z
      const bw = photo.w * scale
      const bh = photo.h * scale
      const bx = Math.min(0, Math.max(vw - bw, vw / 2 - photo.fx * bw))
      const by = Math.min(0, Math.max(vh - bh, vh / 2 - photo.fy * bh))

      const cut = document.createElement('div')
      cut.className = `pl-cut${opts?.flip ? ' is-flip' : ''}${opts?.invert ? ' is-invert' : ''}`
      cut.style.backgroundImage = `url("${photo.src}")`
      cut.style.backgroundSize = `${bw.toFixed(1)}px ${bh.toFixed(1)}px`
      cut.style.backgroundPosition = `${bx.toFixed(1)}px ${by.toFixed(1)}px`
      cut.style.setProperty('--grain-x', `${Math.floor(256 * Math.random())}px`)
      cut.style.setProperty('--grain-y', `${Math.floor(256 * Math.random())}px`)
      frame.replaceChildren(cut)
    }

    const finish = () => {
      if (cancelled) return
      synth?.close()
      window.__plRelease?.()
      onCompleteRef.current()
    }

    const preloadAssets = async () => {
      const uniqueSrcs = Array.from(new Set(Object.values(PRELOADER_PHOTOS).map((p) => p.src)))
      const fontReady = document.fonts?.load('400 100px Impact').catch(() => undefined)
      const imgReady = uniqueSrcs.map((src) => {
        const img = new Image()
        img.src = src
        return img.decode().catch(() => undefined)
      })
      await Promise.race([
        Promise.all([fontReady, ...imgReady, synth?.init()]),
        new Promise<void>((resolve) => later(resolve, 1500)),
      ])
    }

    // Reduced-motion path: final inverted frame + 12% letterbox bars, cross-fade directly to hero
    if (reducedMotion) {
      renderWord('NEED', { invert: true })
      setBars(0.24)
      later(() => {
        if (cancelled) return
        root.classList.add('is-fading')
        later(finish, 500)
      }, 420)
      return () => {
        cancelled = true
        for (const id of timers) window.clearTimeout(id)
      }
    }

    preloadAssets().then(() => {
      if (cancelled) return

      let elapsed = 0
      const lastIndex = BEATS.length - 1

      BEATS.forEach((beat, idx) => {
        later(() => {
          if (cancelled) return
          const progress = idx / lastIndex
          // Letterbox ramps smoothly to 12% top + 12% bottom (scaleY 0.24 on each 50% bar)
          setBars(0.24 * progress)

          if (beat.kind === 'word') {
            renderWord(beat.word, { full: beat.full, invert: beat.invert })
          } else {
            renderPhoto(beat.photo, { flip: beat.flip, invert: beat.invert })
            synth?.click(beat.ms)
          }
        }, elapsed)
        elapsed += beat.ms
      })

      // Cinema shutter exit: snap closed -> reveal hero underneath -> retract outward
      later(() => {
        if (cancelled) return
        barTop.classList.add('is-closing')
        barBot.classList.add('is-closing')
        setBars(1)

        later(() => {
          if (cancelled) return
          root.classList.add('on')
          frame.replaceChildren()
          barTop.classList.remove('is-closing')
          barBot.classList.remove('is-closing')

          // Two frames ensure transparent background paints before shutter opens
          window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => {
              if (cancelled) return
              barTop.classList.add('is-opening')
              barBot.classList.add('is-opening')
              setBars(0)
              later(finish, 560)
            })
          })
        }, 190)
      }, elapsed)
    })

    return () => {
      cancelled = true
      synth?.close()
      for (const id of timers) window.clearTimeout(id)
    }
  }, [])

  return (
    <div
      id="preloader"
      ref={rootRef}
      style={{ '--pl-grain-url': GRAIN_DATA_URL } as CSSProperties}
      aria-hidden="true"
    >
      <div ref={frameRef} className="pl-frame is-black" />
      <span ref={probeRef} className="pl-probe" />
      <span ref={barTopRef} className="pl-bar pl-bar--t" />
      <span ref={barBotRef} className="pl-bar pl-bar--b" />
    </div>
  )
}
