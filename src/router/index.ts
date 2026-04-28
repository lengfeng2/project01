import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import DetailView from '../views/DetailView.vue'
import PracticeView from '../views/PracticeView.vue'
import QuizView from '../views/QuizView.vue'
import CoursesView from '../views/CoursesView.vue'
import FavoritesView from '../views/FavoritesView.vue'
import HistoryView from '../views/HistoryView.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/detail/:char',
    name: 'detail',
    component: DetailView,
    props: true
  },
  {
    path: '/practice/:char',
    name: 'practice',
    component: PracticeView,
    props: true
  },
  {
    path: '/quiz/:char',
    name: 'quiz',
    component: QuizView,
    props: true
  },
  {
    path: '/courses',
    name: 'courses',
    component: CoursesView
  },
  {
    path: '/favorites',
    name: 'favorites',
    component: FavoritesView
  },
  {
    path: '/history',
    name: 'history',
    component: HistoryView
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
