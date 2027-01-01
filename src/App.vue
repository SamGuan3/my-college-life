<template>
  <div class="min-h-screen flex flex-col relative" :class="themeClass">
    <div class="cursor-ambient" aria-hidden="true"></div>
    <Navbar />

    <main class="flex-1 relative z-10">
      <router-view v-slot="{ Component, route }">
        <transition name="fade" mode="out-in">
          <component :is="Component" :key="route.path" />
        </transition>
      </router-view>
    </main>

    <SiteFooter class="relative z-10" />
    <BackToTop />
    <ToastContainer />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, provide, ref, watch } from 'vue'
import Navbar from './components/Navbar.vue'
import SiteFooter from './components/SiteFooter.vue'
import BackToTop from './components/BackToTop.vue'
import ToastContainer from './components/ToastContainer.vue'
import { useGlassSpotlight } from './composables/useGlassSpotlight'

useGlassSpotlight()

const isDark = ref(true)
const themeClass = computed(() => (isDark.value ? 'theme-dark' : 'theme-light'))

const applyTheme = () => {
  document.documentElement.className = themeClass.value
  const metaTheme = document.querySelector('meta[name="theme-color"]')
  if (metaTheme) {
    metaTheme.setAttribute('content', isDark.value ? '#05070e' : '#eef2f7')
  }
}

const toggleTheme = () => {
  isDark.value = !isDark.value
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

provide('theme', {
  isDark,
  toggleTheme
})

onMounted(() => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme === 'light' || savedTheme === 'dark') {
    isDark.value = savedTheme === 'dark'
  }
  applyTheme()
})

watch(isDark, applyTheme)
</script>
