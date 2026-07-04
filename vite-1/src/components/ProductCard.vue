<script setup>
import { useCartStore } from '../stores/cart'

// 定义组件接收的 props
const { product } = defineProps({
  product: {
    type: Object,
    required: true
  }
})

// 获取购物车 Store
const cartStore = useCartStore()
</script>

<template>
  <div class="product-card">
    <!-- 商品图片 -->
    <div class="product-image">
      <img :src="product.image" :alt="product.name" />
    </div>
    
    <!-- 商品信息 -->
    <div class="product-info">
      <h3 class="product-name">{{ product.name }}</h3>
      <p class="product-description">{{ product.description }}</p>
      <div class="product-price">¥{{ product.price }}</div>
      
      <!-- 加入购物车按钮 -->
      <button 
        class="add-cart-btn" 
        @click="cartStore.addToCart(product)"
      >
        <span v-if="cartStore.isInCart(product.id)">
          已添加 ({{ cartStore.getQuantity(product.id) }})
        </span>
        <span v-else>
          加入购物车
        </span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.product-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.product-image {
  width: 100%;
  height: 200px;
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-info {
  padding: 16px;
}

.product-name {
  margin: 0 0 8px 0;
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.product-description {
  margin: 0 0 12px 0;
  font-size: 14px;
  color: #666;
  line-height: 1.4;
}

.product-price {
  margin: 0 0 16px 0;
  font-size: 24px;
  font-weight: bold;
  color: #e74c3c;
}

.add-cart-btn {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 8px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.add-cart-btn:hover {
  background: linear-gradient(135deg, #5a6fd6 0%, #6a4190 100%);
}
</style>
