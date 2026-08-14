<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useGameStore } from '../stores/gameStore'

const route = useRoute()
const router = useRouter()
const store = useGameStore()

const role = computed(() => store.roles.find(r => r.id === route.params.role))

function getModuleStatus(modId: string) {
  const prog = store.currentRoleProgress[modId]
  if (!prog) return '未开始'
  if (prog.completed) return `已完成 ${prog.bestScore}%`
  return '进行中'
}

function startModule(moduleId: string) {
  store.startModule(moduleId)
  router.push(`/quiz/${route.params.role}/${moduleId}`)
}
</script>

<template>
  <div v-if="role" class="flex-1 flex flex-col items-center sm:p-6 p-4">
    <!-- 头部 -->
    <div class="text-center mb-4 sm:mb-6 animate-fade-in-up">
      <div class="sm:text-5xl text-4xl mb-3">{{ role.icon }}</div>
      <h1 class="text-xl sm:text-2xl font-bold text-gray-800">{{ role.name }} - 基础知识</h1>
      <p class="text-gray-500 text-xs sm:text-sm mt-1">在开始答题前，请先了解以下基础知识</p>
    </div>

    <!-- 知识卡片 -->
    <div class="bg-white rounded-2xl shadow-lg sm:p-6 p-4 max-w-2xl w-full mb-6 sm:mb-8 animate-fade-in-up">
      <h2 class="text-base sm:text-lg font-bold text-gray-800 mb-3 sm:mb-4 flex items-center gap-2">
        <span>📚</span> 知识要点
      </h2>
      <div class="text-gray-600 leading-relaxed whitespace-pre-line text-xs sm:text-sm">
        {{ role.knowledge }}
      </div>
    </div>

    <!-- 模块选择 -->
    <div class="max-w-2xl w-full">
      <h2 class="text-base sm:text-lg font-bold text-gray-800 mb-3 sm:mb-4">选择模块开始答题</h2>
      <div class="grid gap-3 sm:gap-4">
        <div
          v-for="mod in store.currentRoleModules"
          :key="mod.id"
          @click="startModule(mod.id)"
          class="bg-white rounded-xl shadow-md sm:p-5 p-4 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-l-4 relative overflow-hidden"
          :class="{
            'border-l-blue-500': role.id === 'doctor',
            'border-l-green-500': role.id === 'public',
            'border-l-purple-500': role.id === 'researcher',
          }"
        >
          <div class="flex items-center justify-between">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2">
                <span class="text-xl sm:text-2xl">{{ mod.icon }}</span>
                <h3 class="font-bold text-gray-800 text-sm sm:text-base truncate">{{ mod.name }}</h3>
              </div>
              <p class="text-gray-500 text-xs sm:text-sm mt-1 truncate">{{ mod.description }}</p>
            </div>
            <div class="flex items-center gap-2 sm:gap-3 shrink-0 ml-2">
              <!-- 完成状态 -->
              <span
                v-if="store.currentRoleProgress[mod.id]?.completed"
                class="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full"
              >
                {{ store.currentRoleProgress[mod.id].bestScore }}%
              </span>
              <span class="text-gray-400 text-xs sm:text-sm">{{ mod.questionCount }} 题</span>
            </div>
          </div>
          <!-- 进度条 -->
          <div
            v-if="store.currentRoleProgress[mod.id]?.completed"
            class="absolute bottom-0 left-0 h-1 rounded-full"
            :class="{
              'bg-blue-500': role.id === 'doctor',
              'bg-green-500': role.id === 'public',
              'bg-purple-500': role.id === 'researcher',
            }"
            :style="{ width: `${store.currentRoleProgress[mod.id].bestScore}%` }"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>