<script setup>
import { useAppStore } from '../stores/app'
import { useRouter } from 'vue-router'
import { ref } from 'vue'

const store = useAppStore()
const router = useRouter()
const { user } = store

const address = ref('广东省广州市天河区珠江新城花城大道88号')
const notification = ref(true)
const password = ref('******')
</script>

<template>
  <div class="bg-page min-h-screen">
    <!-- Header -->
    <div class="bg-white border-b border-secondary px-4 py-3 flex items-center shadow-sm">
      <button @click="router.back()" class="p-2 -ml-2 text-body">←</button>
      <div class="flex-1 text-center font-semibold text-heading">个人设置</div>
      <div class="w-8"></div>
    </div>

    <div class="p-4 space-y-6 max-w-2xl mx-auto">
      <!-- Profile -->
      <div class="bg-white rounded-xl shadow-sm p-4 space-y-4">
        <div class="text-sm font-bold text-heading border-b border-gray-50 pb-2">基本信息</div>
        <div class="flex items-center justify-between">
          <span class="text-sm text-body">头像</span>
          <img :src="user.avatar" class="w-10 h-10 rounded-full object-cover" />
        </div>
        <div class="flex items-center justify-between">
          <span class="text-sm text-body">昵称</span>
          <span class="text-sm text-subtle">{{ user.name }}</span>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-sm text-body">会员等级</span>
          <span class="text-sm text-primary">{{ user.level }}</span>
        </div>
      </div>

      <!-- Address -->
      <div class="bg-white rounded-xl shadow-sm p-4 space-y-4">
        <div class="text-sm font-bold text-heading border-b border-gray-50 pb-2 flex justify-between">
          <span>收货地址</span>
          <span class="text-xs text-primary cursor-pointer">管理 ></span>
        </div>
        <div class="text-sm text-body leading-relaxed">
          <div class="font-medium">{{ user.name }} 138****8888</div>
          <div class="text-subtle mt-1">{{ address }}</div>
          <div class="flex gap-2 mt-2">
            <span class="bg-primary-50 text-primary px-2 py-0.5 text-xs rounded">默认</span>
            <span class="bg-gray-100 text-subtle px-2 py-0.5 text-xs rounded">家</span>
          </div>
        </div>
      </div>

      <!-- Security -->
      <div class="bg-white rounded-xl shadow-sm p-4 space-y-4">
        <div class="text-sm font-bold text-heading border-b border-gray-50 pb-2">账号安全</div>
        <div class="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 -mx-2 rounded">
          <span class="text-sm text-body">修改密码</span>
          <span class="text-xs text-subtle">****** ></span>
        </div>
        <div class="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 -mx-2 rounded">
          <span class="text-sm text-body">绑定手机</span>
          <span class="text-xs text-subtle">138****8888 ></span>
        </div>
      </div>

      <!-- Notification -->
      <div class="bg-white rounded-xl shadow-sm p-4 space-y-4">
        <div class="text-sm font-bold text-heading border-b border-gray-50 pb-2">偏好设置</div>
        <div class="flex items-center justify-between">
          <span class="text-sm text-body">消息通知</span>
          <div 
            class="w-10 h-6 rounded-full p-1 cursor-pointer transition-colors"
            :class="notification ? 'bg-primary' : 'bg-gray-300'"
            @click="notification = !notification"
          >
            <div 
              class="bg-white w-4 h-4 rounded-full shadow-sm transition-transform"
              :class="notification ? 'translate-x-4' : 'translate-x-0'"
            ></div>
          </div>
        </div>
      </div>

      <button class="w-full py-3 bg-red-50 text-red-500 font-medium rounded-xl hover:bg-red-100 transition-colors">
        退出登录
      </button>
    </div>
  </div>
</template>
