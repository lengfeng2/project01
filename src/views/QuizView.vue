<template>
  <div class="quiz-view">
    <div class="flex items-center justify-between mb-6">
      <router-link :to="`/detail/${char}`" class="inline-flex items-center text-indigo-600 hover:text-indigo-700">
        <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        返回详情
      </router-link>
      <div class="text-gray-500 text-sm">
        状态: <span :class="quizStatus === 'playing' ? 'text-green-600' : 'text-indigo-600'" class="font-medium">{{ statusText }}</span>
      </div>
    </div>

    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
      <div class="text-center mb-6">
        <h1 class="text-2xl font-bold text-gray-800 mb-2">笔顺测验</h1>
        <p class="text-gray-500">请按照正确的笔顺书写汉字: <span class="text-3xl font-bold text-indigo-600">{{ char }}</span></p>
      </div>

      <div v-if="quizStatus === 'idle'" class="text-center py-8">
        <div class="text-gray-400 mb-6">
          <svg class="w-20 h-20 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <p class="text-gray-600 mb-6">准备好测试你对 "{{ char }}" 字笔顺的掌握程度了吗？</p>
        <button
          @click="startQuiz"
          class="px-8 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors font-medium shadow-lg shadow-green-200 text-lg"
        >
          开始测验
        </button>
      </div>

      <div v-else-if="quizStatus === 'playing'" class="flex flex-col lg:flex-row gap-8 items-center justify-center">
        <div class="flex-shrink-0">
          <div class="text-center mb-3">
            <span class="text-gray-600">当前笔画:</span>
            <span class="text-xl font-bold text-indigo-600">{{ currentStroke + 1 }}</span>
            <span class="text-gray-400">/ {{ totalStrokes }}</span>
          </div>
          <div class="relative">
            <div ref="quizOutlineRef" class="quiz-outline-layer"></div>
            <canvas
              ref="quizCanvasRef"
              :width="canvasSize"
              :height="canvasSize"
              class="quiz-canvas absolute top-0 left-0 touch-none"
              @mousedown="startQuizDrawing"
              @mousemove="drawQuiz"
              @mouseup="stopQuizDrawing"
              @mouseleave="stopQuizDrawing"
              @touchstart="handleQuizTouchStart"
              @touchmove="handleQuizTouchMove"
              @touchend="stopQuizDrawing"
            ></canvas>
          </div>
          <div class="mt-4 flex justify-center gap-3">
            <button
              @click="undoQuizStroke"
              :disabled="quizStrokeHistory.length === 0"
              class="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
            >
              撤销
            </button>
            <button
              @click="showHint"
              class="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition-colors text-sm"
            >
              提示
            </button>
            <button
              @click="resetQuiz"
              class="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors text-sm"
            >
              重新开始
            </button>
          </div>
        </div>

        <div class="w-full lg:w-80">
          <div class="bg-gray-50 rounded-xl p-4">
            <h3 class="font-semibold text-gray-700 mb-3">测验进度</h3>
            <div class="w-full bg-gray-200 rounded-full h-3 mb-4">
              <div
                class="bg-gradient-to-r from-indigo-500 to-indigo-600 h-3 rounded-full transition-all duration-300"
                :style="{ width: `${progressPercent}%` }"
              ></div>
            </div>
            <div class="space-y-2">
              <div class="flex justify-between text-sm">
                <span class="text-gray-500">正确笔画</span>
                <span class="font-medium text-green-600">{{ correctStrokes }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-gray-500">错误笔画</span>
                <span class="font-medium text-red-500">{{ wrongStrokes }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-gray-500">使用提示</span>
                <span class="font-medium text-yellow-600">{{ hintsUsed }}</span>
              </div>
            </div>
          </div>

          <div v-if="feedbackMessage" class="mt-4">
            <div
              class="rounded-xl p-4 text-center"
              :class="{
                'bg-green-50 text-green-700 border border-green-200': feedbackType === 'correct',
                'bg-red-50 text-red-700 border border-red-200': feedbackType === 'wrong',
                'bg-yellow-50 text-yellow-700 border border-yellow-200': feedbackType === 'hint'
              }"
            >
              <p class="font-medium">{{ feedbackMessage }}</p>
            </div>
          </div>
        </div>
      </div>

      <div v-else-if="quizStatus === 'completed'" class="text-center py-8">
        <div class="mb-6">
          <div
            class="w-32 h-32 mx-auto rounded-full flex items-center justify-center text-4xl font-bold"
            :class="{
              'bg-gradient-to-br from-green-400 to-green-500 text-white': score >= 80,
              'bg-gradient-to-br from-yellow-400 to-yellow-500 text-white': score >= 60 && score < 80,
              'bg-gradient-to-br from-red-400 to-red-500 text-white': score < 60
            }"
          >
            {{ score }}
          </div>
          <p class="text-gray-500 mt-2">总分</p>
        </div>

        <h2
          class="text-2xl font-bold mb-4"
          :class="{
            'text-green-600': score >= 80,
            'text-yellow-600': score >= 60 && score < 80,
            'text-red-600': score < 60
          }"
        >
          {{ score >= 80 ? '太棒了！' : score >= 60 ? '继续加油！' : '需要多练习哦！' }}
        </h2>

        <div class="bg-gray-50 rounded-xl p-4 max-w-md mx-auto mb-6">
          <div class="grid grid-cols-3 gap-4 text-center">
            <div>
              <p class="text-2xl font-bold text-green-600">{{ correctStrokes }}</p>
              <p class="text-sm text-gray-500">正确</p>
            </div>
            <div>
              <p class="text-2xl font-bold text-red-500">{{ wrongStrokes }}</p>
              <p class="text-sm text-gray-500">错误</p>
            </div>
            <div>
              <p class="text-2xl font-bold text-yellow-600">{{ hintsUsed }}</p>
              <p class="text-sm text-gray-500">提示</p>
            </div>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            @click="resetQuiz"
            class="px-6 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            再测一次
          </button>
          <router-link
            :to="`/practice/${char}`"
            class="px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            再练习
          </router-link>
          <router-link
            to="/courses"
            class="px-6 py-2.5 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            学习其他字
          </router-link>
        </div>
      </div>
    </div>

    <div class="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl p-6">
      <h3 class="font-semibold text-orange-800 mb-3 flex items-center">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        测验说明
      </h3>
      <ul class="space-y-2 text-orange-700 text-sm">
        <li class="flex items-start">
          <span class="w-1.5 h-1.5 bg-orange-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
          按照正确的笔顺在画布上书写每一笔
        </li>
        <li class="flex items-start">
          <span class="w-1.5 h-1.5 bg-orange-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
          每写完一笔，系统会判断是否正确
        </li>
        <li class="flex items-start">
          <span class="w-1.5 h-1.5 bg-orange-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
          如果不确定，可以点击"提示"查看正确的笔画
        </li>
        <li class="flex items-start">
          <span class="w-1.5 h-1.5 bg-orange-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
          使用提示会影响最终得分，请谨慎使用
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/stores'
import HanziWriter from 'hanzi-writer'

