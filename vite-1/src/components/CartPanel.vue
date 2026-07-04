<script setup>
import { useCartStore } from '../stores/cart'
import CartItem from './CartItem.vue'

// 获取购物车 Store
const cartStore = useCartStore()
</script>

<template>
  <div class="cart-panel">
    <!-- 购物车头部 -->
    <div class="cart-header">
      <h2 class="cart-title">🛒 我的购物车</h2>
      <span class="cart-count">{{ cartStore.totalCount }} 件商品</span>
    </div>
    
    <!-- 购物车内容 -->
    <div class="cart-content">
      <!-- 购物车为空时显示 -->
      <div v-if="cartStore.cartItems.length === 0" class="empty-cart">
        <div class="empty-icon">🛒</div>
        <p>购物车是空的</p>
        <p class="empty-hint">快去挑选心仪的商品吧！</p>
      </div>
      
      <!-- 购物车商品列表 -->
      <div v-else class="cart-items">
        <CartItem 
          v-for="item in cartStore.cartItems" 
          :key="item.product.id" 
          :item="item" 
        />
      </div>
    </div>
    
    <!-- 购物车底部（有商品时显示） -->
    <div v-if="cartStore.cartItems.length > 0" class="cart-footer">
      <div class="cart-total">
        <span class="total-label">合计：</span>
        <span class="total-price">¥{{ cartStore.totalPrice }}</span>
      </div>
      <button class="checkout-btn">结算</button>
      <button class="clear-btn" @click="cartStore.clearCart">清空购物车</button>
    </div>
  </div>
</template>

<style scoped>
.cart-panel {
  background: #fafafa;
  border-radius: 12px;
  padding: 20px;
  min-height: 400px;
  display: flex;
  flex-direction: column;
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #eee;
}

.cart-title {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: #333;
}

.cart-count {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
}

.cart-content {
  flex: 1;
  overflow-y: auto;
}

.empty-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  color: #999;
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
}

.empty-cart p {
  margin: 8px 0;
  font-size: 16px;
}

.empty-hint {
  font-size: 14px !important;
  color: #bbb !important;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.cart-footer {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}

.cart-total {
  display: flex;
  align-items: baseline;
  justify-content: flex-end;
  margin-bottom: 16px;
}

.total-label {
  font-size: 18px;
  color: #666;
  margin-right: 8px;
}

.total-price {
  font-size: 32px;
  font-weight: bold;
  color: #e74c3c;
}

.checkout-btn {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 8px;
  background: linear-gradient(135deg, #27ae60 0%, #2ecc71 100%);
  color: white;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;
  margin-bottom: 12px;
}

.checkout-btn:hover {
  opacity: 0.9;
}

.clear-btn {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: white;
  color: #666;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s;
}

.clear-btn:hover {
  background: #f5f5f5;
}
</style>
