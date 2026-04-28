<template>
  <div class="practice-view">
    <div class="flex items-center justify-between mb-6">
      <router-link :to="`/detail/${char}`" class="inline-flex items-center text-indigo-600 hover:text-indigo-700">
        <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        返回详情
      </router-link>
      <div class="text-gray-500 text-sm">
        练习次数: <span class="font-medium text-indigo-600">{{ practiceCount }}</span>
      </div>
    </div>

    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
      <div class="text-center mb-6">
        <h1 class="text-2xl font-bold text-gray-800 mb-2">描红练习</h1>
        <p class="text-gray-500">请在下方画布上按照笔顺书写汉字: <span class="text-3xl font-bold text-indigo-600">{{ char }}</span></p>
      </div>

      <div class="flex flex-col lg:flex-row gap-8 items-center justify-center">
        <div class="flex-shrink-0">
          <h3 class="text-center text-gray-600 font-medium mb-3">参考动画</h3>
          <HanziWriterCanvas
            :character="char"
            :width="250"
            :height="250"
            :show-controls="true"
            class="border-2 border-gray-200 rounded-xl p-2"
          />
        </div>

        <div class="hidden lg:flex items-center">
          <svg class="w-12 h-12 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>

        <div class="flex-shrink-0">
          <h3 class="text-center text-gray-600 font-medium mb-3">练习书写</h3>
          <div class="border-2 border-gray-200 rounded-xl p-2">
            <WritingCanvas
              ref="writingCanvasRef"
              :character="char"
              :width="250"
              :height="250"
              :show-controls="true"
              @stroke-drawn="handleStrokeDrawn"
              @canvas-cleared="handleCanvasCleared"
            />
          </div>
        </div>
      </div>

      <div class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          @click="completePractice"
          class="px-8 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors font-medium shadow-lg shadow-green-200"
        >
          完成练习
        </button>
        <button
          @click="clearAndNext"
          class="px-8 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors font-medium shadow-lg shadow-indigo-200"
        >
          重新书写
        </button>
        <router-link
          :to="`/quiz/${char}`"
          class="px-8 py-3 bg-orange-600 text-white rounded-xl hover:bg-orange-700 transition-colors font-medium shadow-lg shadow-orange-200"
        >
          开始测验
        </router-link>
      </div>
    </div>

    <div class="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-2xl p-6">
      <h3 class="font-semibold text-indigo-800 mb-3 flex items-center">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        练习提示
      </h3>
      <ul class="space-y-2 text-indigo-700 text-sm">
        <li class="flex items-start">
          <span class="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
          先观察左侧的笔顺动画，了解正确的书写顺序
        </li>
        <li class="flex items-start">
          <span class="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
          使用鼠标或手指在右侧画布上进行描红练习
        </li>
        <li class="flex items-start">
          <span class="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
          可以调整笔画粗细和颜色，选择最适合你的练习方式
        </li>
        <li class="flex items-start">
          <span class="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
          练习完成后点击"开始测验"检验你的学习成果
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/stores'
import HanziWriterCanvas from '@/components/HanziWriterCanvas.vue'
import WritingCanvas from '@/components/WritingCanvas.vue'

const route = useRoute()
const router = useRouter()
const store = useAppStore()

const char = computed(() => (route.params.char as string) || '一')
const practiceCount = ref(1)
const writingCanvasRef = ref<InstanceType<typeof WritingCanvas> | null>(null)

const handleStrokeDrawn = () => {
}

const handleCanvasCleared = () => {
}

const completePractice = () => {
  store.addStudyRecord(char.value, practiceCount.value)
  alert(`练习完成！已记录本次练习。\n\n点击"开始测验"检验你的学习成果吧！`)
  router.push(`/quiz/${char.value}`)
}

const clearAndNext = () => {
  if (writingCanvasRef.value) {
    writingCanvasRef.value.clearCanvas()
  }
  practiceCount.value++
}

onMounted(() => {
  store.loadFromStorage()
})
</script>