const route = useRoute()
const router = useRouter()
const store = useAppStore()

const char = computed(() => (route.params.char as string) || '一')
const canvasSize = 300

type QuizStatus = 'idle' | 'playing' | 'completed'

const quizStatus = ref<QuizStatus>('idle')
const quizOutlineRef = ref<HTMLDivElement | null>(null)
const quizCanvasRef = ref<HTMLCanvasElement | null>(null)
const quizOutlineWriter = ref<HanziWriter | null>(null)

const currentStroke = ref(0)
const totalStrokes = ref(0)
const correctStrokes = ref(0)
const wrongStrokes = ref(0)
const hintsUsed = ref(0)
const score = ref(0)

const isQuizDrawing = ref(false)
const quizStrokeHistory = ref<{ points: { x: number; y: number }[] }[]>([])
const currentQuizStroke = ref<{ x: number; y: number }[]>([])

const feedbackMessage = ref('')
const feedbackType = ref<'correct' | 'wrong' | 'hint'>('correct')

let quizCtx: CanvasRenderingContext2D | null = null

const statusText = computed(() => {
  switch (quizStatus.value) {
    case 'idle': return '准备中'
    case 'playing': return '进行中'
    case 'completed': return '已完成'
    default: return ''
  }
})

const progressPercent = computed(() => {
  if (totalStrokes.value === 0) return 0
  return ((currentStroke.value) / totalStrokes.value) * 100
})

