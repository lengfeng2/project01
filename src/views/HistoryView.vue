<template>
  <div class="history-view">
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-800 mb-2">学习记录</h1>
      <p class="text-gray-500">查看你的汉字学习进度</p>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <div class="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl p-5 text-white">
        <div class="text-3xl font-bold mb-1">{{ store.studyHistory.length }}</div>
        <div class="text-indigo-100 text-sm">学习汉字</div>
      </div>
      <div class="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-5 text-white">
        <div class="text-3xl font-bold mb-1">{{ totalPracticeCount }}</div>
        <div class="text-green-100 text-sm">练习次数</div>
      </div>
      <div class="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-5 text-white">
        <div class="text-3xl font-bold mb-1">{{ averageScore }}</div>
        <div class="text-orange-100 text-sm">平均得分</div>
      </div>
      <div class="bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl p-5 text-white">
        <div class="text-3xl font-bold mb-1">{{ store.wrongList.length }}</div>
        <div class="text-pink-100 text-sm">待复习</div>
      </div>
    </div>

    <div v-if="store.studyHistory.length > 0" class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div class="p-6 border-b border-gray-100">
        <div class="flex items-center justify-between">
          <h3 class="font-medium text-gray-700">学习列表</h3>
          <div class="flex items-center gap-2">
            <select
              v-model="sortBy"
              class="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            >
              <option value="recent">最近学习</option>
              <option value="practice">练习次数</option>
              <option value="score">测验得分</option>
            </select>
            <button
              @click="clearAllHistory"
              class="text-sm text-red-500 hover:text-red-600 transition-colors"
            >
              清空记录
            </button>
          </div>
        </div>
      </div>

      <div class="divide-y divide-gray-50">
        <div
          v-for="record in sortedHistory"
          :key="record.char"
          class="p-4 hover:bg-gray-50 transition-colors"
        >
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-4">
              <router-link
                :to="`/detail/${record.char}`"
                class="w-14 h-14 flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border border-indigo-100 hover:border-indigo-300 transition-colors"
              >
                <span class="text-2xl font-medium text-gray-800">{{ record.char }}</span>
              </router-link>
              <div>
                <div class="flex items-center gap-2">
                  <span class="font-medium text-gray-800">{{ record.char }}</span>
                  <span
                    v-if="record.testScore !== undefined"
                    class="text-xs px-2 py-0.5 rounded-full"
                    :class="{
                      'bg-green-100 text-green-700': record.testScore >= 80,
                      'bg-yellow-100 text-yellow-700': record.testScore >= 60 && record.testScore < 80,
                      'bg-red-100 text-red-700': record.testScore < 60
                    }"
                  >
                    {{ record.testScore }}分
                  </span>
                </div>
                <div class="text-sm text-gray-500 mt-0.5">
                  练习 {{ record.practiceCount }} 次 · {{ formatDateTime(record.timestamp) }}
                </div>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <router-link
                :to="`/detail/${record.char}`"
                class="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                title="查看详情"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </router-link>
              <router-link
                :to="`/practice/${record.char}`"
                class="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                title="再练习"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="store.wrongList.length > 0" class="mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div class="p-6 border-b border-gray-100">
        <h3 class="font-medium text-gray-700 flex items-center">
          <svg class="w-5 h-5 mr-2 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          待复习汉字 ({{ store.wrongList.length }})
        </h3>
      </div>
      <div class="p-6">
        <div class="flex flex-wrap gap-3">
          <div
            v-for="item in store.wrongList"
            :key="item.char"
            class="group relative"
          >
            <router-link
              :to="`/detail/${item.char}`"
              class="inline-flex items-center px-4 py-2 bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-lg hover:bg-yellow-100 hover:border-yellow-300 transition-colors"
            >
              <span class="text-xl font-medium mr-2">{{ item.char }}</span>
              <span class="text-xs text-yellow-600">{{ formatDate(item.timestamp) }}</span>
            </router-link>
            <button
              @click="removeWrongItem(item.char)"
              class="absolute -top-2 -right-2 w-5 h-5 bg-green-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-green-600 text-xs"
              title="已掌握"
            >
              ✓
            </button>
          </div>
        </div>
        <p class="text-sm text-gray-500 mt-4">
          这些汉字测验得分较低，建议多加练习。掌握后可以点击标记为已掌握。
        </p>
      </div>
    </div>

    <div v-else-if="store.studyHistory.length === 0" class="text-center py-16">
      <div class="text-gray-300 mb-4">
        <svg class="w-24 h-24 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <p class="text-gray-500 text-lg mb-2">还没有学习记录</p>
      <p class="text-gray-400 text-sm mb-6">开始学习汉字，记录你的学习进度</p>
      <router-link
        to="/courses"
        class="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
      >
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
        开始学习
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useAppStore } from '@/stores'

const store = useAppStore()

const sortBy = ref('recent')

const totalPracticeCount = computed(() => {
  return store.studyHistory.reduce((sum, r) => sum + r.practiceCount, 0)
})

const averageScore = computed(() => {
  const scoredRecords = store.studyHistory.filter(r => r.testScore !== undefined)
  if (scoredRecords.length === 0) return '-'
  const avg = scoredRecords.reduce((sum, r) => sum + (r.testScore || 0), 0) / scoredRecords.length
  return Math.round(avg)
})

const sortedHistory = computed(() => {
  const history = [...store.studyHistory]
  
  switch (sortBy.value) {
    case 'recent':
      return history.sort((a, b) => b.timestamp - a.timestamp)
    case 'practice':
      return history.sort((a, b) => b.practiceCount - a.practiceCount)
    case 'score':
      return history.sort((a, b) => (b.testScore || 0) - (a.testScore || 0))
    default:
      return history
  }
})

const formatDateTime = (timestamp: number): string => {
  const date = new Date(timestamp)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) {
    const hours = date.getHours().toString().padStart(2, '0')
    const minutes = date.getMinutes().toString().padStart(2, '0')
    return `${hours}:${minutes}`
  } else if (diffDays === 1) {
    return '昨天'
  } else if (diffDays < 7) {
    return `${diffDays}天前`
  } else {
    const month = date.getMonth() + 1
    const day = date.getDate()
    return `${month}月${day}日`
  }
}

const formatDate = (timestamp: number): string => {
  const date = new Date(timestamp)
  const month = date.getMonth() + 1
  const day = date.getDate()
  return `${month}/${day}`
}

const removeWrongItem = (char: string) => {
  store.removeWrongItem(char)
}

const clearAllHistory = () => {
  if (confirm('确定要清空所有学习记录吗？此操作不可恢复。')) {
    while (store.studyHistory.length > 0) {
      store.studyHistory.pop()
    }
    store.saveToStorage()
  }
}

onMounted(() => {
  store.loadFromStorage()
})
</script>
