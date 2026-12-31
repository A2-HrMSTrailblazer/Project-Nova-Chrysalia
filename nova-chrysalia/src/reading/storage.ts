// Browsers can block storage (private windows, strict settings). Reading should
// still work then, just without remembering anything.
export function load(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Nothing to do: the setting lasts until the page closes.
  }
}
