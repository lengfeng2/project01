<template>
  <div class="hanzi-writer-container">
    <div ref="writerRef" class="hanzi-writer-target"></div>
    <div v-if="showControls" class="controls mt-4">
      <div class="flex items-center justify-center gap-2 mb-3">
        <button
          @click="playAnimation"
          :disabled="isPlaying"
          class="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          播放
        </button>
        <button
          @click="pauseAnimation"
          :disabled="!isPlaying"
          class="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          暂停
        </button>
        <button
          @click="replayAnimation"
          class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          重播
        </button>
      </div>
      <div class="flex items-center justify-center gap-3">
        <span class="text-gray-600 text-sm">速度:</span>
        <input
          type="range"
          v-model="speedValue"
          min="0.5"
          max="3"
          step="0.5"
          @input="updateSpeed"
          class="w-32 accent-indigo-600"
        />
        <span class="text-indigo-600 font-medium text-sm">{{ speedValue }}x</span>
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
    showOutline?: boolean
    showCharacter?: boolean
    padding?: number
    strokeAnimationSpeed?: number
    delayBetweenStrokes?: number
    showControls?: boolean
    onComplete?: () => void
  }>(),
  {
    width: 300,
    height: 300,
    showOutline: true,
    showCharacter: false,
    padding: 20,
    strokeAnimationSpeed: 1,
    delayBetweenStrokes: 1000,
    showControls: true
  }
)

const emit = defineEmits<{
  (e: 'complete'): void
  (e: 'strokeComplete', strokeNum: number): void
}>()

const writerRef = ref<HTMLDivElement | null>(null)
const writer = ref<HanziWriter | null>(null)
const isPlaying = ref(false)
const speedValue = ref(props.strokeAnimationSpeed)

const initWriter = () => {
  if (!writerRef.value) return
  
  if (writer.value) {
    try {
      const writerAny = writer.value as any
      if (typeof writerAny.destroy === 'function') {
        writerAny.destroy()
      } else if (writerAny._hanziWriterRenderer && typeof writerAny._hanziWriterRenderer.destroy === 'function') {
        writerAny._hanziWriterRenderer.destroy()
      }
    } catch (e) {
      console.warn('Failed to destroy HanziWriter:', e)
    }
  }
  
  if (writerRef.value) {
    writerRef.value.innerHTML = ''
  }
  
  writer.value = HanziWriter.create(writerRef.value, props.character, {
    width: props.width,
    height: props.height,
    showOutline: props.showOutline,
    showCharacter: props.showCharacter,
    padding: props.padding,
    strokeAnimationSpeed: speedValue.value,
    delayBetweenStrokes: props.delayBetweenStrokes,
    radicalColor: '#14b8a6',
    outlineColor: '#e5e7eb',
    strokeColor: '#1f2937',
    drawingWidth: 4,
    drawingColor: '#3b82f6',
    onComplete: () => {
      isPlaying.value = false
      emit('complete')
      props.onComplete?.()
    },
    onStrokeComplete: (strokeNum: number) => {
      emit('strokeComplete', strokeNum)
    }
  })
}

const playAnimation = () => {
  if (writer.value && !isPlaying.value) {
    isPlaying.value = true
    try {
      writer.value.animateCharacter()
    } catch (e) {
      console.warn('Failed to play animation:', e)
      isPlaying.value = false
    }
  }
}

const pauseAnimation = () => {
  if (writer.value && isPlaying.value) {
    try {
      if (typeof (writer.value as any).pauseAnimation === 'function') {
        writer.value.pauseAnimation()
      } else {
        const writerAny = writer.value as any
        if (writerAny._renderState && typeof writerAny._renderState.cancelAll === 'function') {
          writerAny._renderState.cancelAll()
        }
      }
    } catch (e) {
      console.warn('Failed to pause animation:', e)
    }
    isPlaying.value = false
  }
}

const replayAnimation = () => {
  if (writer.value) {
    try {
      const writerAny = writer.value as any
      if (writerAny._renderState && typeof writerAny._renderState.cancelAll === 'function') {
        writerAny._renderState.cancelAll()
      }
    } catch (e) {
      console.warn('Failed to cancel animation:', e)
    }
    
    isPlaying.value = false
    
    setTimeout(() => {
      initWriter()
      nextTick(() => {
        isPlaying.value = true
        if (writer.value) {
          try {
            writer.value.animateCharacter()
          } catch (e) {
            console.warn('Failed to replay animation:', e)
            isPlaying.value = false
          }
        }
      })
    }, 50)
  }
}

const updateSpeed = () => {
  if (writer.value) {
    const writerAny = writer.value as any
    if (writerAny._options) {
      writerAny._options.strokeAnimationSpeed = speedValue.value
    }
  }
}

const getWriter = () => writer.value

watch(() => props.character, () => {
  initWriter()
})

onMounted(() => {
  initWriter()
})

onUnmounted(() => {
  if (writer.value) {
    try {
      const writerAny = writer.value as any
      if (typeof writerAny.destroy === 'function') {
        writerAny.destroy()
      } else if (writerAny._hanziWriterRenderer && typeof writerAny._hanziWriterRenderer.destroy === 'function') {
        writerAny._hanziWriterRenderer.destroy()
      }
    } catch (e) {
      console.warn('Failed to destroy HanziWriter on unmount:', e)
    }
  }
})

defineExpose({
  playAnimation,
  pauseAnimation,
  replayAnimation,
  getWriter
})
</script>

<style scoped>
.hanzi-writer-target {
  margin: 0 auto;
}

.controls {
  text-align: center;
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