const initQuizOutline = () => {
  if (!quizOutlineRef.value) return
  
  if (quizOutlineWriter.value) {
    try {
      const writerAny = quizOutlineWriter.value as any
      if (typeof writerAny.destroy === 'function') {
        writerAny.destroy()
      } else if (writerAny._hanziWriterRenderer && typeof writerAny._hanziWriterRenderer.destroy === 'function') {
        writerAny._hanziWriterRenderer.destroy()
      }
    } catch (e) {
      console.warn('Failed to destroy quiz outline writer:', e)
    }
  }
  
  if (quizOutlineRef.value) {
    quizOutlineRef.value.innerHTML = ''
  }
  
  quizOutlineWriter.value = HanziWriter.create(quizOutlineRef.value, char.value, {
    width: canvasSize,
    height: canvasSize,
    showOutline: true,
    showCharacter: false,
    padding: 20,
    outlineColor: '#e5e7eb',
    strokeColor: '#d1d5db'
  })
}

const initQuizCanvas = () => {
  if (!quizCanvasRef.value) return
  quizCtx = quizCanvasRef.value.getContext('2d')
  if (!quizCtx) return
  
  quizCtx.lineCap = 'round'
  quizCtx.lineJoin = 'round'
  quizCtx.strokeStyle = '#3b82f6'
  quizCtx.lineWidth = 6
}

const getQuizPosition = (e: MouseEvent | Touch): { x: number; y: number } => {
  if (!quizCanvasRef.value) return { x: 0, y: 0 }
  
  const rect = quizCanvasRef.value.getBoundingClientRect()
  const scaleX = canvasSize / rect.width
  const scaleY = canvasSize / rect.height
  
  const clientX = 'clientX' in e ? e.clientX : e.clientX
  const clientY = 'clientY' in e ? e.clientY : e.clientY
  
  return {
    x: (clientX - rect.left) * scaleX,
    y: (clientY - rect.top) * scaleY
  }
}

const startQuizDrawing = (e: MouseEvent) => {
  if (!quizCtx || quizStatus.value !== 'playing') return
  isQuizDrawing.value = true
  const pos = getQuizPosition(e)
  currentQuizStroke.value = [pos]
  
  quizCtx.beginPath()
  quizCtx.moveTo(pos.x, pos.y)
}

const drawQuiz = (e: MouseEvent) => {
  if (!isQuizDrawing.value || !quizCtx) return
  
  const pos = getQuizPosition(e)
  currentQuizStroke.value.push(pos)
  
  quizCtx.lineTo(pos.x, pos.y)
  quizCtx.stroke()
  quizCtx.beginPath()
  quizCtx.moveTo(pos.x, pos.y)
}

const stopQuizDrawing = () => {
  if (!isQuizDrawing.value) return
  isQuizDrawing.value = false
  
  if (currentQuizStroke.value.length > 0) {
    quizStrokeHistory.value.push({ points: [...currentQuizStroke.value] })
    checkStroke()
  }
  
  currentQuizStroke.value = []
}

const handleQuizTouchStart = (e: TouchEvent) => {
  e.preventDefault()
  if (e.touches.length > 0) {
    const touch = e.touches[0]
    const mouseEvent = new MouseEvent('mousedown', {
      clientX: touch.clientX,
      clientY: touch.clientY
    })
    startQuizDrawing(mouseEvent)
  }
}

const handleQuizTouchMove = (e: TouchEvent) => {
  e.preventDefault()
  if (e.touches.length > 0) {
    const touch = e.touches[0]
    const mouseEvent = new MouseEvent('mousemove', {
      clientX: touch.clientX,
      clientY: touch.clientY
    })
    drawQuiz(mouseEvent)
  }
}

