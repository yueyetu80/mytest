<script setup>
import { isLoggedIn } from './router'
import { useCartStore } from './stores/cart'

const cartStore = useCartStore()

// 导航菜单
const navItems = [
  { name: '首页', path: '/', icon: '🏠' },
  { name: '购物车', path: '/cart', icon: '🛒', showBadge: true },
  { name: '登录', path: '/login', icon: '🔐', onlyWhenNotLoggedIn: true },
  { name: '个人中心', path: '/profile', icon: '👤', onlyWhenLoggedIn: true }
]

// 检查导航项是否应该显示
function shouldShowNavItem(item) {
  if (item.onlyWhenNotLoggedIn && isLoggedIn.value) {
    return false
  }
  if (item.onlyWhenLoggedIn && !isLoggedIn.value) {
    return false
  }
  return true
}
</script>

<template>
  <div class="app">
    <!-- 顶部导航 -->
    <header class="app-header">
      <div class="header-content">
        <h1 class="app-title">🛍️ Pinia 购物车商城</h1>
        <nav class="app-nav">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            v-show="shouldShowNavItem(item)"
            :to="item.path"
            class="nav-link"
            :class="{ active: $route.path === item.path }"
          >
            <span class="nav-icon">{{ item.icon }}</span>
            <span class="nav-text">{{ item.name }}</span>
            <span 
              v-if="item.showBadge && cartStore.totalCount > 0" 
              class="nav-badge"
            >
              {{ cartStore.totalCount }}
            </span>
          </router-link>
        </nav>
      </div>
    </header>
    
    <!-- 主内容区域 -->
    <main class="app-main">
      <router-view />
    </main>
    
    <!-- 底部信息 -->
    <footer class="app-footer">
      <p>使用 Pinia 状态管理 | Vue 3 + Vue Router + Vite 构建</p>
    </footer>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 16px 24px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.header-content {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 30px;
}

.app-title {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
}

.app-nav {
  display: flex;
  gap: 8px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  border-radius: 8px;
  text-decoration: none;
  color: white;
  font-size: 16px;
  font-weight: 500;
  transition: background 0.2s;
  position: relative;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.2);
}

.nav-link.active {
  background: rgba(255, 255, 255, 0.25);
}

.nav-icon {
  font-size: 18px;
}

.nav-text {
  display: none;
}

@media (min-width: 768px) {
  .nav-text {
    display: inline;
  }
}

.nav-badge {
  position: absolute;
  top: 4px;
  right: 4px;
  background: #e74c3c;
  color: white;
  font-size: 12px;
  font-weight: bold;
  padding: 2px 6px;
  border-radius: 10px;
  min-width: 18px;
  text-align: center;
}

.app-main {
  flex: 1;
  padding: 24px;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
}

.app-footer {
  background: #333;
  color: #fff;
  text-align: center;
  padding: 16px;
  margin-top: auto;
}

.app-footer p {
  margin: 0;
  font-size: 14px;
  opacity: 0.8;
}
</style>