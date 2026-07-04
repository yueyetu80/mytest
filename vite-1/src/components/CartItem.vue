<script setup>
import { useCartStore } from '../stores/cart'

// 定义组件接收的 props
const { item } = defineProps({
  item: {
    type: Object,
    required: true
  }
})

// 获取购物车 Store
const cartStore = useCartStore()
</script>

<template>
  <div class="cart-item">
    <!-- 商品图片 -->
    <div class="cart-item-image">
      <img :src="item.product.image" :alt="item.product.name" />
    </div>
    
    <!-- 商品信息 -->
    <div class="cart-item-info">
      <h4 class="cart-item-name">{{ item.product.name }}</h4>
      <div class="cart-item-price">¥{{ item.product.price }}</div>
    </div>
    
    <!-- 数量控制 -->
    <div class="cart-item-quantity">
      <button class="qty-btn" @click="cartStore.updateQuantity(item.product.id, item.quantity - 1)">-</button>
      <span class="qty-value">{{ item.quantity }}</span>
      <button class="qty-btn" @click="cartStore.updateQuantity(item.product.id, item.quantity + 1)">+</button>
    </div>
    
    <!-- 小计 -->
    <div class="cart-item-subtotal">
      ¥{{ item.product.price * item.quantity }}
    </div>
    
    <!-- 移除按钮 -->
    <button class="remove-btn" @click="cartStore.removeFromCart(item.product.id)">×</button>
  </div>
</template>

<style scoped>
.cart-item {
  display: flex;
  align-items: center;
  padding: 16px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  gap: 16px;
}

.cart-item-image {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
}

.cart-item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cart-item-info {
  flex: 1;
  min-width: 0;
}

.cart-item-name {
  margin: 0 0 8px 0;
  font-size: 16px;
  font-weight: 600;
  color: #333;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.cart-item-price {
  margin: 0;
  font-size: 18px;
  font-weight: bold;
  color: #e74c3c;
}

.cart-item-quantity {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #f5f5f5;
  border-radius: 8px;
  padding: 4px;
}

.qty-btn {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 6px;
  background: white;
  color: #333;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s;
}

.qty-btn:hover {
  background: #e0e0e0;
}

.qty-value {
  min-width: 32px;
  text-align: center;
  font-size: 16px;
  font-weight: 600;
}

.cart-item-subtotal {
  min-width: 80px;
  text-align: right;
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.remove-btn {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: #f0f0f0;
  color: #666;
  font-size: 20px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}

.remove-btn:hover {
  background: #e74c3c;
  color: white;
}
</style>
