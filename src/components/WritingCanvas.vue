<template>
  <div class="writing-canvas-container">
    <div class="relative">
      <div ref="outlineRef" class="outline-layer"></div>
      <canvas
        ref="canvasRef"
        :width="canvasWidth"
        :height="canvasHeight"
        class="writing-canvas absolute top-0 left-0 touch-none"
        @mousedown="startDrawing"
        @mousemove="draw"
        @mouseup="stopDrawing"
        @mouseleave="stopDrawing"
        @touchstart="handleTouchStart"
        @touchmove="handleTouchMove"
        @touchend="stopDrawing"
      ></canvas>
    </div>
    <div v-if="showControls" class="controls mt-4">
      <div class="flex items-center justify-center gap-2">
        <button
          @click="clearCanvas"
          class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          清除
        </button>
        <button
          @click="undoStroke"
          :disabled="strokeHistory.length === 0"
          class="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          撤销
        </button>
        <button
          @click="showOutline = !showOutline"
          class="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          {{ showOutline ? '隐藏轮廓' : '显示轮廓' }}
        </button>
      </div>
      <div class="flex items-center justify-center gap-3 mt-3">
        <span class="text-gray-600 text-sm">笔画粗细:</span>
        <input
          type="range"
          v-model="lineWidth"
          min="2"
          max="12"
          step="1"
          class="w-24 accent-indigo-600"
        />
        <span class="text-indigo-600 font-medium text-sm">{{ lineWidth }}px</span>
      </div>
      <div class="flex items-center justify-center gap-3 mt-3">
        <span class="text-gray-600 text-sm">颜色:</span>
        <div class="flex gap-2">
          <button
            v-for="color in colors"
            :key="color"
            @click="strokeColor = color"
            :style="{ backgroundColor: color }"
            class="w-8 h-8 rounded-full border-2 transition-transform"
            :class="{ 'border-gray-800 scale-110': strokeColor === color, 'border-gray-200': strokeColor !== color }"
          ></button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import HanziWriter from 'hanzi-writer'

const props = withDefaults(
  defineProps<{
    character: string
    width?: number
    height?: number
    showControls?: boolean
  }>(),
  {
    width: 300,
    height: 300,
    showControls: true
  }
)

const emit = defineEmits<{
  (e: 'strokeDrawn', strokeData: { points: { x: number; y: number }[] }): void
  (e: 'canvasCleared'): void
}>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
const outlineRef = ref<HTMLDivElement | null>(null)
const outlineWriter = ref<HanziWriter | null>(null)

const canvasWidth = ref(props.width)
const canvasHeight = ref(props.height)
const lineWidth = ref(6)
const strokeColor = ref('#3b82f6')
const showOutline = ref(true)

const isDrawing = ref(false)
const currentStroke = ref<{ x: number; y: number }[]>([])
const strokeHistory = ref<{ points: { x: number; y: number }[]; color: string; width: number }[]>([])

const colors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#000000']

let ctx: CanvasRenderingContext2D | null = null

const initCanvas = () => {
  if (!canvasRef.value) return
  ctx = canvasRef.value.getContext('2d')
  if (!ctx) return
  
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.strokeStyle = strokeColor.value
  ctx.lineWidth = lineWidth.value
}

const initOutline = () => {
  if (!outlineRef.value) return
  
  if (outlineWriter.value) {
    try {
      const writerAny = outlineWriter.value as any
      if (typeof writerAny.destroy === 'function') {
        writerAny.destroy()
      } else if (writerAny._hanziWriterRenderer && typeof writerAny._hanziWriterRenderer.destroy === 'function') {
        writerAny._hanziWriterRenderer.destroy()
      }
    } catch (e) {
      console.warn('Failed to destroy outline writer:', e)
    }
  }
  
  if (outlineRef.value) {
    outlineRef.value.innerHTML = ''
  }
  
  outlineWriter.value = HanziWriter.create(outlineRef.value, props.character, {
    width: props.width,
    height: props.height,
    showOutline: true,
    showCharacter: false,
    padding: 20,
    outlineColor: '#d1d5db',
    strokeColor: '#d1d5db'
  })
}

const getPosition = (e: MouseEvent | Touch): { x: number; y: number } => {
  if (!canvasRef.value) return { x: 0, y: 0 }
  
  const rect = canvasRef.value.getBoundingClientRect()
  const scaleX = canvasWidth.value / rect.width
  const scaleY = canvasHeight.value / rect.height
  
  const clientX = 'clientX' in e ? e.clientX : e.clientX
  const clientY = 'clientY' in e ? e.clientY : e.clientY
  
  return {
    x: (clientX - rect.left) * scaleX,
    y: (clientY - rect.top) * scaleY
  }
}

