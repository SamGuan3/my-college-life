<template>
  <div class="page-shell">
    <div class="container-editorial space-y-8 sm:space-y-10">
      <!-- Quiet Liquid Glass Hero -->
      <section class="liquid-glass glass-section space-y-10">
        <div class="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-8 sm:gap-12">
          <div class="space-y-5 max-w-xl">
            <p class="text-sm" style="color: var(--text-muted);">
              {{ profile.school }} · {{ profile.major }}
            </p>
            <h1 class="font-serif-display text-4xl sm:text-5xl font-semibold tracking-tight">
              {{ profile.name }}
            </h1>
            <p class="text-base sm:text-lg leading-relaxed" style="color: var(--text-secondary);">
              {{ profile.intro }}
            </p>

            <div class="flex flex-wrap items-center gap-5 pt-2">
              <router-link to="/projects" class="btn-solid">
                <span>查看项目</span>
                <Icon name="arrow-right" size="xs" />
              </router-link>
              <a :href="profile.resumeUrl" :download="profile.resumeFilename" class="text-link">
                <Icon name="download" size="xs" />
                <span>下载简历</span>
              </a>
              <button type="button" class="text-link" @click="contactModalVisible = true">
                <span>联系我</span>
              </button>
            </div>
          </div>

          <img
            :src="profile.avatar"
            :alt="profile.name"
            fetchpriority="high"
            class="w-28 h-28 sm:w-40 sm:h-40 rounded-2xl object-cover border flex-shrink-0"
            style="border-color: var(--border);"
          />
        </div>

        <!-- Quiet Stat Line -->
        <div
          class="grid grid-cols-2 sm:grid-cols-4 gap-y-6 gap-x-8 pt-8 border-t"
          style="border-color: var(--border);"
        >
          <div v-for="stat in heroStats" :key="stat.label">
            <div class="font-serif-display num-tabular text-2xl sm:text-3xl font-semibold" style="color: var(--text-primary);">
              {{ stat.value }}
            </div>
            <div class="text-xs mt-1" style="color: var(--text-muted);">{{ stat.label }}</div>
          </div>
        </div>
      </section>

      <!-- Selected Works (Asymmetric Hierarchy: 2 Horizontal Flagships + 2 Compact Cards) -->
      <section class="space-y-6">
        <div class="flex items-end justify-between gap-4 px-1">
          <div>
            <div class="section-label">代表作品</div>
            <h2 class="section-title">精选项目</h2>
          </div>
          <router-link to="/projects" class="text-link">
            <span>全部 {{ projects.length }} 个项目</span>
            <Icon name="arrow-right" size="xs" />
          </router-link>
        </div>

        <!-- 2 Flagship Horizontal Cards -->
        <div class="space-y-5 spotlight-group">
          <router-link
            v-for="project in flagshipProjects"
            :key="project.id"
            :to="{ path: '/projects', query: { project: project.slug } }"
            class="spotlight-item liquid-glass liquid-glass-hover p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center group no-underline"
          >
            <div class="md:col-span-7 work-media">
              <img
                :src="project.image"
                :alt="project.title"
                loading="lazy"
                class="group-hover:scale-[1.025]"
              />
            </div>

            <div class="md:col-span-5 flex flex-col justify-between h-full space-y-4">
              <div class="space-y-2.5">
                <div class="flex items-center justify-between gap-2 text-xs" style="color: var(--text-muted);">
                  <span>{{ project.category }}</span>
                  <span class="num-tabular">{{ project.time }}</span>
                </div>
                <h3 class="font-serif-display text-xl sm:text-2xl font-semibold group-hover:underline decoration-1 underline-offset-4">
                  {{ project.title }}
                </h3>
                <p class="text-sm leading-relaxed">
                  {{ project.summary }}
                </p>
              </div>

              <div class="space-y-3 pt-3 border-t" style="border-color: var(--border);">
                <div class="text-xs font-medium" style="color: var(--text-primary);">
                  {{ project.highlight }}
                </div>
                <div class="flex items-center justify-between gap-2 text-xs" style="color: var(--text-muted);">
                  <span class="truncate">{{ project.techStack.slice(0, 4).join(' · ') }}</span>
                  <span class="inline-flex items-center gap-1 flex-shrink-0" style="color: var(--text-primary);">
                    详情
                    <Icon name="arrow-up-right" size="xs" />
                  </span>
                </div>
              </div>
            </div>
          </router-link>
        </div>

        <!-- 2 Secondary Compact Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 spotlight-group">
          <router-link
            v-for="project in secondaryProjects"
            :key="project.id"
            :to="{ path: '/projects', query: { project: project.slug } }"
            class="spotlight-item liquid-glass liquid-glass-hover p-5 sm:p-6 group block no-underline space-y-4"
          >
            <div class="work-media">
              <img
                :src="project.image"
                :alt="project.title"
                loading="lazy"
                class="group-hover:scale-[1.025]"
              />
            </div>

            <div class="space-y-1.5">
              <div class="flex items-baseline justify-between gap-3">
                <h3 class="text-base sm:text-lg font-medium group-hover:underline decoration-1 underline-offset-4">
                  {{ project.title }}
                </h3>
                <span class="num-tabular text-xs flex-shrink-0" style="color: var(--text-muted);">
                  {{ project.time }}
                </span>
              </div>
              <p class="text-sm leading-relaxed">
                {{ project.summary }}
              </p>
              <div class="text-xs pt-1" style="color: var(--text-muted);">
                {{ project.highlight }}
              </div>
            </div>
          </router-link>
        </div>
      </section>

      <!-- Capabilities (Single Clean Liquid Glass Panel) -->
      <section class="liquid-glass glass-section space-y-8">
        <div class="flex items-end justify-between gap-4">
          <div>
            <div class="section-label">专业方向</div>
            <h2 class="section-title">擅长领域</h2>
          </div>
          <router-link to="/projects#resume" class="text-link">
            <span>教育、技能与荣誉</span>
            <Icon name="arrow-right" size="xs" />
          </router-link>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="group in capabilities" :key="group.title" class="space-y-3">
            <h3 class="text-base font-medium" style="color: var(--text-primary);">
              {{ group.title }}
            </h3>
            <p class="text-sm leading-relaxed">
              {{ group.summary }}
            </p>
            <div class="text-xs leading-relaxed pt-1" style="color: var(--text-muted);">
              {{ group.items.join(' · ') }}
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- 联系弹窗 -->
    <Teleport to="body">
      <transition name="modal-fade">
        <div
          v-if="contactModalVisible"
          class="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="联系我"
          @click.self="contactModalVisible = false"
        >
          <div class="modal-card max-w-lg max-h-[90vh] overflow-y-auto p-6 sm:p-8">
            <button
              type="button"
              class="modal-close-btn"
              aria-label="关闭联系弹窗"
              @click="contactModalVisible = false"
            >
              <Icon name="x" size="sm" />
            </button>

            <div class="mb-6 pr-8">
              <h2 class="font-serif-display text-2xl font-semibold">联系我</h2>
              <p class="text-sm mt-1">欢迎交流数据分析、量化研究、项目合作或实习机会。</p>
            </div>

            <div class="divide-y border-t border-b mb-6 text-sm" style="border-color: var(--border);">
              <button
                type="button"
                class="w-full py-3 flex items-center justify-between gap-3 text-left bg-transparent border-0 cursor-pointer"
                @click="copyText(profile.contact.email, '邮箱')"
              >
                <span style="color: var(--text-muted);">邮箱</span>
                <span class="inline-flex items-center gap-2" style="color: var(--text-primary);">
                  <span>{{ profile.contact.email }}</span>
                  <Icon name="copy" size="xs" style="color: var(--text-muted);" />
                </span>
              </button>

              <button
                type="button"
                class="w-full py-3 flex items-center justify-between gap-3 text-left bg-transparent border-0 cursor-pointer"
                @click="openWechatFromContact"
              >
                <span style="color: var(--text-muted);">微信</span>
                <span class="inline-flex items-center gap-2" style="color: var(--text-primary);">
                  <span>{{ profile.contact.wechat }}（查看二维码）</span>
                  <Icon name="qrcode" size="xs" style="color: var(--text-muted);" />
                </span>
              </button>

              <button
                type="button"
                class="w-full py-3 flex items-center justify-between gap-3 text-left bg-transparent border-0 cursor-pointer"
                @click="copyText(profile.contact.phone, '手机号')"
              >
                <span style="color: var(--text-muted);">电话</span>
                <span class="inline-flex items-center gap-2 num-tabular" style="color: var(--text-primary);">
                  <span>{{ profile.contact.phoneMasked }}</span>
                  <Icon name="copy" size="xs" style="color: var(--text-muted);" />
                </span>
              </button>

              <a
                :href="profile.contact.github"
                target="_blank"
                rel="noreferrer"
                class="w-full py-3 flex items-center justify-between gap-3 no-underline"
              >
                <span style="color: var(--text-muted);">GitHub</span>
                <span class="inline-flex items-center gap-2" style="color: var(--text-primary);">
                  <span>{{ profile.contact.githubHandle }}</span>
                  <Icon name="arrow-up-right" size="xs" style="color: var(--text-muted);" />
                </span>
              </a>
            </div>

            <div class="flex items-center justify-between gap-3">
              <router-link to="/contact" class="btn-solid" @click="contactModalVisible = false">
                前往留言板
              </router-link>
              <a :href="profile.resumeUrl" :download="profile.resumeFilename" class="btn-outline">
                下载简历
              </a>
            </div>
          </div>
        </div>
      </transition>

      <!-- 微信二维码弹窗 -->
      <transition name="modal-fade">
        <div
          v-if="wechatModalVisible"
          class="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="微信联系方式"
          @click.self="wechatModalVisible = false"
        >
          <div class="modal-card max-w-xs p-6 text-center">
            <button
              type="button"
              class="modal-close-btn"
              aria-label="关闭微信弹窗"
              @click="wechatModalVisible = false"
            >
              <Icon name="x" size="sm" />
            </button>
            <h3 class="font-serif-display text-lg font-semibold">微信联系方式</h3>
            <p class="text-xs mt-1 mb-4">{{ profile.contact.wechat }}</p>
            <img
              :src="profile.wechatQr"
              alt="关山微信二维码"
              class="w-full max-h-[55vh] object-contain rounded-lg mb-4 border"
              style="border-color: var(--border);"
            />
            <button
              type="button"
              class="btn-solid w-full"
              @click="copyText(profile.contact.wechat, '微信号')"
            >
              复制微信号
            </button>
          </div>
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { capabilities, heroStats, profile, projects } from '../data/profile'
import { useToast } from '../composables/useToast'
import { useModalEffects } from '../composables/useModalEffects'
import Icon from '../components/Icon.vue'

const { copyText } = useToast()

const flagshipProjects = computed(() => projects.slice(0, 2))
const secondaryProjects = computed(() => projects.slice(2, 4))
const contactModalVisible = ref(false)
const wechatModalVisible = ref(false)
const anyModalOpen = computed(() => contactModalVisible.value || wechatModalVisible.value)

const openWechatFromContact = () => {
  contactModalVisible.value = false
  wechatModalVisible.value = true
}

useModalEffects(anyModalOpen, () => {
  contactModalVisible.value = false
  wechatModalVisible.value = false
})
</script>
