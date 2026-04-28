<template>
  <div class="detail-view">
    <router-link to="/" class="inline-flex items-center text-indigo-600 hover:text-indigo-700 mb-6">
      <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
      返回首页
    </router-link>

    <div v-if="hanziInfo" class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
      <div class="flex flex-col md:flex-row gap-6">
        <div class="flex-shrink-0 flex flex-col items-center">
          <HanziWriterCanvas
            :character="char"
            :width="280"
            :height="280"
            :show-controls="true"
            class="mb-4"
          />
          <div class="flex gap-2">
            <button
              @click="goToPractice"
              class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
            >
              描红练习
            </button>
            <button
              @click="goToQuiz"
              class="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm"
            >
              笔顺测验
            </button>
            <button
              @click="toggleFavorite"
              class="px-4 py-2 rounded-lg transition-colors text-sm"
              :class="isFavorite ? 'bg-pink-600 text-white hover:bg-pink-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
            >
              {{ isFavorite ? '已收藏' : '收藏' }}
            </button>
          </div>
        </div>

        <div class="flex-1">
          <div class="flex items-center gap-4 mb-6">
            <span class="text-6xl font-bold text-gray-800">{{ hanziInfo.char }}</span>
            <div>
              <div class="text-2xl text-indigo-600 font-medium">
                {{ hanziInfo.pinyin.join(' / ') }}
              </div>
              <div class="flex gap-4 mt-2 text-sm text-gray-500">
                <span>部首: {{ hanziInfo.radical }}</span>
                <span>笔画: {{ hanziInfo.strokes }}画</span>
              </div>
            </div>
          </div>

          <div class="mb-6">
            <h3 class="text-lg font-semibold text-gray-700 mb-2">释义</h3>
            <p class="text-gray-600 leading-relaxed">{{ hanziInfo.meaning }}</p>
          </div>

          <div>
            <h3 class="text-lg font-semibold text-gray-700 mb-2">组词</h3>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="word in hanziInfo.words"
                :key="word"
                class="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm hover:bg-indigo-100 transition-colors cursor-pointer"
              >
                {{ word }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-16">
      <div class="text-gray-400 mb-4">
        <svg class="w-24 h-24 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <p class="text-gray-500 text-lg mb-2">未找到该汉字的详细信息</p>
      <p class="text-gray-400 text-sm mb-4">但您仍可以查看笔顺动画和进行练习</p>
      
      <div class="flex flex-col items-center">
        <HanziWriterCanvas
          :character="char"
          :width="280"
          :height="280"
          :show-controls="true"
          class="mb-4"
        />
        <div class="flex gap-2">
          <button
            @click="goToPractice"
            class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
          >
            描红练习
          </button>
          <button
            @click="goToQuiz"
            class="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm"
          >
            笔顺测验
          </button>
        </div>
      </div>
    </div>

    <div v-if="relatedChars.length > 0" class="mt-8">
      <h2 class="text-xl font-semibold text-gray-800 mb-4 flex items-center">
        <span class="w-1 h-6 bg-indigo-600 rounded mr-3"></span>
        相关汉字
      </h2>
      <div class="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-3">
        <router-link
          v-for="relatedChar in relatedChars"
          :key="relatedChar"
          :to="`/detail/${relatedChar}`"
          class="aspect-square flex items-center justify-center bg-white rounded-xl border border-gray-200 hover:border-indigo-500 hover:shadow-lg transition-all cursor-pointer text-2xl font-medium text-gray-800 hover:text-indigo-600"
        >
          {{ relatedChar }}
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/stores'
import { getHanziInfo, hanziDatabase } from '@/data/hanziData'
import HanziWriterCanvas from '@/components/HanziWriterCanvas.vue'

const route = useRoute()
const router = useRouter()
const store = useAppStore()

const char = computed(() => (route.params.char as string) || '一')
const hanziInfo = computed(() => getHanziInfo(char.value))
const isFavorite = computed(() => store.isFavorite(char.value))

const relatedChars = ref<string[]>([])

const goToPractice = () => {
  router.push(`/practice/${char.value}`)
}

const goToQuiz = () => {
  router.push(`/quiz/${char.value}`)
}

const toggleFavorite = () => {
  store.toggleFavorite(char.value)
}

onMounted(() => {
  store.loadFromStorage()
  store.addStudyRecord(char.value, 1)
  
  const allChars = Object.keys(hanziDatabase)
  const currentIndex = allChars.indexOf(char.value)
  if (currentIndex >= 0) {
    const start = Math.max(0, currentIndex - 5)
    const end = Math.min(allChars.length, currentIndex + 6)
    relatedChars.value = allChars.slice(start, end).filter(c => c !== char.value)
  } else {
    relatedChars.value = allChars.slice(0, 10)
  }
})
</script>
