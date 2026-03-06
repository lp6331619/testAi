<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/app'
import { products, categories } from '../mock/products'

const router = useRouter()
const store = useAppStore()

const searchQuery = ref('')
const activeCategory = ref('all')
const sortOption = ref('default')
const visibleCount = ref(12)
const isLoadingMore = ref(false)
const currentSlide = ref(0)
const cartRef = ref(null)
const flyItems = ref([])
const currentTheme = ref('theme-mint') // Default theme
const isMobileMenuOpen = ref(false)

const themes = [
  { id: 'theme-mint', name: '薄荷清新', color: 'bg-[#34D399]' },
  { id: 'theme-forest', name: '森林晨曦', color: 'bg-[#22C55E]' },
  { id: 'theme-matcha', name: '抹茶拿铁', color: 'bg-[#84CC16]' }
]

const slides = [
  {
    id: 's1',
    title: '春日绿意专场',
    subtitle: '清新饰品与数码好物限时优惠',
    image: 'https://picsum.photos/seed/slide1/1200/520'
  },
  {
    id: 's2',
    title: '人气爆款上新',
    subtitle: '热销榜单即时更新',
    image: 'https://picsum.photos/seed/slide2/1200/520'
  },
  {
    id: 's3',
    title: '绿色生活计划',
    subtitle: '科技与优雅的双重质感',
    image: 'https://picsum.photos/seed/slide3/1200/520'
  }
]

const heroCategories = [
  {
    id: 'accessories',
    title: '清新精致小饰品',
    desc: '手工耳饰、ins风项链、轻奢配饰',
    cover: 'https://picsum.photos/seed/hero1/900/600'
  },
  {
    id: 'digital',
    title: '数码产品',
    desc: '蓝牙耳机、便携充电宝、智能设备',
    cover: 'https://picsum.photos/seed/hero2/900/600'
  }
]

const hotList = computed(() => {
  return [...products].sort((a, b) => b.sales - a.sales).slice(0, 6)
})

const keyword = computed(() => searchQuery.value.trim().toLowerCase())

const filteredProducts = computed(() => {
  let list = products
  if (activeCategory.value === 'accessories') {
    list = list.filter((item) => item.category === '清新精致小饰品')
  }
  if (activeCategory.value === 'digital') {
    list = list.filter((item) => item.category === '数码产品')
  }
  if (keyword.value) {
    list = list.filter((item) => item.name.toLowerCase().includes(keyword.value))
  }
  return list
})

const sortedProducts = computed(() => {
  const list = [...filteredProducts.value]
  if (sortOption.value === 'priceAsc') {
    return list.sort((a, b) => a.price - b.price)
  }
  if (sortOption.value === 'priceDesc') {
    return list.sort((a, b) => b.price - a.price)
  }
  if (sortOption.value === 'salesDesc') {
    return list.sort((a, b) => b.sales - a.sales)
  }
  return list
})

const displayedProducts = computed(() => sortedProducts.value.slice(0, visibleCount.value))
const totalCount = computed(() => sortedProducts.value.length)

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % slides.length
}

const prevSlide = () => {
  currentSlide.value = (currentSlide.value - 1 + slides.length) % slides.length
}

