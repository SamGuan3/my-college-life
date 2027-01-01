<template>
  <div class="fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] flex flex-col gap-2 pointer-events-none px-4 w-full max-w-sm">
    <transition-group name="fade">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="modal-card !rounded-full pointer-events-auto px-5 py-2.5 text-sm flex items-center gap-2.5"
      >
        <span
          class="w-1.5 h-1.5 rounded-full flex-shrink-0"
          :style="{
            background:
              toast.type === 'success'
                ? '#34d399'
                : toast.type === 'error'
                  ? '#f43f5e'
                  : 'var(--accent)'
          }"
        ></span>
        <span style="color: var(--text-primary);">{{ toast.message }}</span>
      </div>
    </transition-group>
  </div>
</template>

<script setup lang="ts">
import { useToast } from '../composables/useToast'

const { toasts } = useToast()
</script>
