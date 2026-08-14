<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '../stores/gameStore'
import type { RoleProgress } from '../stores/gameStore'

const router = useRouter()
const store = useGameStore()

const roleProgress = computed(() => store.roleProgress)

function getCompletedModules(roleId: string): number {
  const prog = roleProgress.value[roleId]
  if (!prog) return 0
  return Object.values(prog).filter(m => m.completed).length
}

function getBestScore(roleId: string): number | null {
  const prog = roleProgress.value[roleId]
  if (!prog) return null
  const scores = Object.values(prog).map(m => m.bestScore)
  return scores.length > 0 ? Math.max(...scores) : null
}

function selectRole(roleId: string) {
  store.selectRole(roleId)
  router.push(`/knowledge/${roleId}`)
}
</script>

<template>
  <div class="flex-1 flex flex-col items-center justify-center sm:p-6 p-4">
    <div class="text-center mb-6 sm:mb-8 animate-fade-in-up">
      <h1 class="sm:text-3xl text-2xl font-bold text-gray-800 mb-2">选择你的身份</h1>
      <p class="text-gray-500 text-sm sm:text-base">不同的身份将对应不同的题目难度和知识侧重点</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 max-w-4xl w-full">
      <div
        v-for="role in store.roles"
        :key="role.id"
        @click="selectRole(role.id)"
        class="bg-white rounded-2xl shadow-lg sm:p-6 p-4 cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-2 animate-fade-in-up relative overflow-hidden"
        :class="{
          'border-transparent hover:border-blue-500': role.id === 'doctor',
          'border-transparent hover:border-green-500': role.id === 'public',
          'border-transparent hover:border-purple-500': role.id === 'researcher',
        }"
        :style="{ animationDelay: `${store.roles.indexOf(role) * 0.1}s` }"
      >
        <!-- 进度标识 -->
        <div
          v-if="getCompletedModules(role.id) > 0"
          class="absolute top-2 sm:top-3 right-2 sm:right-3 flex items-center gap-1 text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full"
        >
          <span>✓</span>
          {{ getCompletedModules(role.id) }}/{{ role.modules.length }} 模块
        </div>

        <!-- 角色图标 -->
        <div class="sm:text-5xl text-4xl mb-3 sm:mb-4 text-center">{{ role.icon }}</div>

        <!-- 角色名称 -->
        <h2 class="text-lg sm:text-xl font-bold text-center text-gray-800 mb-2">{{ role.name }}</h2>

        <!-- 难度标识 -->
        <div class="text-center mb-3">
          <span
            class="inline-block px-3 py-1 rounded-full text-xs font-medium"
            :class="{
              'bg-green-100 text-green-700': role.difficultyLevel <= 1,
              'bg-blue-100 text-blue-700': role.difficultyLevel === 3,
              'bg-purple-100 text-purple-700': role.difficultyLevel >= 4,
            }"
          >
            {{ role.difficulty }}
          </span>
        </div>

        <!-- 描述 -->
        <p class="text-gray-500 text-xs sm:text-sm leading-relaxed text-center">
          {{ role.description.slice(0, 60) }}...
        </p>

        <!-- 底部信息 -->
        <div class="mt-3 sm:mt-4 flex items-center justify-center gap-4 text-xs text-gray-400">
          <span>{{ role.modules.length }} 个学习模块</span>
          <span v-if="getBestScore(role.id) !== null" class="text-yellow-600 font-medium">
            最高 {{ getBestScore(role.id) }}%
          </span>
        </div>
      </div>
    </div>
  </div>
</template>