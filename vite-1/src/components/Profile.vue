<script setup>import { useRouter } from 'vue-router';
import { isLoggedIn } from '../router';
import { useCartStore } from '../stores/cart';
const router = useRouter();
const cartStore = useCartStore();
// 退出登录
function handleLogout() {
 isLoggedIn.value = false;
 router.push('/');
}
// 返回首页
function goHome() {
 router.push('/');
}
</script>

<template>
  <div class="profile-container">
    <div class="profile-header">
      <div class="avatar">
        <span class="avatar-icon">👤</span>
      </div>
      <h2 class="username">admin</h2>
      <p class="user-role">普通用户</p>
    </div>

    <div class="profile-content">
      <div class="section">
        <h3 class="section-title">账户信息</h3>
        <div class="info-item">
          <span class="info-label">用户名</span>
          <span class="info-value">admin</span>
        </div>
        <div class="info-item">
          <span class="info-label">邮箱</span>
          <span class="info-value">admin@example.com</span>
        </div>
        <div class="info-item">
          <span class="info-label">注册时间</span>
          <span class="info-value">2024-01-01</span>
        </div>
      </div>

      <div class="section">
        <h3 class="section-title">购物车统计</h3>
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-value">{{ cartStore.totalCount }}</div>
            <div class="stat-label">商品数量</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">¥{{ cartStore.totalPrice }}</div>
            <div class="stat-label">购物车金额</div>
          </div>
        </div>
      </div>

      <div class="section">
        <h3 class="section-title">快捷操作</h3>
        <div class="action-buttons">
          <button class="action-btn" @click="goHome">
            <span class="btn-icon">🏠</span>
            <span class="btn-text">返回首页</span>
          </button>
          <button class="action-btn logout" @click="handleLogout">
            <span class="btn-icon">🚪</span>
            <span class="btn-text">退出登录</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.profile-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.profile-header {
  text-align: center;
  padding: 40px 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  color: white;
  margin-bottom: 24px;
}

.avatar {
  width: 100px;
  height: 100px;
  margin: 0 auto 20px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-icon {
  font-size: 48px;
}

.username {
  margin: 0 0 8px 0;
  font-size: 24px;
  font-weight: 700;
}

.user-role {
  margin: 0;
  opacity: 0.8;
}

.profile-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.section {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.section-title {
  margin: 0 0 16px 0;
  font-size: 18px;
  font-weight: 600;
  color: #333;
  padding-bottom: 12px;
  border-bottom: 1px solid #eee;
}

.info-item {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}

.info-item:last-child {
  border-bottom: none;
}

.info-label {
  color: #888;
}

.info-value {
  font-weight: 500;
  color: #333;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.stat-card {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  border-radius: 12px;
  padding: 20px;
  text-align: center;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 14px;
  color: #888;
}

.action-buttons {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.action-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.action-btn.logout {
  background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
}

.action-btn.logout:hover {
  box-shadow: 0 4px 12px rgba(231, 76, 60, 0.4);
}

.btn-icon {
  font-size: 28px;
  margin-bottom: 8px;
}

.btn-text {
  font-size: 14px;
  font-weight: 500;
}
</style>