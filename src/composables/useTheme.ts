import { ref, computed } from 'vue'

type Theme = 'light' | 'dark' | 'medical'

const THEME_KEY = 'yaolan_theme'

function loadTheme(): Theme {
  try {
    const raw = localStorage.getItem(THEME_KEY)
    if (raw === 'dark' || raw === 'medical') return raw
    return 'light'
  } catch {
    return 'light'
  }
}

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme)
}

function saveTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch { /* ignore */ }
}

export function useTheme() {
  const theme = ref<Theme>(loadTheme())

  // 初始化时应用
  applyTheme(theme.value)

  function setTheme(t: Theme) {
    theme.value = t
    applyTheme(t)
    saveTheme(t)
  }

  function toggle() {
    const themes: Theme[] = ['light', 'dark', 'medical']
    const idx = themes.indexOf(theme.value)
    setTheme(themes[(idx + 1) % themes.length])
  }

  const themeLabel = computed(() => {
    switch (theme.value) {
      case 'light': return '亮色'
      case 'dark': return '暗色'
      case 'medical': return '医疗'
    }
  })

  const themeIcon = computed(() => {
    switch (theme.value) {
      case 'light': return '☀️'
      case 'dark': return '🌙'
      case 'medical': return '🏥'
    }
  })

  return { theme, setTheme, toggle, themeLabel, themeIcon }
}