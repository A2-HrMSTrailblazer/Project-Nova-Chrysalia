import { computed, ref } from 'vue'
import { load, save } from './storage'

const KEY = 'nova-chrysalia:text-size'
const SIZES = [90, 100, 115, 130, 150]

const saved = Number(load(KEY))
const size = ref(SIZES.includes(saved) ? saved : 100)

function step(by: 1 | -1) {
  const next = SIZES[SIZES.indexOf(size.value) + by]
  if (!next) return
  size.value = next
  save(KEY, String(next))
}

/** Diary text size, as a percentage of the normal size. */
export function useTextSize() {
  return {
    size,
    canShrink: computed(() => size.value > SIZES[0]),
    canGrow: computed(() => size.value < SIZES[SIZES.length - 1]),
    shrink: () => step(-1),
    grow: () => step(1),
  }
}
