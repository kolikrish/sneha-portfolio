import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from 'react'

const STORAGE_KEY = 'sneha-hero-first-name'
const MAX_LENGTH = 24

function loadSavedName(): string {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? raw.trim().slice(0, MAX_LENGTH) : ''
  } catch {
    return ''
  }
}

function saveName(value: string) {
  try {
    if (value) {
      window.localStorage.setItem(STORAGE_KEY, value)
    } else {
      window.localStorage.removeItem(STORAGE_KEY)
    }
  } catch {
    // Ignore storage quota or private-mode failures
  }
}

export function NameSlot() {
  const [name, setName] = useState<string>(() =>
    typeof window !== 'undefined' ? loadSavedName() : '',
  )
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState('')
  const [commitCount, setCommitCount] = useState(0)

  const slotRef = useRef<HTMLElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const mergedTextRef = useRef<HTMLSpanElement>(null)
  const skipBlurCommitRef = useRef(false)

  const applyFit = useCallback(() => {
    const el = slotRef.current
    if (!el) return

    // Temporarily measure at full scale (--fit: 1) so resize can grow back cleanly
    el.style.setProperty('--fit', '1')
    const measureTarget = name && !isEditing && mergedTextRef.current ? mergedTextRef.current : el
    const naturalWidth = measureTarget.scrollWidth
    const rect = el.getBoundingClientRect()

    if (!naturalWidth) return

    const viewportW = window.innerWidth
    const padX = Math.max(24, Math.min(60, viewportW * 0.032))
    const isDesktop = window.matchMedia(
      '(min-width: 1025px), (min-width: 810px) and (min-aspect-ratio: 4 / 3)',
    ).matches

    const availableWidth = isDesktop
      ? Math.max(120, viewportW - padX - rect.left)
      : Math.max(160, viewportW - padX * 2)

    const nextFit = Math.min(1, Math.max(0.32, availableWidth / naturalWidth))
    el.style.setProperty('--fit', nextFit.toFixed(4))
  }, [isEditing, name])

  useLayoutEffect(() => {
    applyFit()
  }, [applyFit, commitCount, draft])

  useEffect(() => {
    const handleResize = () => applyFit()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [applyFit])

  useEffect(() => {
    if (!isEditing) return
    const input = inputRef.current
    if (input) {
      input.focus()
      const len = input.value.length
      input.setSelectionRange(len, len)
    }
  }, [isEditing])

  const startEditing = () => {
    skipBlurCommitRef.current = false
    setDraft(name)
    setIsEditing(true)
  }

  const commitDraft = () => {
    if (skipBlurCommitRef.current) {
      skipBlurCommitRef.current = false
      return
    }
    const cleaned = draft.trim().replace(/\s+/g, ' ').slice(0, MAX_LENGTH)
    setIsEditing(false)
    setName(cleaned)
    saveName(cleaned)
    if (cleaned) {
      setCommitCount((c) => c + 1)
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      commitDraft()
    } else if (event.key === 'Escape') {
      event.preventDefault()
      skipBlurCommitRef.current = true
      setIsEditing(false)
      setDraft(name)
    }
  }

  if (isEditing) {
    const dynamicLen = Math.max(1, draft.length)
    return (
      <span
        ref={(el) => {
          slotRef.current = el
        }}
        className="hero-placeholder hero-slot-editing"
        data-cursor-interactive="true"
      >
        <span className="hero-slot-brace" aria-hidden="true">
          {'{{ '}
        </span>
        <input
          ref={inputRef}
          id="hero-first-name"
          name="firstName"
          type="text"
          className="hero-slot-input"
          value={draft}
          maxLength={MAX_LENGTH}
          aria-label="your first name"
          autoComplete="given-name"
          spellCheck={false}
          style={{ '--len': dynamicLen } as CSSProperties}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={commitDraft}
        />
        <span className="hero-slot-brace" aria-hidden="true">
          {' }}'}
        </span>
      </span>
    )
  }

  if (name) {
    return (
      <button
        ref={(el) => {
          slotRef.current = el
        }}
        type="button"
        className="hero-slot-btn hero-word--merged"
        aria-label={`change your name, ${name.toLowerCase()}`}
        data-cursor-interactive="true"
        data-cursor-tone="purple"
        onClick={startEditing}
      >
        <span key={`${name}-${commitCount}`} ref={mergedTextRef} className="hero-merged__rise">
          {name.toUpperCase()}
        </span>
      </button>
    )
  }

  return (
    <button
      ref={(el) => {
        slotRef.current = el
      }}
      type="button"
      className="hero-slot-btn hero-placeholder"
      aria-label="type your first name"
      data-cursor-interactive="true"
      onClick={startEditing}
    >
      {'{{ first name'}
      <span className="hero-slot-caret" aria-hidden="true" />
      {' }}'}
    </button>
  )
}