const onSelectCategory = (id) => {
  activeCategory.value = id
  visibleCount.value = 12
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const highlightName = (name) => {
  if (!keyword.value) return name
  const escaped = keyword.value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return name.replace(
    new RegExp(escaped, 'gi'),
    (match) => `<span class="px-1 rounded text-primary-700 bg-primary-100">${match}</span>`
  )
}

const addToCart = async (product, event) => {
  store.addToCart(product)
  const buttonRect = event.currentTarget.getBoundingClientRect()
  const cartRefEl = cartRef.value
  
  const id = `${product.id}-${Date.now()}`
  const startX = buttonRect.left + buttonRect.width / 2
  const startY = buttonRect.top + buttonRect.height / 2
  
  // Use a fallback position if cartRef is not available
  let endX, endY
  if (cartRefEl) {
    const cartRect = cartRefEl.getBoundingClientRect()
    endX = cartRect.left + cartRect.width / 2
    endY = cartRect.top + cartRect.height / 2
  } else {
    endX = window.innerWidth - 50
    endY = window.innerHeight - 50
  }
  
  const item = {
    id,
    startX,
    startY,
    deltaX: endX - startX,
    deltaY: endY - startY,
    active: false
  }
  flyItems.value.push(item)
  await nextTick()
  item.active = true
  setTimeout(() => {
    flyItems.value = flyItems.value.filter((fly) => fly.id !== id)
  }, 700)
}

const onScroll = () => {
  if (isLoadingMore.value || visibleCount.value >= sortedProducts.value.length) return
  const scrollTop = window.scrollY || document.documentElement.scrollTop
  const viewportHeight = window.innerHeight
  const fullHeight = document.documentElement.scrollHeight
  if (scrollTop + viewportHeight >= fullHeight - 120) {
    isLoadingMore.value = true
    setTimeout(() => {
      visibleCount.value += 8
      isLoadingMore.value = false
    }, 500)
  }
}

let slideTimer = null

onMounted(() => {
  slideTimer = setInterval(() => {
    nextSlide()
  }, 4000)
  window.addEventListener('scroll', onScroll)
})

onBeforeUnmount(() => {
  if (slideTimer) clearInterval(slideTimer)
  window.removeEventListener('scroll', onScroll)
})

const vLazy = {
  mounted(el, binding) {
    const placeholder =
      'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"><rect width="20" height="20" fill="%23D1FAE5"/></svg>'
    el.src = placeholder
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          el.src = binding.value
          observer.unobserve(el)
        }
      })
    })
    observer.observe(el)
    el._lazyObserver = observer
  },
  unmounted(el) {
    if (el._lazyObserver) el._lazyObserver.disconnect()
  }
}

const goToDetail = (id) => {
  router.push(`/product/${id}`)
}
</script>

