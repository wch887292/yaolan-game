<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '../stores/gameStore'
import { useSound } from '../composables/useSound'

const router = useRouter()
const store = useGameStore()
const sound = useSound()

const selectedAnswer = ref<string | null>(null)
const showFeedback = ref(false)
const isCorrect = ref(false)

// 监听计时器低时间时触发警告音
watch(() => store.timeLeft, (val) => {
  if (val <= 5 && val > 0 && store.timerRunning) {
    sound.playTimer()
  }
})

// 角色颜色
const roleBgColor = computed(() => {
  switch (store.selectedRole) {
    case 'doctor': return 'bg-blue-500'
    case 'public': return 'bg-green-500'
    case 'researcher': return 'bg-purple-500'
    default: return 'bg-primary'
  }
})

const roleTextColor = computed(() => {
  switch (store.selectedRole) {
    case 'doctor': return 'text-blue-600'
    case 'public': return 'text-green-600'
    case 'researcher': return 'text-purple-600'
    default: return 'text-primary'
  }
})

const timerColor = computed(() => {
  if (store.timeLeft > 20) return 'text-green-500'
  if (store.timeLeft > 10) return 'text-yellow-500'
  return 'text-red-500'
})

const timerBarColor = computed(() => {
  if (store.timeLeft > 20) return 'bg-green-500'
  if (store.timeLeft > 10) return 'bg-yellow-500'
  return 'bg-red-500'
})

function selectOption(optionId: string) {
  if (showFeedback.value) return
  selectedAnswer.value = optionId
  isCorrect.value = store.answerQuestion(optionId) ?? false
  showFeedback.value = true
  if (isCorrect.value) {
    sound.playCorrect()
  } else {
    sound.playWrong()
  }
}

function next() {
  selectedAnswer.value = null
  showFeedback.value = false
  store.nextQuestion()

  if (store.currentPhase === 'result') {
    router.push('/result')
  }
}

// 确保有题目
watch(() => store.currentQuestion, (q) => {
  if (!q) {
    router.push('/role-select')
  }
}, { immediate: true })
</script>

<template>
  <div v-if="store.currentQuestion" class="flex-1 flex flex-col sm:p-4 p-3 max-w-2xl mx-auto w-full">
    <!-- 顶部进度 -->
    <div class="mb-3 sm:mb-4 animate-fade-in-up">
      <div class="flex items-center justify-between mb-2">
        <span class="text-xs sm:text-sm text-gray-500">
          第 {{ store.currentQuestionIndex + 1 }} / {{ store.moduleQuestions.length }} 题
        </span>
        <div class="flex items-center gap-2 sm:gap-4">
          <!-- 计时器 -->
          <div class="flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm font-medium" :class="timerColor">
            <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {{ store.timeLeft }}s
          </div>
          <span class="text-xs sm:text-sm font-medium" :class="roleTextColor">
            正确率: {{ store.accuracy }}%
          </span>
        </div>
      </div>
      <!-- 进度条 -->
      <div class="w-full bg-gray-200 rounded-full h-2 sm:h-2.5 overflow-hidden">
        <div
          class="h-full rounded-full transition-all duration-500 ease-out"
          :class="roleBgColor"
          :style="{ width: `${store.progress}%` }"
        ></div>
      </div>
      <!-- 计时进度条 -->
      <div v-if="!showFeedback" class="w-full bg-gray-100 rounded-full h-1 mt-1 overflow-hidden">
        <div
          class="h-full rounded-full transition-all duration-1000 ease-linear"
          :class="timerBarColor"
          :style="{ width: `${(store.timeLeft / 30) * 100}%` }"
        ></div>
      </div>
    </div>

    <!-- 题目卡片 -->
    <div class="bg-white rounded-2xl shadow-lg sm:p-6 p-4 mb-4 sm:mb-6 animate-slide-in-right" :key="store.currentQuestion.id">
      <h2 class="text-base sm:text-lg font-bold text-gray-800 mb-4 sm:mb-6 leading-relaxed">
        {{ store.currentQuestion.question }}
      </h2>

      <!-- 选项 -->
      <div class="space-y-2 sm:space-y-3">
        <button
          v-for="opt in store.currentQuestion.options"
          :key="opt.id"
          @click="selectOption(opt.id)"
          :disabled="showFeedback"
          class="w-full text-left sm:p-4 p-3 rounded-xl border-2 transition-all duration-200"
          :class="{
            'border-gray-200 hover:border-primary hover:bg-blue-50': !showFeedback && selectedAnswer !== opt.id,
            'border-primary bg-blue-50': !showFeedback && selectedAnswer === opt.id,
            'border-success bg-green-50': showFeedback && opt.id === store.currentQuestion.correctAnswer,
            'border-danger bg-red-50': showFeedback && selectedAnswer === opt.id && !isCorrect,
            'border-gray-200 opacity-60': showFeedback && opt.id !== selectedAnswer && opt.id !== store.currentQuestion.correctAnswer,
          }"
        >
          <div class="flex items-center gap-2 sm:gap-3">
            <span
              class="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold shrink-0"
              :class="{
                'bg-gray-100 text-gray-600': !showFeedback,
                'bg-success text-white': showFeedback && opt.id === store.currentQuestion.correctAnswer,
                'bg-danger text-white': showFeedback && selectedAnswer === opt.id && !isCorrect,
                'bg-gray-100 text-gray-400': showFeedback && opt.id !== selectedAnswer && opt.id !== store.currentQuestion.correctAnswer,
              }"
            >
              {{ opt.id }}
            </span>
            <span class="text-sm sm:text-base text-gray-700">{{ opt.text }}</span>
          </div>
        </button>
      </div>
    </div>

    <!-- 反馈面板 -->
    <transition name="feedback">
      <div v-if="showFeedback" class="bg-white rounded-2xl shadow-lg sm:p-6 p-4 mb-4 sm:mb-6 animate-fade-in-up">
        <div class="flex items-center gap-2 sm:gap-3 mb-3">
          <span class="text-xl sm:text-2xl">{{ isCorrect ? '✅' : '❌' }}</span>
          <span class="font-bold text-base sm:text-lg" :class="isCorrect ? 'text-success' : 'text-danger'">
            {{ isCorrect ? '回答正确！' : '回答错误' }}
          </span>
        </div>
        <div class="bg-gray-50 rounded-xl sm:p-4 p-3">
          <p class="text-xs sm:text-sm text-gray-600 leading-relaxed">
            <span class="font-semibold text-gray-800">知识科普：</span>
            {{ store.currentQuestion.explanation }}
          </p>
        </div>
        <button
          @click="next"
          class="mt-3 sm:mt-4 w-full py-3 rounded-xl font-bold text-white text-sm sm:text-base transition-all duration-200"
          :class="[roleBgColor, 'hover:opacity-90']"
        >
          {{ store.isLastQuestion ? '查看结果' : '下一题' }}
        </button>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.feedback-enter-active {
  animation: fadeInUp 0.4s ease-out;
}
.feedback-leave-active {
  animation: fadeInUp 0.2s ease-in reverse;
}
</style>