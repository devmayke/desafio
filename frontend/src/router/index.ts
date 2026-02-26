import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import LoginView from '../views/LoginView.vue'
import InicialView from '../views/InicialView.vue'
import TristeView from '../views/TristeView.vue'
import PokerFaceView from '../views/PokerFaceView.vue'
import FelizView from '../views/FelizView.vue'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            name: 'login',
            component: LoginView,
        },
        {
            path: '/inicial',
            name: 'inicial',
            component: InicialView,
            meta: { requiresAuth: true },
        },
        {
            path: '/triste',
            name: 'triste',
            component: TristeView,
            meta: { requiresAuth: true },
        },
        {
            path: '/poker-face',
            name: 'poker-face',
            component: PokerFaceView,
            meta: { requiresAuth: true },
        },
        {
            path: '/feliz',
            name: 'feliz',
            component: FelizView,
            meta: { requiresAuth: true },
        },
    ],
})

router.beforeEach((to, _, next) => {
    const authStore = useAuthStore()
    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
        next({ name: 'login' })
    } else if (to.name === 'login' && authStore.isAuthenticated) {
        next({ name: 'inicial' })
    } else {
        next()
    }
})

export default router
