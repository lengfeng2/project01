<template>
  <div class="home-view">
    <div class="search-section mb-8">
      <div class="relative max-w-md mx-auto">
        <input
          v-model="searchText"
          @keyup.enter="handleSearch"
          type="text"
          placeholder="输入汉字进行搜索..."
          class="w-full px-4 py-3 pl-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
        />
        <svg
          class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <button
          @click="handleSearch"
          class="absolute right-3 top-1/2 transform -translate-y-1/2 px-4 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm"
        >
          搜索
        </button>
      </div>
      <p v-if="errorMessage" class="text-red-500 text-center mt-2 text-sm">{{ errorMessage }}</p>
    </div>

    <div class="popular-section mb-8">
      <h2 class="text-xl font-semibold text-gray-800 mb-4 flex items-center">
        <span class="w-1 h-6 bg-indigo-600 rounded mr-3"></span>
        热门汉字
      </h2>
      <div class="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-3">
        <router-link
          v-for="char in popularHanzi"
          :key="char"
          :to="`/detail/${char}`"
          class="aspect-square flex items-center justify-center bg-white rounded-xl border border-gray-200 hover:border-indigo-500 hover:shadow-lg transition-all cursor-pointer text-2xl font-medium text-gray-800 hover:text-indigo-600"
        >
          {{ char }}
        </router-link>
      </div>
    </div>

    <div v-if="recentHistory.length > 0" class="history-section">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-semibold text-gray-800 flex items-center">
          <span class="w-1 h-6 bg-green-600 rounded mr-3"></span>
          最近学习
        </h2>
        <router-link to="/history" class="text-sm text-indigo-600 hover:text-indigo-700">
          查看全部 →
        </router-link>
      </div>
      <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
        <router-link
          v-for="record in recentHistory"
          :key="record.char"
          :to="`/detail/${record.char}`"
          class="relative aspect-square flex flex-col items-center justify-center bg-white rounded-xl border border-gray-200 hover:border-green-500 hover:shadow-lg transition-all cursor-pointer"
        >
          <span class="text-2xl font-medium text-gray-800">{{ record.char }}</span>
          <span class="text-xs text-gray-500 mt-1">练习{{ record.practiceCount }}次</span>
          <span v-if="record.testScore !== undefined" class="absolute top-1 right-1 text-xs" :class="record.testScore >= 80 ? 'text-green-500' : 'text-yellow-500'">
            {{ record.testScore }}分
          </span>
        </router-link>
      </div>
    </div>

    <div v-else class="history-section text-center py-8">
      <div class="text-gray-400 mb-2">
        <svg class="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      </div>
      <p class="text-gray-500">还没有学习记录，点击上方汉字开始学习吧！</p>
    </div>

    <div class="quick-links mt-8">
      <h2 class="text-xl font-semibold text-gray-800 mb-4 flex items-center">
        <span class="w-1 h-6 bg-orange-600 rounded mr-3"></span>
        快速入口
      </h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <router-link
          to="/courses"
          class="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl text-white hover:shadow-lg transition-all"
        >
          <svg class="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          <span class="font-medium">课程学习</span>
        </router-link>
        <router-link
          to="/favorites"
          class="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl text-white hover:shadow-lg transition-all"
        >
          <svg class="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <span class="font-medium">我的收藏</span>
        </router-link>
        <router-link
          to="/history"
          class="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-green-500 to-green-600 rounded-xl text-white hover:shadow-lg transition-all"
        >
          <svg class="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span class="font-medium">学习记录</span>
        </router-link>
        <router-link
          :to="`/detail/${randomChar}`"
          class="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl text-white hover:shadow-lg transition-all cursor-pointer"
        >
          <svg class="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span class="font-medium">随机学习</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores'
import { popularHanzi, hanziDatabase, getRandomHanzi } from '@/data/hanziData'

const router = useRouter()
const store = useAppStore()

const searchText = ref('')
const errorMessage = ref('')
const randomChar = ref('一')

const recentHistory = computed(() => store.recentHistory)

const handleSearch = () => {
  const text = searchText.value.trim()
  errorMessage.value = ''
  
  if (!text) {
    errorMessage.value = '请输入汉字'
    return
  }
  
  if (text.length > 1) {
    errorMessage.value = '请输入单个汉字'
    return
  }
  
  const char = text[0]
  if (!/[\u4e00-\u9fa5]/.test(char)) {
    errorMessage.value = '请输入有效的汉字'
    return
  }
  
  router.push(`/detail/${char}`)
}

onMounted(() => {
  store.loadFromStorage()
  randomChar.value = getRandomHanzi()
})
</script>
