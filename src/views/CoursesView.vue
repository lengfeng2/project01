<template>
  <div class="courses-view">
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-800 mb-2">课程字表</h1>
      <p class="text-gray-500">选择课程开始学习汉字笔顺</p>
    </div>

    <div class="grid gap-6">
      <div
        v-for="course in courses"
        :key="course.id"
        class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
      >
        <div
          class="p-6 cursor-pointer"
          @click="toggleCourse(course.id)"
        >
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <h3 class="text-lg font-semibold text-gray-800 mb-1">{{ course.name }}</h3>
              <p class="text-gray-500 text-sm">{{ course.description }}</p>
              <div class="flex items-center gap-4 mt-3">
                <span class="text-sm text-gray-400">
                  <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  {{ course.characters.length }} 个汉字
                </span>
                <span class="text-sm text-gray-400">
                  <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {{ getCompletedCount(course) }} 已学习
                </span>
              </div>
            </div>
            <svg
              class="w-6 h-6 text-gray-400 transition-transform flex-shrink-0 ml-4"
              :class="{ 'rotate-180': expandedCourses.includes(course.id) }"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          
          <div class="mt-4 w-full bg-gray-100 rounded-full h-2">
            <div
              class="bg-gradient-to-r from-indigo-500 to-indigo-600 h-2 rounded-full transition-all duration-300"
              :style="{ width: `${getCourseProgress(course)}%` }"
            ></div>
          </div>
        </div>

        <div
          v-if="expandedCourses.includes(course.id)"
          class="px-6 pb-6 border-t border-gray-100"
        >
          <div class="pt-4">
            <h4 class="text-sm font-medium text-gray-600 mb-3">汉字列表</h4>
            <div class="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2">
              <router-link
                v-for="char in course.characters"
                :key="char"
                :to="`/detail/${char}`"
                class="relative aspect-square flex flex-col items-center justify-center bg-gray-50 rounded-lg hover:bg-indigo-50 hover:border-indigo-300 border-2 transition-all cursor-pointer"
                :class="{
                  'border-green-300 bg-green-50': isCharLearned(char),
                  'border-gray-200': !isCharLearned(char)
                }"
              >
                <span class="text-xl font-medium text-gray-800">{{ char }}</span>
                <span
                  v-if="isCharLearned(char)"
                  class="absolute top-1 right-1"
                >
                  <svg class="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                  </svg>
                </span>
              </router-link>
            </div>
          </div>

          <div class="mt-6 flex justify-center gap-4">
            <router-link
              :to="`/detail/${course.characters[0]}`"
              class="px-6 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
            >
              从头开始
            </router-link>
            <router-link
              :to="`/detail/${getNextChar(course)}`"
              v-if="getNextChar(course) !== course.characters[0]"
              class="px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
            >
              继续学习
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-8 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6">
      <h3 class="font-semibold text-indigo-800 mb-4 flex items-center">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
        学习建议
      </h3>
      <ul class="space-y-3 text-indigo-700 text-sm">
        <li class="flex items-start">
          <span class="w-2 h-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
          <span>建议每天学习 5-10 个汉字，保持学习的连贯性</span>
        </li>
        <li class="flex items-start">
          <span class="w-2 h-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
          <span>每个汉字建议练习 3-5 遍，确保掌握正确的笔顺</span>
        </li>
        <li class="flex items-start">
          <span class="w-2 h-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
          <span>练习后进行测验，检验学习效果</span>
        </li>
        <li class="flex items-start">
          <span class="w-2 h-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
          <span>收藏难以掌握的汉字，方便后续复习</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useAppStore } from '@/stores'
import { courses } from '@/data/hanziData'
import type { Course } from '@/types'

const store = useAppStore()

const expandedCourses = ref<string[]>(['basic-1'])

const toggleCourse = (courseId: string) => {
  const index = expandedCourses.value.indexOf(courseId)
  if (index >= 0) {
    expandedCourses.value.splice(index, 1)
  } else {
    expandedCourses.value.push(courseId)
  }
}

const isCharLearned = (char: string): boolean => {
  return store.studyHistory.some(r => r.char === char && r.practiceCount >= 1)
}

const getCompletedCount = (course: Course): number => {
  return course.characters.filter(char => isCharLearned(char)).length
}

const getCourseProgress = (course: Course): number => {
  if (course.characters.length === 0) return 0
  return (getCompletedCount(course) / course.characters.length) * 100
}

const getNextChar = (course: Course): string => {
  for (const char of course.characters) {
    if (!isCharLearned(char)) {
      return char
    }
  }
  return course.characters[0]
}

onMounted(() => {
  store.loadFromStorage()
})
</script>
