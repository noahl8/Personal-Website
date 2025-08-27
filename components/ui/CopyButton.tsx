'use client'

import { useEffect, useRef, useState } from 'react'
import { TextMorph } from '@/components/ui/text-morph'

/**
 * Copy text to the clipboard with feature detection and a DOM fallback.
 *
 * @param opts {{ text: string }}
 * @returns {Promise<boolean>} true on success, false on failure
 */
async function copyToClipboard(opts: { text: string }): Promise<boolean> {
  const { text } = opts

  // Prefer the async Clipboard API when available *and* in a secure context (https or localhost)
  if (typeof navigator !== 'undefined' && navigator.clipboard && typeof window !== 'undefined' && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // fall through to fallback
    }
  }

  // Fallback: create a temporary textarea and use execCommand('copy')
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.top = '0'
    ta.style.left = '0'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.focus()
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch {
    return false
  }
}

/**
 * Get the current absolute URL on the client.
 * Returns '' until mounted (so we never touch window during SSR).
 *
 * @returns {string}
 */
function useCurrentUrl(): string {
  const [url, setUrl] = useState('')
  useEffect(() => {
    setUrl(window.location.href)
  }, [])
  return url
}

/**
 * A button that copies the current page URL and shows transient feedback.
 *
 * @returns {JSX.Element}
 */
export function CopyButton() {
  const currentUrl = useCurrentUrl()
  const [label, setLabel] = useState<'Copy' | 'Copied' | 'Failed'>('Copy')
  const [busy, setBusy] = useState(false)

  // keep one timer; clear on unmount or when label changes
  const timerRef = useRef<number | null>(null)
  useEffect(() => {
    if (label === 'Copy') return
    timerRef.current = window.setTimeout(() => setLabel('Copy'), 2000)
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
        timerRef.current = null
      }
    }
  }, [label])

  return (
    <button
      type="button"
      aria-live="polite"
      aria-busy={busy || undefined}
      disabled={busy || !currentUrl}
      className="font-base flex items-center gap-1 text-center text-sm text-zinc-500 transition-colors disabled:opacity-60 dark:text-zinc-400"
      onClick={async () => {
        if (!currentUrl) return
        setBusy(true)
        const ok = await copyToClipboard({ text: currentUrl })
        setLabel(ok ? 'Copied' : 'Failed')
        setBusy(false)
      }}
      title="Copy page URL"
    >
      <TextMorph>{label}</TextMorph>
      <span>URL</span>
    </button>
  )
}
