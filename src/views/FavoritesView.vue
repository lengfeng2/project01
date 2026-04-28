<template>
  <div class="favorites-view">
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-800 mb-2">我的收藏</h1>
      <p class="text-gray-500">收藏的汉字列表，共 <span class="font-medium text-indigo-600">{{ store.favorites.length }}</span> 个汉字</p>
    </div>

    <div v-if="store.favorites.length > 0" class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div class="flex items-center justify-between mb-4">
        <h3 class="font-medium text-gray-700">收藏列表</h3>
        <button
          @click="clearAllFavorites"
          class="text-sm text-red-500 hover:text-red-600 transition-colors"
        >
          清空全部
        </button>
      </div>
      
      <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
        <div
          v-for="item in store.favorites"
          :key="item.char"
          class="group relative aspect-square bg-gray-50 rounded-xl border border-gray-200 hover:border-indigo-300 hover:shadow-md transition-all"
        >
          <router-link
            :to="`/detail/${item.char}`"
            class="absolute inset-0 flex flex-col items-center justify-center"
          >
            <span class="text-2xl font-medium text-gray-800 group-hover:text-indigo-600 transition-colors">{{ item.char }}</span>
            <span class="text-xs text-gray-400 mt-1">{{ formatDate(item.timestamp) }}</span>
          </router-link>
          <button
            @click.stop="removeFavorite(item.char)"
            class="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-red-600"
            title="取消收藏"
          >
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-16">
      <div class="text-gray-300 mb-4">
        <svg class="w-24 h-24 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </div>
      <p class="text-gray-500 text-lg mb-2">还没有收藏的汉字</p>
      <p class="text-gray-400 text-sm mb-6">在汉字详情页点击收藏按钮，将难写的汉字加入收藏夹</p>
      <router-link
        to="/courses"
        class="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
      >
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
        去学习汉字
      </router-link>
    </div>

    <div v-if="store.favorites.length > 0" class="mt-8 bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-6">
      <h3 class="font-semibold text-pink-800 mb-3 flex items-center">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
        收藏小贴士
      </h3>
      <ul class="space-y-2 text-pink-700 text-sm">
        <li class="flex items-start">
          <span class="w-1.5 h-1.5 bg-pink-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
          收藏难以掌握的汉字，方便随时复习
        </li>
        <li class="flex items-start">
          <span class="w-1.5 h-1.5 bg-pink-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
          定期复习收藏的汉字，巩固记忆
        </li>
        <li class="flex items-start">
          <span class="w-1.5 h-1.5 bg-pink-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
          已经掌握的汉字可以从收藏中移除
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAppStore } from '@/stores'

const store = useAppStore()

const formatDate = (timestamp: number): string => {
  const date = new Date(timestamp)
  const month = date.getMonth() + 1
  const day = date.getDate()
  return `${month}/${day}`
}

const removeFavorite = (char: string) => {
  store.toggleFavorite(char)
}

const clearAllFavorites = () => {
  if (confirm('确定要清空所有收藏吗？')) {
    while (store.favorites.length > 0) {
      store.favorites.pop()
    }
    store.saveToStorage()
  }
}

onMounted(() => {
  store.loadFromStorage()
})
</script>