<template>
  <div class="min-h-screen transition-colors duration-500 bg-page text-heading" :class="currentTheme">
    <!-- Top Bar: Hidden on mobile -->
    <div class="hidden text-sm transition-colors duration-500 md:block bg-surface-soft">
      <div class="flex justify-between items-center px-4 py-2 mx-auto max-w-6xl">
        <div class="flex gap-4 items-center text-body">
          <span>清新绿意，淘好物</span>
          <span>品质自营</span>
          <span>极速发货</span>
        </div>
        <div class="flex gap-3 items-center text-muted">
          <div class="flex gap-2 items-center mr-4">
            <span class="text-xs">主题风格:</span>
            <button
              v-for="theme in themes"
              :key="theme.id"
              class="w-4 h-4 rounded-full border border-gray-200 shadow-sm transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary-300"
              :class="[theme.color, currentTheme === theme.id ? 'ring-2 ring-primary ring-offset-1' : '']"
              @click="currentTheme = theme.id"
              :title="theme.name"
            ></button>
          </div>
          <span>你好，{{ store.user.name }}</span>
          <span class="cursor-pointer hover:text-primary" @click="router.push('/orders')">我的订单</span>
          <span class="cursor-pointer hover:text-primary" @click="router.push('/profile')">个人中心</span>
        </div>
      </div>
    </div>

    <!-- Main Header -->
    <header class="sticky top-0 z-40 border-b backdrop-blur transition-colors duration-500 border-primary-100 bg-surface/95">
      <div class="flex flex-col gap-3 px-4 py-3 mx-auto max-w-6xl md:flex-row md:items-center md:gap-6 md:py-4">
        
        <!-- Row 1: Logo and Mobile Controls -->
        <div class="flex justify-between items-center w-full md:w-auto">
          <div class="flex gap-2 items-center cursor-pointer" @click="router.push('/')">
            <div class="flex justify-center items-center w-8 h-8 text-lg text-white rounded-xl shadow-md transition-colors duration-500 md:w-10 md:h-10 md:text-xl bg-primary">淘</div>
            <div>
              <div class="text-base font-semibold md:text-lg text-heading">绿淘精选</div>
              <div class="text-[10px] md:text-xs text-primary-400">Green Tao Mall</div>
            </div>
          </div>
          
          <!-- Mobile Controls -->
          <div class="flex gap-3 items-center md:hidden">
            <!-- Mobile Theme Switcher -->
             <button
              class="w-6 h-6 rounded-full border border-gray-200 shadow-sm transition-colors"
              :class="themes.find(t => t.id === currentTheme)?.color"
              @click="currentTheme = themes[(themes.findIndex(t => t.id === currentTheme) + 1) % themes.length].id"
            ></button>
            
            <button class="text-primary-700" @click="router.push('/profile')">
              <span class="text-xl">👤</span>
            </button>

            <!-- Hamburger Menu Button -->
            <button 
              class="p-1 text-primary-700 focus:outline-none" 
              @click="isMobileMenuOpen = !isMobileMenuOpen"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Row 2: Search Bar (Full width on mobile) -->
        <div class="flex flex-1 items-center w-full">
          <div class="flex overflow-hidden w-full rounded-full border transition-colors duration-500 border-primary-200 bg-surface-alt focus-within:border-primary focus-within:ring-1 focus-within:ring-primary-200">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="搜索清新饰品 / 数码新品"
              class="px-4 w-full h-10 text-sm bg-transparent outline-none md:px-5 md:h-11 text-body placeholder:text-subtle"
            />
            <button
              class="w-20 h-10 text-sm font-semibold text-white bg-gradient-to-r transition-all duration-300 md:w-28 md:h-11 from-primary to-primary-400 hover:opacity-90"
            >
              搜索
            </button>
          </div>
        </div>

        <!-- Desktop Actions -->
        <div class="hidden gap-4 items-center text-sm md:flex text-body">
          <button 
            class="px-4 py-2 rounded-full border transition-colors border-primary-200 hover:bg-surface-soft hover:text-primary"
            @click="router.push('/favorites')"
          >
            收藏夹
          </button>
          <button 
            class="px-4 py-2 font-semibold text-white rounded-full shadow-sm transition-colors bg-primary hover:bg-primary-600"
            @click="router.push('/profile')"
          >
            个人中心
          </button>
        </div>
      </div>
      
      <!-- Categories Bar -->
      <div class="border-t transition-colors duration-500 border-secondary">
        <div class="flex overflow-x-auto gap-3 items-center px-4 py-2 mx-auto max-w-6xl no-scrollbar">
          <button
            v-for="item in categories"
            :key="item.id"
            class="px-4 py-2 text-sm font-medium whitespace-nowrap rounded-full transition-all duration-300"
            :class="
              activeCategory === item.id
                ? 'bg-primary text-white shadow-md transform scale-105'
                : 'bg-page text-body hover:bg-primary-100 hover:text-primary-700'
            "
            @click="onSelectCategory(item.id)"
          >
            {{ item.name }}
          </button>
          <div class="hidden gap-2 items-center ml-auto text-sm md:flex text-primary-700">
            <span>价格排序</span>
            <select
              v-model="sortOption"
              class="px-3 py-2 text-sm rounded-full border transition-colors outline-none border-primary-200 bg-surface text-body focus:border-primary"
            >
              <option value="default">综合</option>
              <option value="priceAsc">价格从低到高</option>
              <option value="priceDesc">价格从高到低</option>
              <option value="salesDesc">销量优先</option>
            </select>
          </div>
        </div>
      </div>
    </header>

    <!-- Mobile Menu Drawer -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 translate-x-full"
      enter-to-class="opacity-100 translate-x-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-x-0"
      leave-to-class="opacity-0 translate-x-full"
    >
      <div v-if="isMobileMenuOpen" class="fixed inset-0 z-50 md:hidden">
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/50" @click="isMobileMenuOpen = false"></div>
        
        <!-- Menu Content -->
        <div class="absolute top-0 right-0 bottom-0 w-64 shadow-xl bg-surface text-body">
          <div class="p-5 border-b border-secondary">
             <div class="flex justify-between items-center">
               <span class="text-lg font-semibold text-heading">菜单</span>
               <button @click="isMobileMenuOpen = false" class="text-muted">
                 <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                 </svg>
               </button>
             </div>
          </div>
          <div class="p-4 space-y-4">
            <div class="space-y-2">
              <button class="px-4 py-3 w-full text-left rounded-xl transition-colors bg-page hover:bg-primary-50" @click="router.push('/orders')">我的订单</button>
              <button class="px-4 py-3 w-full text-left rounded-xl transition-colors bg-page hover:bg-primary-50" @click="router.push('/favorites')">收藏夹</button>
              <button class="px-4 py-3 w-full text-left rounded-xl transition-colors bg-page hover:bg-primary-50">帮助中心</button>
            </div>
            
            <div class="pt-4 border-t border-secondary">
               <div class="mb-3 text-sm font-medium text-subtle">排序方式</div>
               <select
                  v-model="sortOption"
                  class="px-3 py-2 w-full text-sm rounded-xl border outline-none bg-page border-primary-200 focus:border-primary"
                >
                  <option value="default">综合排序</option>
                  <option value="priceAsc">价格从低到高</option>
                  <option value="priceDesc">价格从高到低</option>
                  <option value="salesDesc">销量优先</option>
                </select>
            </div>

            <div class="pt-6 mt-auto">
              <button class="py-3 w-full font-semibold text-white rounded-xl shadow-md bg-primary" @click="router.push('/profile')">个人中心</button>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <main class="px-4 pt-6 pb-16 mx-auto max-w-6xl transition-colors duration-500">
      <section class="grid gap-6 lg:grid-cols-[220px_1fr_300px]">
        <div class="hidden p-4 rounded-2xl border shadow-sm transition-colors duration-500 lg:block bg-surface border-primary-50">
          <div class="mb-4 text-base font-semibold text-body">精选导航</div>
          <div class="space-y-3 text-sm text-primary-700">
            <div class="px-3 py-2 rounded-xl transition-colors cursor-pointer bg-page hover:bg-primary-50">春日清新饰品</div>
            <div class="px-3 py-2 rounded-xl transition-colors cursor-pointer bg-page hover:bg-primary-50">数码配件专区</div>
            <div class="px-3 py-2 rounded-xl transition-colors cursor-pointer bg-page hover:bg-primary-50">新品上架</div>
            <div class="px-3 py-2 rounded-xl transition-colors cursor-pointer bg-page hover:bg-primary-50">好评榜单</div>
            <div class="px-3 py-2 rounded-xl transition-colors cursor-pointer bg-page hover:bg-primary-50">清新礼盒</div>
          </div>
          <div class="p-4 mt-6 bg-gradient-to-br rounded-2xl transition-colors duration-500 from-surface-soft to-primary-100">
            <div class="text-sm font-semibold text-heading">今日精选券</div>
            <div class="mt-2 text-2xl font-bold text-primary-600">满199减30</div>
            <button class="py-2 mt-3 w-full text-sm text-white rounded-full shadow-sm transition-colors bg-primary hover:bg-primary-600">立即领取</button>
          </div>
        </div>

        <div class="space-y-6">
          <div class="overflow-hidden relative rounded-3xl shadow-md bg-surface group">
            <div class="relative h-[260px] md:h-[320px]">
              <img
                v-lazy="slides[currentSlide].image"
                class="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                :alt="slides[currentSlide].title"
              />
              <div class="absolute inset-0 bg-gradient-to-r to-transparent from-primary-900/70 via-primary-700/30"></div>
              <div class="absolute left-8 top-1/2 text-white -translate-y-1/2">
                <div class="text-2xl font-semibold drop-shadow-sm md:text-3xl">{{ slides[currentSlide].title }}</div>
                <div class="mt-2 text-sm opacity-90 md:text-base">{{ slides[currentSlide].subtitle }}</div>
                <button class="px-6 py-2 mt-4 text-sm font-semibold text-white rounded-full shadow-lg transition-colors bg-primary-400 hover:bg-primary">
                  立即选购
                </button>
              </div>
              <div class="flex absolute bottom-4 left-6 gap-2">
                <button
                  v-for="(item, index) in slides"
                  :key="item.id"
                  class="w-6 h-2.5 rounded-full transition-all duration-300"
                  :class="index === currentSlide ? 'bg-white w-8' : 'bg-white/50 hover:bg-white/70'"
                  @click="currentSlide = index"
                ></button>
              </div>
              <button
                class="flex absolute left-3 top-1/2 justify-center items-center w-9 h-9 rounded-full shadow-sm transition-all -translate-y-1/2 bg-white/80 text-body hover:bg-white hover:text-primary"
                @click="prevSlide"
              >
                ‹
              </button>
              <button
                class="flex absolute right-3 top-1/2 justify-center items-center w-9 h-9 rounded-full shadow-sm transition-all -translate-y-1/2 bg-white/80 text-body hover:bg-white hover:text-primary"
                @click="nextSlide"
              >
                ›
              </button>
            </div>
          </div>
          <div class="grid gap-4 md:grid-cols-2">
            <div
              v-for="item in heroCategories"
              :key="item.id"
              class="overflow-hidden relative p-4 rounded-3xl border shadow-sm transition-all group bg-surface border-primary-50 hover:shadow-md hover:border-primary-200"
            >
              <div class="flex relative z-10 justify-between items-center">
                <div>
                  <div class="text-lg font-semibold text-heading">{{ item.title }}</div>
                  <div class="mt-1 text-xs text-primary-400">{{ item.desc }}</div>
                </div>
                <button
                  class="px-3 py-1 text-xs rounded-full border transition border-primary-200 text-body group-hover:bg-primary group-hover:text-white group-hover:border-primary"
                  @click="onSelectCategory(item.id)"
                >
                  进入专区
                </button>
              </div>
              <img
                v-lazy="item.cover"
                class="object-cover mt-3 w-full h-40 rounded-2xl transition-transform duration-500 group-hover:scale-105"
                :alt="item.title"
              />
            </div>
          </div>
        </div>

        <div class="hidden p-4 rounded-2xl border shadow-sm transition-colors duration-500 lg:block bg-surface border-primary-50">
          <div class="flex justify-between items-center mb-4">
            <div class="text-base font-semibold text-body">热销榜</div>
            <div class="text-xs text-subtle">实时更新</div>
          </div>
          <div class="space-y-4">
            <div
              v-for="(item, index) in hotList"
              :key="item.id"
              class="flex gap-3 items-center p-3 rounded-xl transition-colors cursor-pointer bg-surface-alt hover:bg-primary-50"
              @click="goToDetail(item.id)"
            >
              <div
                class="flex justify-center items-center w-7 h-7 text-xs font-semibold text-white rounded-full shadow-sm"
                :class="index < 3 ? 'bg-primary' : 'bg-subtle'"
              >
                {{ index + 1 }}
              </div>
              <img v-lazy="item.cover" class="object-cover w-12 h-12 rounded-xl" :alt="item.name" />
              <div class="flex-1">
                <div class="text-sm font-medium text-body line-clamp-1">{{ item.name }}</div>
                <div class="text-xs text-subtle">已售 {{ item.sales }}</div>
              </div>
              <div class="text-sm font-semibold text-text-accent">¥{{ item.price }}</div>
            </div>
          </div>
        </div>
      </section>

      <section class="mt-10">
        <div class="flex justify-between items-center mb-4">
          <div class="text-lg font-semibold text-heading">精选商品</div>
          <div class="text-sm text-subtle">找到 {{ totalCount }} 件符合条件的商品</div>
        </div>
        <div class="gap-4 columns-2 md:columns-3 xl:columns-4">
          <div
            v-for="product in displayedProducts"
            :key="product.id"
            class="p-3 mb-4 rounded-2xl border border-transparent shadow-sm transition-all cursor-pointer break-inside-avoid bg-surface hover:shadow-lg hover:-translate-y-1 hover:border-primary-100"
            @click="goToDetail(product.id)"
          >
            <div class="overflow-hidden relative rounded-2xl">
              <img v-lazy="product.cover" class="object-cover w-full h-48 transition-transform duration-500 hover:scale-110" :alt="product.name" />
              <div class="absolute top-3 left-3 px-2 py-1 text-xs rounded-full shadow-sm backdrop-blur-sm bg-surface-soft/90 text-body">
                {{ product.category }}
              </div>
              <div class="absolute top-3 right-3 px-2 py-1 text-xs rounded-full shadow-sm backdrop-blur-sm bg-surface/90 text-muted">
                评分 {{ product.rating }}
              </div>
            </div>
            <div class="mt-3 space-y-2">
              <div class="text-sm font-semibold text-heading line-clamp-2" v-html="highlightName(product.name)"></div>
              <div class="flex gap-2 items-center text-xs text-subtle">
                <span>库存 {{ product.stock }}</span>
                <span>已售 {{ product.sales }}</span>
              </div>
              <div class="flex gap-2 items-end">
                <div class="text-lg font-bold text-text-accent">¥{{ product.price }}</div>
                <div class="text-xs line-through text-primary-200">¥{{ product.originalPrice }}</div>
              </div>
              <div class="flex gap-2 items-center">
                <button
                  class="flex-1 py-2 text-xs font-semibold text-white rounded-full shadow-md transition-all bg-primary hover:bg-primary-600 active:scale-95"
                  @click.stop="addToCart(product, $event)"
                >
                  加入购物车
                </button>
                <button 
                  class="px-3 py-2 text-xs rounded-full border transition-colors border-primary-100 text-body hover:bg-primary-50 hover:text-primary"
                  @click.stop="store.toggleFavorite(product.id)"
                >
                  <span v-if="store.isFavorite(product.id)">❤️</span>
                  <span v-else>🤍</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div class="flex justify-center items-center mt-6">
          <div
            v-if="visibleCount < totalCount"
            class="px-5 py-2 text-sm rounded-full shadow-sm transition-colors cursor-pointer bg-surface-soft text-body hover:bg-primary-100"
          >
            {{ isLoadingMore ? '加载中...' : '下拉加载更多' }}
          </div>
          <div v-else class="px-5 py-2 text-sm rounded-full bg-page text-subtle">没有更多商品了</div>
        </div>
      </section>
    </main>

    <button
      ref="cartRef"
      class="flex fixed right-6 bottom-6 z-50 justify-center items-center w-14 h-14 text-white bg-gradient-to-br rounded-full shadow-xl transition-all from-primary to-primary-400 hover:shadow-2xl hover:scale-105 active:scale-95"
      @click="router.push('/cart')"
    >
      <span class="text-xl">🛒</span>
      <span
        v-if="cartCount > 0"
        class="flex absolute -top-2 -right-2 justify-center items-center w-6 h-6 text-xs font-semibold text-white rounded-full shadow-md animate-bounce bg-heading"
      >
        {{ cartCount }}
      </span>
    </button>

    <div
      v-for="item in flyItems"
      :key="item.id"
      class="fixed z-50 w-4 h-4 rounded-full shadow-lg transition-transform duration-700 ease-in-out bg-text-accent"
      :style="{
        left: item.startX + 'px',
        top: item.startY + 'px',
        transform: item.active ? `translate(${item.deltaX}px, ${item.deltaY}px) scale(0.5)` : 'translate(0, 0) scale(1)'
      }"
    ></div>
  </div>
</template>

<style>
/* Hide scrollbar for Chrome, Safari and Opera */
.no-scrollbar::-webkit-scrollbar {
  display: none;
}

/* Hide scrollbar for IE, Edge and Firefox */
.no-scrollbar {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
}
</style>
