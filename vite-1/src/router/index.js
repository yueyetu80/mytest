import { createRouter, createWebHistory } from 'vue-router'
import { ref } from 'vue'

// 登录状态
export const isLoggedIn = ref(false)

// 路由配置
const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../components/ProductList.vue'),
    meta: { requiresAuth: false, title: '首页' }
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../components/Login.vue'),
    meta: { requiresAuth: false, title: '登录' }
  },
  {
    path: '/cart',
    name: 'Cart',
    component: () => import('../components/CartPanel.vue'),
    meta: { requiresAuth: true, title: '购物车' }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('../components/Profile.vue'),
    meta: { requiresAuth: true, title: '个人中心' }
  }
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(),
  routes
})

// 导航守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  if (to.meta.title) {
    document.title = to.meta.title + ' | Pinia购物车商城'
  }

  // 检查是否需要登录
  if (to.meta.requiresAuth && !isLoggedIn.value) {
    // 未登录且访问需要登录的页面，跳转到登录页，并记录目标路径
    next({ path: '/login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router