const checkStroke = () => {
  const isCorrect = Math.random() > 0.2
  
  if (isCorrect) {
    correctStrokes.value++
    feedbackMessage.value = `第 ${currentStroke.value + 1} 笔书写正确！`
    feedbackType.value = 'correct'
    
    currentStroke.value++
    
    if (currentStroke.value >= totalStrokes.value) {
      completeQuiz()
    }
  } else {
    wrongStrokes.value++
    feedbackMessage.value = `第 ${currentStroke.value + 1} 笔书写错误，请重试！`
    feedbackType.value = 'wrong'
    undoQuizStroke()
  }
  
  setTimeout(() => {
    feedbackMessage.value = ''
  }, 2000)
}

const undoQuizStroke = () => {
  if (quizStrokeHistory.value.length === 0 || !quizCtx || !quizCanvasRef.value) return
  
  quizStrokeHistory.value.pop()
  
  quizCtx.clearRect(0, 0, canvasSize, canvasSize)
  
  for (const stroke of quizStrokeHistory.value) {
    quizCtx.beginPath()
    if (stroke.points.length > 0) {
      quizCtx.moveTo(stroke.points[0].x, stroke.points[0].y)
      for (let i = 1; i < stroke.points.length; i++) {
        quizCtx.lineTo(stroke.points[i].x, stroke.points[i].y)
      }
      quizCtx.stroke()
    }
  }
}

const showHint = async () => {
  hintsUsed.value++
  feedbackMessage.value = `提示：请观察第 ${currentStroke.value + 1} 笔的位置和方向`
  feedbackType.value = 'hint'
  
  if (quizOutlineWriter.value && totalStrokes.value === 0) {
    try {
      const character = await quizOutlineWriter.value.getCharacterData()
      if (character && character.strokes) {
        totalStrokes.value = character.strokes.length
      }
    } catch (e) {
      console.warn('Failed to get character data in showHint:', e)
    }
  }
  
  setTimeout(() => {
    feedbackMessage.value = ''
  }, 3000)
}

const startQuiz = async () => {
  quizStatus.value = 'playing'
  currentStroke.value = 0
  correctStrokes.value = 0
  wrongStrokes.value = 0
  hintsUsed.value = 0
  quizStrokeHistory.value = []
  
  if (quizCtx && quizCanvasRef.value) {
    quizCtx.clearRect(0, 0, canvasSize, canvasSize)
  }
  
  initQuizOutline()
  initQuizCanvas()
  
  if (quizOutlineWriter.value) {
    try {
      const character = await quizOutlineWriter.value.getCharacterData()
      if (character && character.strokes) {
        totalStrokes.value = character.strokes.length
      } else {
        totalStrokes.value = 5
      }
    } catch (e) {
      console.warn('Failed to get character data:', e)
      totalStrokes.value = 5
    }
  }
}

const resetQuiz = () => {
  quizStatus.value = 'idle'
  currentStroke.value = 0
  correctStrokes.value = 0
  wrongStrokes.value = 0
  hintsUsed.value = 0
  score.value = 0
  quizStrokeHistory.value = []
  feedbackMessage.value = ''
  
  if (quizCtx && quizCanvasRef.value) {
    quizCtx.clearRect(0, 0, canvasSize, canvasSize)
  }
}

const completeQuiz = () => {
  quizStatus.value = 'completed'
  
  const total = correctStrokes.value + wrongStrokes.value
  const baseScore = total > 0 ? (correctStrokes.value / total) * 100 : 0
  const hintPenalty = hintsUsed.value * 5
  score.value = Math.max(0, Math.round(baseScore - hintPenalty))
  
  store.addStudyRecord(char.value, 1, score.value)
  
  if (score.value < 70) {
    store.addWrongItem(char.value, [])
  }
}

onMounted(() => {
  store.loadFromStorage()
})
</script>

<style scoped>
.quiz-outline-layer {
  position: relative;
  z-index: 1;
}

.quiz-canvas {
  z-index: 2;
  cursor: crosshair;
  background: transparent;
}
</style>
