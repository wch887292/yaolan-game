<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useSound } from '../composables/useSound'

const router = useRouter()
const sound = useSound()

function startGame() {
  sound.playClick()
  router.push('/role-select')
}
</script>

<template>
  <div class="flex-1 flex items-center justify-center sm:p-4 p-3">
    <div class="text-center max-w-lg animate-fade-in-up w-full">
      <!-- 装饰图标 -->
      <div class="sm:text-7xl text-5xl mb-4 sm:mb-6">👁️</div>

      <!-- 标题 -->
      <h1 class="sm:text-4xl text-3xl font-bold text-gray-800 mb-2 sm:mb-3">
        摇篮计划
      </h1>
      <p class="sm:text-xl text-base text-primary font-medium mb-4 sm:mb-4">
        眼睑结膜恶性肿瘤 · 科普互动问答
      </p>

      <!-- 故事背景 -->
      <div class="bg-white/80 backdrop-blur rounded-2xl sm:p-6 p-4 shadow-lg mb-6 sm:mb-8 text-left">
        <p class="text-gray-600 leading-relaxed text-sm sm:text-base">
          眼睑结膜恶性肿瘤由于表观特征不明显，容易被当成"麦粒肿""结膜炎"而延误治疗。
          早期发现率低，公众认知不足。
        </p>
        <p class="text-gray-600 leading-relaxed mt-3 text-sm sm:text-base">
          通过本游戏，你将扮演不同角色，在闯关答题中掌握眼睑结膜肿瘤的识别与防治知识。
        </p>
      </div>

      <!-- 开始按钮 -->
      <button
        @click="startGame"
        class="bg-primary hover:bg-primary-dark text-white text-base sm:text-lg font-semibold sm:px-10 px-8 sm:py-4 py-3 rounded-full shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 active:scale-95"
      >
        开始游戏
      </button>

      <p class="text-gray-400 text-xs sm:text-sm mt-4 sm:mt-6">选择你的身份，开启学习之旅</p>
    </div>
  </div>
</template>