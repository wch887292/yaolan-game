import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import rolesData from '../data/roles.json'
import modulesData from '../data/modules.json'
import { questions, type Question } from '../data/questions'

export interface AnswerRecord {
  questionId: string
  selected: string
  correct: boolean
  module: string
}

/** 角色进度：每个模块的完成记录 */
export interface ModuleProgress {
  completed: boolean
  bestScore: number
  bestCorrect: number
  bestTotal: number
  lastPlayed: string
}
export type RoleProgress = Record<string, ModuleProgress>

const STORAGE_KEY = 'yaolan_game_state'
const PROGRESS_KEY = 'yaolan_role_progress'

interface SavedState {
  selectedRole: string | null
  currentModule: string | null
  currentQuestionIndex: number
  correctCount: number
  totalQuestions: number
  answers: AnswerRecord[]
  moduleQuestions: Question[]
}

function loadProgress(): Record<string, RoleProgress> {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveProgress(progress: Record<string, RoleProgress>) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress))
  } catch { /* ignore */ }
}

function loadState(): SavedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function saveState(state: SavedState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch { /* ignore */ }
}

function clearState() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch { /* ignore */ }
}

export const useGameStore = defineStore('game', () => {
  const saved = loadState()

  const currentPhase = ref<'intro' | 'role-select' | 'knowledge' | 'quiz' | 'result'>('intro')
  const selectedRole = ref<string | null>(saved?.selectedRole ?? null)
  const currentModule = ref<string | null>(saved?.currentModule ?? null)
  const currentQuestionIndex = ref(saved?.currentQuestionIndex ?? 0)
  const totalQuestions = ref(saved?.totalQuestions ?? 0)
  const correctCount = ref(saved?.correctCount ?? 0)
  const answers = ref<AnswerRecord[]>(saved?.answers ?? [])
  const moduleQuestions = ref<Question[]>(saved?.moduleQuestions ?? [])

  // 角色进度追踪
  const roleProgress = ref<Record<string, RoleProgress>>(loadProgress())

  // 计时器
  const timeLeft = ref(30)
  const timerRunning = ref(false)
  let timerInterval: ReturnType<typeof setInterval> | null = null

  // 如果从 localStorage 恢复了答题状态，自动进入 quiz 阶段
  if (saved && saved.moduleQuestions.length > 0) {
    currentPhase.value = 'quiz'
  }

  const roles = computed(() => rolesData.roles)
  const modules = computed(() => modulesData.modules)

  const currentRole = computed(() => roles.value.find(r => r.id === selectedRole.value))

  const currentRoleModules = computed(() =>
    modules.value.filter(m => m.roles.includes(selectedRole.value || ''))
  )

  const currentQuestion = computed(() =>
    moduleQuestions.value[currentQuestionIndex.value] || null
  )

  const isLastQuestion = computed(() =>
    currentQuestionIndex.value >= moduleQuestions.value.length - 1
  )

  const progress = computed(() => {
    if (moduleQuestions.value.length === 0) return 0
    return ((currentQuestionIndex.value + 1) / moduleQuestions.value.length) * 100
  })

  const accuracy = computed(() => {
    if (totalQuestions.value === 0) return 0
    return Math.round((correctCount.value / totalQuestions.value) * 100)
  })

  const resultGrade = computed(() => {
    const acc = accuracy.value
    if (acc >= 90) return { label: '专家级', emoji: '🏆', color: 'text-yellow-500', bg: 'bg-yellow-50', border: 'border-yellow-300', message: '太棒了！你对眼睑结膜肿瘤的认知已达到专业水平！' }
    if (acc >= 70) return { label: '优秀', emoji: '🌟', color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-300', message: '表现不错！继续学习，你可以更上一层楼！' }
    if (acc >= 50) return { label: '良好', emoji: '📖', color: 'text-green-500', bg: 'bg-green-50', border: 'border-green-300', message: '基础不错，建议复习相关知识，加深理解！' }
    return { label: '需加强', emoji: '💪', color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-300', message: '别灰心！多学习几次，你一定能掌握这些知识！' }
  })

  const wrongAnswers = computed(() =>
    answers.value.filter(a => !a.correct)
  )

  const currentRoleProgress = computed<RoleProgress>(() => {
    const role = selectedRole.value
    if (!role) return {}
    return roleProgress.value[role] || {}
  })

  function getModuleProgress(moduleId: string): ModuleProgress | null {
    const role = selectedRole.value
    if (!role) return null
    return roleProgress.value[role]?.[moduleId] || null
  }

  function recordModuleResult() {
    const role = selectedRole.value
    const mod = currentModule.value
    if (!role || !mod) return

    const acc = accuracy.value
    const prev = roleProgress.value[role]?.[mod]
    if (!prev || acc > prev.bestScore) {
      if (!roleProgress.value[role]) {
        roleProgress.value[role] = {}
      }
      roleProgress.value[role][mod] = {
        completed: true,
        bestScore: acc,
        bestCorrect: correctCount.value,
        bestTotal: totalQuestions.value,
        lastPlayed: new Date().toISOString(),
      }
      saveProgress(roleProgress.value)
    }
  }

  // 自动持久化
  watch([selectedRole, currentModule, currentQuestionIndex, totalQuestions, correctCount, answers, moduleQuestions], () => {
    if (currentPhase.value === 'quiz' || currentPhase.value === 'result') {
      saveState({
        selectedRole: selectedRole.value,
        currentModule: currentModule.value,
        currentQuestionIndex: currentQuestionIndex.value,
        totalQuestions: totalQuestions.value,
        correctCount: correctCount.value,
        answers: answers.value,
        moduleQuestions: moduleQuestions.value,
      })
    } else {
      clearState()
    }
  }, { deep: true })

  function selectRole(roleId: string) {
    selectedRole.value = roleId
    currentPhase.value = 'knowledge'
  }

  function startModule(moduleId: string) {
    currentModule.value = moduleId
    currentQuestionIndex.value = 0
    correctCount.value = 0
    totalQuestions.value = 0
    answers.value = []

    const allQuestions = questions.filter(
      q => q.role === selectedRole.value && q.module === moduleId
    )
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5)
    const count = Math.min(Math.max(6, Math.min(8, shuffled.length)), shuffled.length)
    moduleQuestions.value = shuffled.slice(0, count)
    totalQuestions.value = moduleQuestions.value.length

    currentPhase.value = 'quiz'
    startTimer()
  }

  function startTimer() {
    timeLeft.value = 30
    timerRunning.value = true
    if (timerInterval) clearInterval(timerInterval)
    timerInterval = setInterval(() => {
      timeLeft.value--
      if (timeLeft.value <= 0) {
        timeLeft.value = 0
        timerRunning.value = false
        if (timerInterval) clearInterval(timerInterval)
        // 超时自动记为错误
        const q = currentQuestion.value
        if (q && !answers.value.find(a => a.questionId === q.id)) {
          answers.value.push({
            questionId: q.id,
            selected: '',
            correct: false,
            module: currentModule.value || '',
          })
        }
      }
    }, 1000)
  }

  function stopTimer() {
    timerRunning.value = false
    if (timerInterval) {
      clearInterval(timerInterval)
      timerInterval = null
    }
  }

  function answerQuestion(selected: string) {
    stopTimer()
    const q = currentQuestion.value
    if (!q) return

    const correct = selected === q.correctAnswer
    if (correct) correctCount.value++

    // 移除可能的超时记录
    answers.value = answers.value.filter(a => a.questionId !== q.id)
    answers.value.push({
      questionId: q.id,
      selected,
      correct,
      module: currentModule.value || '',
    })

    return correct
  }

  function nextQuestion() {
    if (isLastQuestion.value) {
      stopTimer()
      recordModuleResult()
      clearState()
      currentPhase.value = 'result'
    } else {
      currentQuestionIndex.value++
      startTimer()
    }
  }

  function resetGame() {
    stopTimer()
    clearState()
    currentPhase.value = 'intro'
    selectedRole.value = null
    currentModule.value = null
    currentQuestionIndex.value = 0
    totalQuestions.value = 0
    correctCount.value = 0
    answers.value = []
    moduleQuestions.value = []
  }

  return {
    currentPhase, selectedRole, currentModule, currentQuestionIndex,
    totalQuestions, correctCount, answers, moduleQuestions,
    timeLeft, timerRunning, roleProgress, currentRoleProgress,
    roles, modules, currentRole, currentRoleModules, currentQuestion,
    isLastQuestion, progress, accuracy, resultGrade, wrongAnswers,
    selectRole, startModule, answerQuestion, nextQuestion, resetGame,
    getModuleProgress, recordModuleResult,
  }
})