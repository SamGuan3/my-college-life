<template>
  <transition name="fade">
    <button
      v-if="visible"
      type="button"
      class="fixed bottom-20 right-6 z-40 liquid-glass !rounded-full w-10 h-10 inline-flex items-center justify-center cursor-pointer border-0"
      style="color: var(--text-primary);"
      aria-label="回到顶部"
      title="回到顶部"
      @click="scrollToTop"
    >
      <Icon name="arrow-up" size="sm" />
    </button>
  </transition>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import Icon from './Icon.vue'

const visible = ref(false)

const onScroll = () => {
  visible.value = window.scrollY > 360
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>
