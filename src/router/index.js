import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

// Hash history keeps deep links (e.g. /#/session/abc123) working on GitHub
// Pages without any server-side rewrite rules.
const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/session/:id',
    name: 'session',
    // Lazy-loaded: the table view and Firebase code load only when needed.
    component: () => import('../views/SessionView.vue'),
    props: true,
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
})
