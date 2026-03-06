<script setup>
import { computed, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '../stores/app'
import { products } from '../mock/products'

const route = useRoute()
const router = useRouter()
const store = useAppStore()

const product = computed(() => products.find(p => p.id === route.params.id) || products[0])
const currentImage = ref('')
const quantity = ref(1)
const selectedSku = ref('默认')

onMounted(() => {
  if (product.value) {
    currentImage.value = product.value.cover
  }
})

const addToCart = () => {
  store.addToCart(product.value, quantity.value)
  // Simple toast
  alert('已加入购物车')
}

const buyNow = () => {
  store.addToCart(product.value, quantity.value)
  router.push('/cart')
}
</script>

<template>
  <div v-if="product" class="pb-24 bg-page min-h-screen">
    <!-- Header -->
    <div class="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-secondary px-4 py-3 flex items-center">
      <button @click="router.back()" class="p-2 -ml-2 text-body">←</button>
      <div class="flex-1 text-center font-semibold text-heading">商品详情</div>
      <button @click="router.push('/cart')" class="p-2 relative text-body">
        🛒
        <span v-if="store.cartCount > 0" class="absolute top-0 right-0 bg-primary text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">{{ store.cartCount }}</span>
      </button>
    </div>

    <!-- Images -->
    <div class="mt-14 bg-white">
      <div class="aspect-square w-full overflow-hidden">
        <img :src="currentImage" class="w-full h-full object-cover" />
      </div>
      <div class="flex gap-2 p-4 overflow-x-auto">
        <img 
          v-for="(img, idx) in [product.cover, ...(product.images || [])]" 
          :key="idx"
          :src="img"
          class="w-16 h-16 rounded-lg object-cover border-2 cursor-pointer transition-colors"
          :class="currentImage === img ? 'border-primary' : 'border-transparent'"
          @click="currentImage = img"
        />
      </div>
    </div>

    <!-- Info -->
    <div class="mt-2 bg-white p-4 space-y-3">
      <div class="text-2xl font-bold text-text-accent">¥{{ product.price }} <span class="text-sm text-subtle line-through font-normal">¥{{ product.originalPrice }}</span></div>
      <div class="text-lg font-medium text-heading leading-snug">{{ product.name }}</div>
      <div class="flex justify-between text-xs text-subtle">
        <span>销量 {{ product.sales }}+</span>
        <span>库存 {{ product.stock }}</span>
        <span>广东广州</span>
      </div>
    </div>

    <!-- SKU -->
    <div class="mt-2 bg-white p-4">
      <div class="text-sm font-medium mb-3">规格选择</div>
      <div class="flex flex-wrap gap-2 mb-4">
        <button 
          v-for="sku in ['默认', '礼盒装', '精简装']" 
          :key="sku"
          class="px-4 py-1.5 rounded-full text-sm border transition-colors"
          :class="selectedSku === sku ? 'bg-primary-50 border-primary text-primary' : 'bg-page border-transparent text-body'"
          @click="selectedSku = sku"
        >
          {{ sku }}
        </button>
      </div>
      <div class="flex justify-between items-center">
        <span class="text-sm">数量</span>
        <div class="flex items-center border rounded-lg">
          <button @click="quantity > 1 && quantity--" class="px-3 py-1 text-body">-</button>
          <input v-model="quantity" type="number" class="w-10 text-center text-sm outline-none" readonly />
          <button @click="quantity++" class="px-3 py-1 text-body">+</button>
        </div>
      </div>
    </div>

    <!-- Reviews -->
    <div class="mt-2 bg-white p-4">
      <div class="flex justify-between items-center mb-3">
        <div class="text-sm font-medium">宝贝评价 ({{ Math.floor(product.rating * 20) }})</div>
        <div class="text-xs text-primary cursor-pointer">查看全部 ></div>
      </div>
      <div class="space-y-3">
        <div v-for="i in 2" :key="i" class="border-b border-secondary pb-3 last:border-0">
          <div class="flex items-center gap-2 mb-2">
            <div class="w-6 h-6 rounded-full bg-gray-200"></div>
            <span class="text-xs text-subtle">用户***{{ i }}</span>
          </div>
          <div class="text-sm text-body">非常喜欢，颜色很正，发货也快！</div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div class="fixed bottom-0 left-0 right-0 bg-white border-t border-secondary px-4 py-2 flex items-center gap-4">
      <div class="flex gap-4 text-xs text-subtle">
        <div class="flex flex-col items-center gap-0.5 cursor-pointer" @click="store.toggleFavorite(product.id)">
          <span class="text-lg">{{ store.isFavorite(product.id) ? '❤️' : '🤍' }}</span>
          <span>收藏</span>
        </div>
        <div class="flex flex-col items-center gap-0.5">
          <span class="text-lg">🎧</span>
          <span>客服</span>
        </div>
      </div>
      <div class="flex-1 flex gap-2">
        <button @click="addToCart" class="flex-1 py-2.5 rounded-full bg-primary-100 text-primary-700 font-semibold text-sm">加入购物车</button>
        <button @click="buyNow" class="flex-1 py-2.5 rounded-full bg-primary text-white font-semibold text-sm shadow-md">立即购买</button>
      </div>
    </div>
  </div>
</template>
