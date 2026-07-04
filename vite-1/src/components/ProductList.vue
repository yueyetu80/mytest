<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import ProductCard from './ProductCard.vue'

const products = ref([])

onMounted(async () => {
  try {
    const response = await axios.get('/api/products.json')
    products.value = response.data
  } catch (error) {
    console.error('获取商品数据失败:', error)
  }
})
</script>

<template>
  <div class="product-list">
    <h2 class="section-title">商品列表</h2>
    <div class="products-grid">
      <!-- 遍历商品列表，渲染每个商品卡片 -->
      <ProductCard 
        v-for="product in products" 
        :key="product.id" 
        :product="product" 
      />
    </div>
  </div>
</template>

<style scoped>
.product-list {
  padding: 20px;
}

.section-title {
  font-size: 28px;
  font-weight: 700;
  color: #333;
  margin: 0 0 24px 0;
  text-align: center;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
  max-width: 1200px;
  margin: 0 auto;
}
</style>
