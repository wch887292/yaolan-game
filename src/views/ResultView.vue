<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '../stores/gameStore'
import { questions } from '../data/questions'

const router = useRouter()
const store = useGameStore()

const grade = computed(() => store.resultGrade)
const wrongAnswers = computed(() => store.wrongAnswers)
const showConfetti = ref(false)
const confettiPieces = ref<{ x: number; y: number; color: string; delay: number; size: number; rotation: number }[]>([])

onMounted(() => {
  if (store.accuracy >= 70) {
    showConfetti.value = true
    const colors = ['#34a853', '#1a73e8', '#fbbc04', '#ea4335', '#9334e6', '#ff6d01']
    for (let i = 0; i < 40; i++) {
      confettiPieces.value.push({
        x: Math.random() * 100,
        y: -10 - Math.random() * 20,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 2,
        size: 6 + Math.random() * 8,
        rotation: Math.random() * 360,
      })
    }
  }
})

function getQuestionText(questionId: string) {
  const q = questions.find(q => q.id === questionId)
  return q ? q.question : questionId
}

function getCorrectAnswer(questionId: string) {
  const q = questions.find(q => q.id === questionId)
  return q ? q.options.find(o => o.id === q.correctAnswer)?.text || q.correctAnswer : ''
}

function getSelectedText(questionId: string, selectedId: string) {
  const q = questions.find(q => q.id === questionId)
  return q ? q.options.find(o => o.id === selectedId)?.text || selectedId : selectedId
}

function playAgain() {
  store.resetGame()
  router.push('/role-select')
}

function goHome() {
  store.resetGame()
  router.push('/')
}
</script>

<template>
  <div class="flex-1 flex flex-col items-center justify-center p-6 relative overflow-hidden">
    <!-- 撒花动画 -->
    <div v-if="showConfetti" class="absolute inset-0 pointer-events-none overflow-hidden">
      <div
        v-for="(piece, i) in confettiPieces"
        :key="i"
        class="absolute rounded-sm confetti-piece"
        :style="{
          left: `${piece.x}%`,
          top: `${piece.y}%`,
          width: `${piece.size}px`,
          height: `${piece.size * 0.6}px`,
          backgroundColor: piece.color,
          animationDelay: `${piece.delay}s`,
          animationDuration: `${2 + Math.random() * 2}s`,
          transform: `rotate(${piece.rotation}deg)`,
        }"
      ></div>
    </div>
    <div class="max-w-lg w-full animate-fade-in-up relative z-10">
      <!-- 结果卡片 -->
      <div class="bg-white rounded-3xl shadow-xl p-8 text-center mb-6">
        <div class="text-6xl mb-4">{{ grade.emoji }}</div>
        <h1 class="text-2xl font-bold text-gray-800 mb-2">答题完成！</h1>

        <!-- 得分环 -->
        <div class="relative w-32 h-32 mx-auto mb-4">
          <svg class="w-32 h-32 transform -rotate-90" viewBox="0 0 128 128">
            <circle cx="64" cy="64" r="56" fill="none" stroke="#e5e7eb" stroke-width="8" />
            <circle
              cx="64" cy="64" r="56"
              fill="none"
              :stroke="store.accuracy >= 70 ? '#34a853' : store.accuracy >= 50 ? '#fbbc04' : '#ea4335'"
              stroke-width="8"
              stroke-linecap="round"
              :stroke-dasharray="351.86"
              :stroke-dashoffset="351.86 - (351.86 * store.accuracy) / 100"
              class="transition-all duration-1000 ease-out"
            />
          </svg>
          <div class="absolute inset-0 flex items-center justify-center">
            <span class="text-3xl font-bold" :class="grade.color">{{ store.accuracy }}%</span>
          </div>
        </div>

        <!-- 评级 -->
        <div class="mb-4">
          <span class="inline-block px-4 py-1.5 rounded-full text-sm font-bold" :class="grade.color + ' bg-opacity-10'">
            {{ grade.label }}
          </span>
        </div>

        <p class="text-gray-600">{{ grade.message }}</p>

        <!-- 统计数据 -->
        <div class="grid grid-cols-3 gap-4 mt-6 p-4 bg-gray-50 rounded-xl">
          <div>
            <div class="text-2xl font-bold text-gray-800">{{ store.totalQuestions }}</div>
            <div class="text-xs text-gray-500">总题数</div>
          </div>
          <div>
            <div class="text-2xl font-bold text-success">{{ store.correctCount }}</div>
            <div class="text-xs text-gray-500">答对</div>
          </div>
          <div>
            <div class="text-2xl font-bold text-danger">{{ store.totalQuestions - store.correctCount }}</div>
            <div class="text-xs text-gray-500">答错</div>
          </div>
        </div>
      </div>

      <!-- 错题回顾 -->
      <div v-if="wrongAnswers.length > 0" class="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <h2 class="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span>📝</span> 错题回顾
        </h2>
        <div v-for="(wa, idx) in wrongAnswers" :key="wa.questionId" class="mb-4 last:mb-0 p-4 bg-red-50 rounded-xl">
          <div class="text-sm font-medium text-gray-800 mb-1">
            {{ idx + 1 }}. {{ getQuestionText(wa.questionId) }}
          </div>
          <div class="text-xs text-gray-500 mt-1">
            你的答案：<span class="text-danger font-medium">{{ getSelectedText(wa.questionId, wa.selected) }}</span>
          </div>
          <div class="text-xs text-success font-medium">
            正确答案：{{ getCorrectAnswer(wa.questionId) }}
          </div>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="flex gap-4">
        <button
          @click="playAgain"
          class="flex-1 py-3 rounded-xl font-bold text-white bg-primary hover:bg-primary-dark transition-all duration-200"
        >
          再来一次
        </button>
        <button
          @click="goHome"
          class="flex-1 py-3 rounded-xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-all duration-200"
        >
          返回首页
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.confetti-piece {
  animation: confettiFall linear infinite;
}

@keyframes confettiFall {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) rotate(720deg);
    opacity: 0;
  }
}

.feedback-enter-active {
  animation: fadeInUp 0.4s ease-out;
}
.feedback-leave-active {
  animation: fadeInUp 0.2s ease-in reverse;
}
</style>