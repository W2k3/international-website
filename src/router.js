import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const title = (t) => (t ? `${t} | Mak-IRO, Makerere University` : 'Mak-IRO | International Relations Office, Makerere University')

const routes = [
  { path: '/', component: HomeView, meta: { title: null } },
  { path: '/about', component: () => import('@/views/AboutView.vue'), meta: { title: 'About' } },
  { path: '/leadership', component: () => import('@/views/LeadershipView.vue'), meta: { title: 'Leadership & staff' } },
  { path: '/global-engagement', component: () => import('@/views/EngagementView.vue'), meta: { title: 'Global engagement' } },
  { path: '/global-engagement/:slug', component: () => import('@/views/AreaView.vue'), props: true },
  { path: '/international-students', component: () => import('@/views/StudentsView.vue'), meta: { title: 'International students' } },
  { path: '/opportunities', component: () => import('@/views/OpportunitiesView.vue'), meta: { title: 'Opportunities' } },
  { path: '/opportunities/study-abroad', component: () => import('@/views/StudyAbroadView.vue'), meta: { title: 'Study abroad' } },
  { path: '/news', component: () => import('@/views/NewsView.vue'), meta: { title: 'News' } },
  { path: '/news/:slug', component: () => import('@/views/StoryView.vue'), props: true },
  { path: '/events', component: () => import('@/views/EventsView.vue'), meta: { title: 'Events' } },
  { path: '/partner', component: () => import('@/views/PartnerView.vue'), meta: { title: 'Partner with Makerere' } },
  { path: '/resources', component: () => import('@/views/ResourcesView.vue'), meta: { title: 'Resources' } },
  { path: '/faq', component: () => import('@/views/FaqView.vue'), meta: { title: 'Frequently asked questions' } },
  { path: '/contact', component: () => import('@/views/ContactView.vue'), meta: { title: 'Contact' } },
  { path: '/privacy', component: () => import('@/views/LegalView.vue'), props: { page: 'privacy' }, meta: { title: 'Privacy policy' } },
  { path: '/accessibility', component: () => import('@/views/LegalView.vue'), props: { page: 'accessibility' }, meta: { title: 'Accessibility' } },
  { path: '/terms', component: () => import('@/views/LegalView.vue'), props: { page: 'terms' }, meta: { title: 'Terms of use' } },
  { path: '/:pathMatch(.*)*', component: () => import('@/views/NotFoundView.vue'), meta: { title: 'Page not found' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    if (to.path === from.path) return false
    return { top: 0 }
  },
})

router.afterEach((to) => {
  if ('title' in to.meta) document.title = title(to.meta.title)
})

export default router
