<template>
  <footer class="pb-8 pt-2">
    <div class="container-editorial">
      <div class="liquid-glass !rounded-full px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs" style="color: var(--text-muted);">
        <div>
          © {{ year }} {{ profile.name }} · {{ profile.city }}
        </div>

        <div class="flex items-center gap-5">
          <a :href="profile.contact.github" target="_blank" rel="noreferrer" class="text-link !text-xs">
            GitHub
          </a>
          <button type="button" class="text-link !text-xs" @click="copyText(profile.contact.email, '邮箱')">
            {{ profile.contact.email }}
          </button>
          <a :href="profile.resumeUrl" :download="profile.resumeFilename" class="text-link !text-xs">
            下载简历
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { profile } from '../data/profile'
import { useToast } from '../composables/useToast'

const { copyText } = useToast()
const year = new Date().getFullYear()
</script>
