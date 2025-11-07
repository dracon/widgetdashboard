<script setup>
import Dashboard from './components/Dashboard.vue'
import { useTheme } from './composables/useTheme'

const { theme, toggleTheme } = useTheme()
</script>

<template>
  <div id="app">
    <button class="theme-toggle" @click="toggleTheme" :title="`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`">
      {{ theme === 'light' ? '🌙' : '☀️' }}
    </button>
    <Dashboard />
  </div>
</template>

<style scoped>
#app {
  width: 100%;
  min-height: 100vh;
}
</style>
