import type { Directive } from 'vue'

const observers = new WeakMap<HTMLElement, IntersectionObserver>()

/** Fades an element in the first time it scrolls into view. Styles are in style.css. */
export const vReveal: Directive<HTMLElement> = {
  // Set before insertion, so the element never flashes in and out again.
  created: el => el.classList.add('reveal'),
  mounted(el) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.classList.add('visible')
        observer.disconnect()
      },
      { rootMargin: '0px 0px -60px 0px' },
    )
    observer.observe(el)
    observers.set(el, observer)
  },
  unmounted: el => observers.get(el)?.disconnect(),
}
