import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import { createPinia } from 'pinia'
import HomePage from './views/HomePage.vue'

import './assets/style.css'

import App from './App.vue'

const app = createApp(App)
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      component: HomePage,
    },
    {
      path: '/favorite-movie',
      component: () => import('@/views/FavoriteMoviePage.vue'),
    },
    {
      path: '/favorite-character',
      component: () => import('@/views/FavoriteCharacterPage.vue'),
    },
    {
      path: '/users',
      component: () => import('@/views/UserPage.vue'),
    },
    {
      path: '/user/:name',
      component: () => import('@/views/UserDetailPage.vue'),
    },
  ],
})
const pinia = createPinia()

app.use(router)
app.use(pinia)
app.mount('#app')
