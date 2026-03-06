<script setup>
import { useAppStore } from '../stores/app'
import { useRouter, useRoute } from 'vue-router'

const store = useAppStore()
const router = useRouter()
const route = useRoute()
const { orders } = store

const statusTabs = [
  { id: 'all', name: '全部' },
  { id: 'pending', name: '待付款' },
  { id: 'shipping', name: '待发货' },
  { id: 'completed', name: '已完成' },
  { id: 'refund', name: '退款/售后' },
]
</script>

<template>
  <div class="bg-page min-h-screen pb-20">
    <!-- Header -->
    <div class="bg-white border-b border-secondary px-4 py-3 flex items-center shadow-sm sticky top-0 z-10">
      <button @click="router.back()" class="p-2 -ml-2 text-body">←</button>
      <div class="flex-1 text-center font-semibold text-heading">我的订单</div>
      <div class="w-8"></div>
    </div>

    <!-- Tabs -->
    <div class="flex overflow-x-auto bg-white border-b border-gray-100 no-scrollbar sticky top-[53px] z-10">
      <div 
        v-for="tab in statusTabs" 
        :key="tab.id"
        class="px-4 py-3 text-sm whitespace-nowrap cursor-pointer transition-colors relative"
        :class="route.query.status === tab.id ? 'text-primary font-bold' : 'text-subtle'"
        @click="router.push({ query: { status: tab.id } })"
      >
        {{ tab.name }}
        <div 
          v-if="route.query.status === tab.id"
          class="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-primary rounded-full"
        ></div>
      </div>
    </div>

    <!-- List -->
    <div v-if="orders.length === 0" class="flex flex-col items-center justify-center py-20 text-subtle">
      <div class="text-6xl mb-4">📦</div>
      <div>还没有相关订单哦</div>
      <button @click="router.push('/')" class="mt-4 px-6 py-2 bg-primary text-white rounded-full text-sm">去逛逛</button>
    </div>

    <div v-else class="p-4 space-y-4">
      <div 
        v-for="order in orders" 
        :key="order.id"
        class="bg-white rounded-xl shadow-sm p-4 space-y-3"
      >
        <div class="flex justify-between items-center text-xs text-subtle border-b border-gray-50 pb-2">
          <span>订单号: {{ order.id }}</span>
          <span class="text-primary font-medium">{{ order.status === 'pending' ? '待付款' : '已完成' }}</span>
        </div>
        
        <div 
          v-for="item in order.items" 
          :key="item.id"
          class="flex gap-3"
        >
          <div class="w-16 h-16 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
            <img :src="item.cover" class="w-full h-full object-cover" />
          </div>
          <div class="flex-1 py-1">
            <div class="text-sm font-medium text-heading line-clamp-1">{{ item.name }}</div>
            <div class="text-xs text-subtle mt-1">{{ item.category }}</div>
            <div class="flex justify-between items-center mt-2">
              <span class="text-sm">¥{{ item.price }}</span>
              <span class="text-xs text-subtle">x{{ item.quantity }}</span>
            </div>
          </div>
        </div>

        <div class="flex justify-between items-center border-t border-gray-50 pt-2">
          <div class="text-xs text-subtle">{{ order.time }}</div>
          <div class="text-sm font-bold">实付: ¥{{ order.total.toFixed(2) }}</div>
        </div>

        <div class="flex justify-end gap-2 pt-2">
          <button class="px-3 py-1.5 border border-gray-200 rounded-full text-xs text-subtle">查看物流</button>
          <button class="px-3 py-1.5 border border-primary text-primary rounded-full text-xs">再次购买</button>
        </div>
      </div>
    </div>
  </div>
</template>