const startDrawing = (e: MouseEvent) => {
  if (!ctx) return
  isDrawing.value = true
  const pos = getPosition(e)
  currentStroke.value = [pos]
  
  ctx.beginPath()
  ctx.moveTo(pos.x, pos.y)
  ctx.strokeStyle = strokeColor.value
  ctx.lineWidth = lineWidth.value
}

const draw = (e: MouseEvent) => {
  if (!isDrawing.value || !ctx) return
  
  const pos = getPosition(e)
  currentStroke.value.push(pos)
  
  ctx.lineTo(pos.x, pos.y)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(pos.x, pos.y)
}

const stopDrawing = () => {
  if (!isDrawing.value) return
  isDrawing.value = false
  
  if (currentStroke.value.length > 0) {
    strokeHistory.value.push({
      points: [...currentStroke.value],
      color: strokeColor.value,
      width: lineWidth.value
    })
    emit('strokeDrawn', { points: [...currentStroke.value] })
  }
  
  currentStroke.value = []
}

const handleTouchStart = (e: TouchEvent) => {
  e.preventDefault()
  if (e.touches.length > 0) {
    const touch = e.touches[0]
    const mouseEvent = new MouseEvent('mousedown', {
      clientX: touch.clientX,
      clientY: touch.clientY
    })
    startDrawing(mouseEvent)
  }
}

const handleTouchMove = (e: TouchEvent) => {
  e.preventDefault()
  if (e.touches.length > 0) {
    const touch = e.touches[0]
    const mouseEvent = new MouseEvent('mousemove', {
      clientX: touch.clientX,
      clientY: touch.clientY
    })
    draw(mouseEvent)
  }
}

const clearCanvas = () => {
  if (!ctx || !canvasRef.value) return
  
  ctx.clearRect(0, 0, canvasWidth.value, canvasHeight.value)
  strokeHistory.value = []
  emit('canvasCleared')
}

const undoStroke = () => {
  if (strokeHistory.value.length === 0 || !ctx || !canvasRef.value) return
  
  strokeHistory.value.pop()
  
  ctx.clearRect(0, 0, canvasWidth.value, canvasHeight.value)
  
  for (const stroke of strokeHistory.value) {
    ctx.strokeStyle = stroke.color
    ctx.lineWidth = stroke.width
    ctx.beginPath()
    
    if (stroke.points.length > 0) {
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y)
      
      for (let i = 1; i < stroke.points.length; i++) {
        ctx.lineTo(stroke.points[i].x, stroke.points[i].y)
      }
      
      ctx.stroke()
    }
  }
}

watch(() => props.character, () => {
  nextTick(() => {
    initOutline()
    clearCanvas()
  })
}, { immediate: true })

watch(showOutline, (val) => {
  if (outlineRef.value) {
    outlineRef.value.style.opacity = val ? '1' : '0'
  }
})

onMounted(() => {
  initCanvas()
  initOutline()
})

onUnmounted(() => {
  if (outlineWriter.value) {
    try {
      const writerAny = outlineWriter.value as any
      if (typeof writerAny.destroy === 'function') {
        writerAny.destroy()
      } else if (writerAny._hanziWriterRenderer && typeof writerAny._hanziWriterRenderer.destroy === 'function') {
        writerAny._hanziWriterRenderer.destroy()
      }
    } catch (e) {
      console.warn('Failed to destroy outline writer on unmount:', e)
    }
  }
})

defineExpose({
  clearCanvas,
  undoStroke
})
</script>

<style scoped>
.writing-canvas-container {
  position: relative;
}

.outline-layer {
  position: relative;
  z-index: 1;
}

.writing-canvas {
  z-index: 2;
  cursor: crosshair;
  background: transparent;
}

input[type='range'] {
  -webkit-appearance: none;
  appearance: none;
  height: 6px;
  background: #e5e7eb;
  border-radius: 3px;
  outline: none;
}

input[type='range']::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  background: #4f46e5;
  border-radius: 50%;
  cursor: pointer;
}

input[type='range']::-moz-range-thumb {
  width: 18px;
  height: 18px;
  background: #4f46e5;
  border-radius: 50%;
  cursor: pointer;
  border: none;
}
</style>
