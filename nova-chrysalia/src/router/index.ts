import { createRouter, createWebHistory } from 'vue-router'
import { loadBookmark, paragraphId } from '@/reading/bookmark'
import HomeView from '@/views/HomeView.vue'

// Late fonts change the text height, which would push the target out of place.
// Reading the height makes the browser request the fonts this page needs.
async function fontsSettled() {
  void document.body.offsetHeight
  await Promise.race([document.fonts.ready, new Promise(done => setTimeout(done, 1000))])
}

// The old single-page site linked to the journal as #journal, and to its entries
// as #entry-2, #entry-4 ... #entry-20. Those links should still work.
function oldAddress(hash: string) {
  if (hash === '#journal') return '/journal'
  const number = Number(hash.match(/^#entry-(\d+)$/)?.[1]) / 2
  return Number.isInteger(number) ? `/journal/entry-${String(number).padStart(2, '0')}` : true
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  async scrollBehavior(to, from, savedPosition) {
    // Back/forward returns to where the reader was.
    if (savedPosition) return savedPosition
    if (to.hash) {
      await fontsSettled()
      const glide =
        to.path === from.path && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      // In the journal, leave room for the header above the paragraph.
      const top = to.name === 'reader' ? 80 : 0
      return { el: to.hash, top, behavior: glide ? 'smooth' : 'auto' }
    }
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      beforeEnter: to => oldAddress(to.hash),
      meta: { title: 'The Flower City of Gardenia | Nova Chrysalia' },
    },
    {
      // Reopens the journal where the reader stopped.
      path: '/journal',
      redirect: () => {
        const bookmark = loadBookmark()
        return {
          name: 'reader',
          params: { id: bookmark?.entryId ?? 'entry-01' },
          hash: bookmark?.paragraph ? `#${paragraphId(bookmark.paragraph)}` : '',
        }
      },
    },
    {
      path: '/journal/:id',
      name: 'reader',
      // Loaded on demand, so the home page doesn't download the whole journal.
      component: () => import('@/views/ReaderView.vue'),
      meta: { title: "Victoria's Journal | Nova Chrysalia" },
    },
    { path: '/:unknown(.*)*', redirect: '/' },
  ],
})

router.afterEach(to => {
  document.title = String(to.meta.title)
})

export default router
