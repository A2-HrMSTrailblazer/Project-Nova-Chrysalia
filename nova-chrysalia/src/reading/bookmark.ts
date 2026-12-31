import { onMounted, onUnmounted, watch } from 'vue'
import { load, save } from './storage'

const KEY = 'nova-chrysalia:bookmark'

/** Saved by paragraph, not pixels, so it survives a new text size or screen. */
interface Bookmark {
  entryId: string
  /** Counts from 1; 0 means the top of the entry. */
  paragraph: number
}

export const paragraphId = (paragraph: number) => `p-${paragraph}`

export function loadBookmark(): Bookmark | null {
  try {
    const saved = JSON.parse(load(KEY) ?? 'null')
    const valid = typeof saved?.entryId === 'string' && Number.isInteger(saved.paragraph)
    return valid ? saved : null
  } catch {
    return null
  }
}

/** Keeps the bookmark on the paragraph at the top of the screen. */
export function useBookmark(entryId: () => string) {
  let paragraph = 0
  let frame = 0

  function store() {
    save(KEY, JSON.stringify({ entryId: entryId(), paragraph } satisfies Bookmark))
  }

  function update() {
    frame = 0
    const paragraphs = Array.from(document.querySelectorAll('.diary-body p'))
    const index = paragraphs.findIndex(p => p.getBoundingClientRect().bottom > 120)
    // Past the last paragraph, stay on it. On the first, reopen at the title.
    const current = index === -1 ? paragraphs.length : index === 0 ? 0 : index + 1
    if (current === paragraph) return
    paragraph = current
    store()
  }

  function onScroll() {
    frame ||= requestAnimationFrame(update)
  }

  watch(
    entryId,
    () => {
      paragraph = 0
      store()
    },
    { immediate: true },
  )

  onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
    cancelAnimationFrame(frame)
  })
}
