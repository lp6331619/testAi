<script setup>
import { useAppStore } from '../stores/app'
import { useRouter } from 'vue-router'

const store = useAppStore()
const router = useRouter()
const { cart } = store

const checkout = () => {
  if (cart.length === 0) return
  store.createOrder(cart)
  alert('下单成功！')
  router.push('/orders')
}
</script>

<template>
  <div class="bg-page min-h-screen pb-24">
    <!-- Header -->
    <div class="bg-white border-b border-secondary px-4 py-3 flex items-center shadow-sm sticky top-0 z-10">
      <button @click="router.back()" class="p-2 -ml-2 text-body">←</button>
      <div class="flex-1 text-center font-semibold text-heading">购物车 ({{ store.cartCount }})</div>
      <div class="w-8"></div>
    </div>

    <!-- Empty State -->
    <div v-if="cart.length === 0" class="flex flex-col items-center justify-center py-20 text-subtle">
      <div class="text-6xl mb-4">🛒</div>
      <div>购物车空空如也</div>
      <button @click="router.push('/')" class="mt-4 px-6 py-2 bg-primary text-white rounded-full text-sm">去逛逛</button>
    </div>

    <!-- List -->
    <div v-else class="p-4 space-y-4">
      <div 
        v-for="item in cart" 
        :key="item.id"
        class="bg-white rounded-xl shadow-sm p-3 flex gap-3 relative"
      >
        <div class="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
          <img :src="item.cover" class="w-full h-full object-cover" />
        </div>
        <div class="flex-1 flex flex-col justify-between py-1">
          <div>
            <div class="text-sm font-medium text-heading line-clamp-2">{{ item.name }}</div>
            <div class="text-xs text-subtle mt-1 bg-gray-50 inline-block px-1 rounded">{{ item.category }}</div>
          </div>
          <div class="flex justify-between items-center">
            <div class="text-lg font-bold text-text-accent">¥{{ item.price }}</div>
            <div class="flex items-center border rounded-lg">
              <button @click="item.quantity > 1 ? item.quantity-- : store.removeFromCart(item.id)" class="px-2 py-0.5 text-body">-</button>
              <input v-model="item.quantity" type="number" class="w-8 text-center text-sm outline-none bg-transparent" readonly />
              <button @click="item.quantity++" class="px-2 py-0.5 text-body">+</button>
            </div>
          </div>
        </div>
        <button 
          class="absolute top-2 right-2 text-gray-400 hover:text-red-500"
          @click="store.removeFromCart(item.id)"
        >
          ✕
        </button>
      </div>
    </div>

    <!-- Footer -->
    <div v-if="cart.length > 0" class="fixed bottom-0 left-0 right-0 bg-white border-t border-secondary px-4 py-3 flex justify-between items-center z-20">
      <div>
        <div class="text-xs text-subtle">合计:</div>
        <div class="text-xl font-bold text-text-accent">¥{{ cart.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2) }}</div>
      </div>
      <button @click="checkout" class="px-8 py-2.5 bg-primary text-white font-semibold rounded-full shadow-md">
        结算 ({{ store.cartCount }})
      </button>
    </div>
  </div>
</template>
