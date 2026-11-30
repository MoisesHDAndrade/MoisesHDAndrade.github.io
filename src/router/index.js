import { createRouter, createWebHashHistory } from 'vue-router'
import PortfolioView from '@/views/PortfolioView.vue'

const router = createRouter({
  // Hash history works on GitHub Pages without any 404.html redirect trick.
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'portfolio',
      component: PortfolioView,
      meta: { title: 'Moisés Andrade | Portfolio' },
    },
    {
      path: '/resume',
      name: 'resume',
      component: () => import('@/views/StandardView.vue'),
      meta: { title: 'Moisés Andrade | Resume' },
    },
    {
      path: '/play',
      name: 'interactive',
      // Lazy-loaded: the game bundle is only downloaded when visitors open it.
      component: () => import('@/views/InteractiveView.vue'),
      meta: { title: 'Moisés Andrade | Interactive Resume' },
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

router.afterEach((to) => {
  if (to.meta.title) document.title = to.meta.title
})

export default router
