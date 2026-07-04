import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/**
 * 购物车 Store
 * 使用 Pinia 的 defineStore 定义状态管理
 * 参数1: store 的唯一标识符 'cart'
 * 参数2: 返回对象，包含 state、getters、actions
 */
export const useCartStore = defineStore('cart', () => {
  // ==================== State ====================
  // 使用 ref 定义响应式状态
  // cartItems 存储购物车商品列表，每个商品包含 id、product、quantity
  const cartItems = ref([])

  // ==================== Getters ====================
  // 使用 computed 定义计算属性，类似 Vue 组件中的 computed
  // 计算购物车商品总数
  const totalCount = computed(() => {
    return cartItems.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  // 计算购物车总金额
  const totalPrice = computed(() => {
    return cartItems.value.reduce((sum, item) => {
      return sum + item.product.price * item.quantity
    }, 0)
  })

  // 检查商品是否已在购物车中
  const isInCart = computed(() => (productId) => {
    return cartItems.value.some(item => item.product.id === productId)
  })

  // 获取指定商品在购物车中的数量
  const getQuantity = computed(() => (productId) => {
    const item = cartItems.value.find(item => item.product.id === productId)
    return item ? item.quantity : 0
  })

  // ==================== Actions ====================
  // 定义方法来修改状态

  /**
   * 添加商品到购物车
   * 如果商品已存在，数量 +1；否则创建新条目
   * @param {Object} product - 商品对象
   */
  function addToCart(product) {
    // 查找商品是否已在购物车中
    const existingItem = cartItems.value.find(
      item => item.product.id === product.id
    )

    if (existingItem) {
      // 如果存在，数量 +1
      existingItem.quantity++
    } else {
      // 如果不存在，添加新条目，数量设为 1
      cartItems.value.push({
        product,
        quantity: 1
      })
      console.log(cartItems.value)
    }
  }

  /**
   * 从购物车中移除商品
   * @param {number} productId - 商品 ID
   */
  function removeFromCart(productId) {
    const index = cartItems.value.findIndex(
      item => item.product.id === productId
    )
    if (index > -1) {
      cartItems.value.splice(index, 1)
    }
  }

  /**
   * 更新商品数量
   * @param {number} productId - 商品 ID
   * @param {number} quantity - 新数量
   */
  function updateQuantity(productId, quantity) {
    const item = cartItems.value.find(
      item => item.product.id === productId
    )
    if (item) {
      if (quantity <= 0) {
        // 如果数量小于等于 0，移除商品
        removeFromCart(productId)
      } else {
        item.quantity = quantity++
      }
    }
  }

  /**
   * 清空购物车
   */
  function clearCart() {
    cartItems.value = []
  }

  // 返回所有 state、getters、actions
  return {
    cartItems,
    totalCount,
    totalPrice,
    isInCart,
    getQuantity,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart
  }
})
