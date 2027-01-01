<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 pt-3.5 pb-4 pointer-events-none"
    style="background: var(--nav-fade);"
  >
    <div class="container-editorial pointer-events-auto">
      <div class="liquid-glass !rounded-full px-5 sm:px-6 h-14 flex items-center justify-between gap-4">
        <router-link
          to="/"
          class="font-serif-display text-lg font-semibold no-underline"
          style="color: var(--text-primary);"
        >
          {{ profile.name }}
        </router-link>

        <div class="flex items-center gap-2 sm:gap-5">
          <nav class="hidden md:flex items-center gap-1" aria-label="主导航">
            <template v-for="item in navItems" :key="item.external ? item.href : item.path">
              <a
                v-if="item.external"
                :href="item.href"
                target="_blank"
                rel="noopener noreferrer"
                class="nav-link px-3.5 py-1.5 rounded-full text-sm transition-colors no-underline"
              >
                {{ item.label }}
              </a>
              <router-link
                v-else
                :to="item.path"
                class="nav-link px-3.5 py-1.5 rounded-full text-sm transition-colors no-underline"
                :class="{ 'nav-link-active': route.path === item.path }"
              >
                {{ item.label }}
              </router-link>
            </template>
          </nav>

          <div class="flex items-center gap-1.5">
            <button
              type="button"
              class="btn-icon"
              @click="toggleTheme"
              :aria-label="isDark ? '切换到浅色模式' : '切换到深色模式'"
              :title="isDark ? '切换到浅色模式' : '切换到深色模式'"
            >
              <Icon :name="isDark ? 'sun' : 'moon'" size="sm" />
            </button>

            <button
              type="button"
              class="md:hidden btn-icon"
              @click="mobileMenuOpen = !mobileMenuOpen"
              :aria-expanded="mobileMenuOpen"
              aria-label="打开或关闭移动端导航菜单"
            >
              <Icon :name="mobileMenuOpen ? 'x' : 'menu'" size="sm" />
            </button>
          </div>
        </div>
      </div>

      <transition name="fade">
        <div v-if="mobileMenuOpen" class="md:hidden mt-2.5">
          <div class="liquid-glass p-3 flex flex-col gap-1">
            <template v-for="item in navItems" :key="item.external ? item.href : item.path">
              <a
                v-if="item.external"
                :href="item.href"
                target="_blank"
                rel="noopener noreferrer"
                class="nav-link px-4 py-2.5 rounded-full text-sm no-underline"
                @click="mobileMenuOpen = false"
              >
                {{ item.label }}
              </a>
              <router-link
                v-else
                :to="item.path"
                class="nav-link px-4 py-2.5 rounded-full text-sm no-underline"
                :class="{ 'nav-link-active': route.path === item.path }"
                @click="mobileMenuOpen = false"
              >
                {{ item.label }}
              </router-link>
            </template>
          </div>
        </div>
      </transition>
    </div>
  </header>
</template>

<script setup lang="ts">
import { inject, ref, watch, type Ref } from 'vue'
import { useRoute } from 'vue-router'
import { profile } from '../data/profile'
import Icon from './Icon.vue'

const route = useRoute()
const mobileMenuOpen = ref(false)

type NavItem =
  | { label: string; path: string; external?: false }
  | { label: string; href: string; external: true }

const navItems: NavItem[] = [
  { label: '首页', path: '/' },
  { label: '项目与经历', path: '/projects' },
  {
    label: '环海南',
    href: 'https://muse.ai/s/huan-hai-nan-dao-qi-xing-xoc79xcg3l2h6/4xTK2SaMOpv3NNuz5-E0S2RFCcIrna2dlU5jvsYCL9I',
    external: true
  },
  { label: '联系', path: '/contact' }
]

const themeContext = inject<{
  isDark: Ref<boolean>
  toggleTheme: () => void
}>('theme')

const isDark = themeContext?.isDark ?? ref(true)
const toggleTheme = themeContext?.toggleTheme ?? (() => {})

watch(
  () => route.path,
  () => {
    mobileMenuOpen.value = false
  }
)
</script>

<style scoped>
.nav-link {
  color: var(--text-secondary);
}

.nav-link:hover {
  color: var(--text-primary);
  background: var(--btn-glass-bg);
}

.nav-link-active {
  color: var(--text-primary);
  background: var(--btn-glass-hover);
  font-weight: 500;
}
</style>
