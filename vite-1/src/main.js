import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import router from './router'

// 创建 Vue 应用实例
const app = createApp(App)

// 创建 Pinia 实例
const pinia = createPinia()

// 将 Pinia 和路由挂载到 Vue 应用
app.use(pinia)
app.use(router)

// 挂载应用到 DOM
app.mount('#app')
