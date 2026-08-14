<script setup lang="ts">
import { RouterView } from 'vue-router'
import { useTheme } from './composables/useTheme'
import { useSound } from './composables/useSound'

const theme = useTheme()
const sound = useSound()
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <RouterView v-slot="{ Component }">
      <transition name="page" mode="out-in">
        <component :is="Component" />
      </transition>
    </RouterView>

    <!-- 底部工具栏 -->
    <div class="fixed sm:bottom-4 sm:right-4 bottom-3 right-3 flex items-center gap-2 z-50">
      <!-- 主题切换 -->
      <button
        @click="theme.toggle()"
        class="w-10 h-10 rounded-full bg-white/80 backdrop-blur shadow-md flex items-center justify-center transition-all duration-200 hover:shadow-lg hover:scale-110"
        :title="'切换主题（当前：' + theme.themeLabel + '）'"
      >
        <span class="text-lg">{{ theme.themeIcon }}</span>
      </button>

      <!-- 音效开关 -->
      <button
        @click="sound.toggle()"
        class="w-10 h-10 rounded-full bg-white/80 backdrop-blur shadow-md flex items-center justify-center transition-all duration-200 hover:shadow-lg hover:scale-110"
        :title="sound.enabled.value ? '关闭音效' : '开启音效'"
      >
        <span v-if="sound.enabled.value" class="text-lg">🔊</span>
        <span v-else class="text-lg text-gray-400">🔇</span>
      </button>
    </div>
  </div>
</template>

<style>
.page-enter-active,
.page-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.page-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.page-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>