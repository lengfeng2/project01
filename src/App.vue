<template>
  <div class="min-h-screen bg-gray-50">
    <nav class="bg-white shadow-sm sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <router-link to="/" class="text-xl font-bold text-indigo-600">
              汉字笔顺学习
            </router-link>
          </div>
          <div class="flex items-center space-x-4">
            <router-link to="/courses" class="text-gray-600 hover:text-indigo-600">
              课程
            </router-link>
            <router-link to="/favorites" class="text-gray-600 hover:text-indigo-600">
              收藏
            </router-link>
            <router-link to="/history" class="text-gray-600 hover:text-indigo-600">
              历史
            </router-link>
          </div>
        </div>
      </div>
    </nav>
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
</script>
