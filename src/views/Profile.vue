<script setup>
import { useAppStore } from '../stores/app'
import { useRouter } from 'vue-router'

const store = useAppStore()
const router = useRouter()
const { user } = store

const menuItems = [
  { icon: '📦', title: '待付款', path: '/orders?status=pending' },
  { icon: '🚚', title: '待发货', path: '/orders?status=processing' },
  { icon: '🎁', title: '待收货', path: '/orders?status=shipping' },
  { icon: '💬', title: '待评价', path: '/orders?status=completed' },
  { icon: '🔧', title: '售后/退款', path: '/orders?status=refund' },
]

const services = [
  { icon: '❤️', title: '我的收藏', path: '/favorites' },
  { icon: '📍', title: '收货地址', path: '/settings' },
  { icon: '🎧', title: '官方客服', path: '' },
  { icon: '⚙️', title: '设置', path: '/settings' },
]
</script>

<template>
  <div class="bg-page min-h-screen pb-20">
    <!-- Header -->
    <div class="bg-gradient-to-br from-primary-500 to-primary-700 text-white p-6 pb-16 relative overflow-hidden">
      <div class="absolute top-0 right-0 p-4 opacity-20 text-9xl">🌿</div>
      <div class="flex items-center gap-4 relative z-10">
        <div class="w-16 h-16 rounded-full border-2 border-white/50 overflow-hidden shadow-lg">
          <img :src="user.avatar" class="w-full h-full object-cover" />
        </div>
        <div>
          <div class="text-xl font-bold">{{ user.name }}</div>
          <div class="text-xs bg-white/20 px-2 py-0.5 rounded mt-1 inline-block">{{ user.level }}</div>
        </div>
        <div class="ml-auto text-xs bg-black/20 px-3 py-1 rounded-full cursor-pointer" @click="router.push('/settings')">
          账号管理 >
        </div>
      </div>
      
      <div class="flex justify-around mt-6 relative z-10 text-center">
        <div>
          <div class="font-bold text-lg">{{ user.points }}</div>
          <div class="text-xs opacity-80">积分</div>
        </div>
        <div>
          <div class="font-bold text-lg">¥{{ user.balance }}</div>
          <div class="text-xs opacity-80">余额</div>
        </div>
        <div>
          <div class="font-bold text-lg">3</div>
          <div class="text-xs opacity-80">优惠券</div>
        </div>
        <div>
          <div class="font-bold text-lg">{{ store.favorites.length }}</div>
          <div class="text-xs opacity-80">收藏</div>
        </div>
      </div>
    </div>

    <!-- Orders -->
    <div class="mx-4 -mt-10 bg-white rounded-xl shadow-sm p-4 relative z-20 mb-4">
      <div class="flex justify-between items-center mb-4 border-b border-gray-50 pb-2">
        <div class="font-bold text-heading">我的订单</div>
        <div class="text-xs text-subtle cursor-pointer" @click="router.push('/orders')">全部订单 ></div>
      </div>
      <div class="flex justify-between text-center">
        <div 
          v-for="item in menuItems" 
          :key="item.title" 
          class="flex flex-col items-center gap-1 cursor-pointer"
          @click="router.push(item.path)"
        >
          <div class="text-2xl mb-1">{{ item.icon }}</div>
          <div class="text-xs text-body">{{ item.title }}</div>
        </div>
      </div>
    </div>

    <!-- Services -->
    <div class="mx-4 bg-white rounded-xl shadow-sm p-4 mb-4">
      <div class="font-bold text-heading mb-4">常用功能</div>
      <div class="grid grid-cols-4 gap-y-6 text-center">
        <div 
          v-for="item in services" 
          :key="item.title" 
          class="flex flex-col items-center gap-1 cursor-pointer"
          @click="item.path && router.push(item.path)"
        >
          <div class="text-xl text-primary-600 bg-primary-50 w-10 h-10 rounded-full flex items-center justify-center mb-1">
            {{ item.icon }}
          </div>
          <div class="text-xs text-body">{{ item.title }}</div>
        </div>
      </div>
    </div>

    <!-- Recommendation -->
    <div class="px-4">
      <div class="text-center text-sm text-subtle mb-4">— 为你推荐 —</div>
      <!-- Reuse Home product grid here ideally, or keep simple -->
      <div class="text-center text-xs text-muted py-8">
        (推荐商品列表占位)
      </div>
    </div>

    <!-- Tab Bar -->
    <div class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around py-2 text-xs text-subtle z-50">
      <div class="flex flex-col items-center gap-1 cursor-pointer" @click="router.push('/')">
        <span class="text-xl">🏠</span>
        <span>首页</span>
      </div>
      <div class="flex flex-col items-center gap-1 cursor-pointer">
        <span class="text-xl">👀</span>
        <span>逛逛</span>
      </div>
      <div class="flex flex-col items-center gap-1 cursor-pointer relative">
        <span class="text-3xl text-primary -mt-4 bg-white rounded-full p-1 shadow-sm border border-gray-50">➕</span>
        <span class="mt-1">发布</span>
      </div>
      <div class="flex flex-col items-center gap-1 cursor-pointer" @click="router.push('/cart')">
        <span class="text-xl relative">
          🛒
          <span v-if="store.cartCount > 0" class="absolute -top-1 -right-2 bg-red-500 text-white text-[9px] px-1 rounded-full">{{ store.cartCount }}</span>
        </span>
        <span>购物车</span>
      </div>
      <div class="flex flex-col items-center gap-1 cursor-pointer text-primary">
        <span class="text-xl">👤</span>
        <span>我的</span>
      </div>
    </div>
  </div>
</template>
