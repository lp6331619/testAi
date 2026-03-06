<script setup>
import { useAppStore } from '../stores/app'
import { useRouter } from 'vue-router'
import { computed } from 'vue'
import { products } from '../mock/products'

const store = useAppStore()
const router = useRouter()

const favoriteProducts = computed(() => {
  return products.filter(p => store.favorites.includes(p.id))
})

const removeFavorite = (id) => {
  store.toggleFavorite(id)
}
</script>

<template>
  <div class="bg-page min-h-screen">
    <!-- Header -->
    <div class="bg-white border-b border-secondary px-4 py-3 flex items-center shadow-sm sticky top-0 z-10">
      <button @click="router.back()" class="p-2 -ml-2 text-body">←</button>
      <div class="flex-1 text-center font-semibold text-heading">我的收藏</div>
      <div class="w-8"></div>
    </div>

    <!-- Empty State -->
    <div v-if="favoriteProducts.length === 0" class="flex flex-col items-center justify-center py-20 text-subtle">
      <div class="text-6xl mb-4">🤍</div>
      <div>还没有收藏商品哦</div>
      <button @click="router.push('/')" class="mt-4 px-6 py-2 bg-primary text-white rounded-full text-sm">去逛逛</button>
    </div>

    <!-- List -->
    <div v-else class="p-4 space-y-4">
      <div 
        v-for="product in favoriteProducts" 
        :key="product.id"
        class="bg-white rounded-xl shadow-sm p-3 flex gap-3 relative"
      >
        <div class="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
          <img :src="product.cover" class="w-full h-full object-cover" />
        </div>
        <div class="flex-1 flex flex-col justify-between py-1">
          <div>
            <div class="text-sm font-medium text-heading line-clamp-2">{{ product.name }}</div>
            <div class="text-xs text-subtle mt-1 bg-gray-50 inline-block px-1 rounded">{{ product.category }}</div>
          </div>
          <div class="flex justify-between items-end">
            <div class="text-lg font-bold text-text-accent">¥{{ product.price }}</div>
            <button 
              class="text-xs text-primary border border-primary px-3 py-1 rounded-full"
              @click="store.addToCart(product)"
            >
              加入购物车
            </button>
          </div>
        </div>
        <button 
          class="absolute top-2 right-2 text-gray-400 hover:text-red-500"
          @click="removeFavorite(product.id)"
        >
          ✕
        </button>
      </div>
    </div>
  </div>
</template>
