<template>
  <div class="page-shell">
    <div class="container-split">
      <!-- Mobile Compact Header -->
      <section class="lg:hidden liquid-glass glass-section space-y-5 mb-6">
        <div class="space-y-2.5">
          <div class="section-label">作品与履历</div>
          <h1 class="font-serif-display text-3xl font-semibold">项目与经历</h1>
          <p class="text-sm">
            集中整理了代表项目、教育背景、专业技能与获奖荣誉。
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <a :href="profile.resumeUrl" :download="profile.resumeFilename" class="btn-solid !py-2 !px-4 !text-xs">
            <Icon name="download" size="xs" />
            <span>下载简历</span>
          </a>
          <button type="button" class="btn-outline !py-2 !px-4 !text-xs" @click="showWechatModal = true">
            微信二维码
          </button>
        </div>

        <div class="flex flex-wrap items-center gap-4 pt-3 border-t text-xs" style="border-color: var(--border);">
          <a v-for="sec in sections" :key="sec.id" :href="`#${sec.id}`" class="text-link !text-xs">
            {{ sec.label }}
          </a>
        </div>
      </section>

      <!-- Desktop Split Layout: Sticky Left Directory + Scrolling Right Stream -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <!-- Sticky Left Scroll-Spy Rail (Desktop) -->
        <aside class="hidden lg:block lg:col-span-3 lg:sticky lg:top-24">
          <div class="liquid-glass p-6 space-y-6">
            <div class="space-y-3">
              <img
                :src="profile.avatar"
                :alt="profile.name"
                class="w-16 h-16 rounded-xl object-cover border"
                style="border-color: var(--border);"
              />
              <div>
                <h1 class="font-serif-display text-2xl font-semibold">项目与经历</h1>
                <p class="text-xs mt-1 leading-relaxed" style="color: var(--text-muted);">
                  {{ profile.name }} · {{ profile.major }}
                </p>
              </div>
            </div>

            <nav class="space-y-1 py-4 border-t border-b" style="border-color: var(--border);" aria-label="页内章节导航">
              <a
                v-for="sec in sections"
                :key="sec.id"
                :href="`#${sec.id}`"
                class="spy-link"
                :class="{ 'spy-link-active': activeSection === sec.id }"
                @click="activeSection = sec.id"
              >
                <span>{{ sec.label }}</span>
              </a>
            </nav>

            <div class="space-y-2.5">
              <a :href="profile.resumeUrl" :download="profile.resumeFilename" class="btn-solid w-full !py-2 !text-xs">
                <Icon name="download" size="xs" />
                <span>下载简历</span>
              </a>
              <button type="button" class="btn-outline w-full !py-2 !text-xs" @click="showWechatModal = true">
                <Icon name="qrcode" size="xs" />
                <span>微信二维码</span>
              </button>
            </div>
          </div>
        </aside>

        <!-- Right Scrolling Content Stream -->
        <div class="lg:col-span-9 space-y-10">
          <!-- 01 Projects Section -->
          <section id="works" class="space-y-6 scroll-mt-24">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-1">
              <div>
                <div class="section-label">实践作品</div>
                <h2 class="section-title">全部项目</h2>
              </div>

              <div class="flex flex-wrap items-center gap-2">
                <button
                  v-for="cat in categories"
                  :key="cat"
                  type="button"
                  class="px-3.5 py-1.5 rounded-full text-xs sm:text-sm transition-all cursor-pointer border"
                  :style="
                    activeCategory === cat
                      ? { background: 'var(--btn-solid-bg)', color: 'var(--btn-solid-text)', borderColor: 'transparent', fontWeight: 500 }
                      : { background: 'var(--btn-glass-bg)', color: 'var(--text-secondary)', borderColor: 'var(--border)' }
                  "
                  @click="activeCategory = cat"
                >
                  {{ cat }}
                </button>
              </div>
            </div>

            <!-- Asymmetric Flagship Cards (When viewing '全部') -->
            <div v-if="activeCategory === '全部'" class="space-y-5 spotlight-group">
              <article
                v-for="project in flagshipProjects"
                :key="project.id"
                class="spotlight-item liquid-glass liquid-glass-hover p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center group cursor-pointer"
                @click="openProject(project)"
              >
                <div class="md:col-span-6 work-media">
                  <img
                    :src="project.image"
                    :alt="project.title"
                    loading="lazy"
                    class="group-hover:scale-[1.025]"
                  />
                </div>

                <div class="md:col-span-6 flex flex-col justify-between h-full space-y-4">
                  <div class="space-y-2">
                    <div class="flex items-center justify-between gap-2 text-xs" style="color: var(--text-muted);">
                      <span>{{ project.category }} · {{ project.role }}</span>
                      <span class="num-tabular">{{ project.time }}</span>
                    </div>
                    <h3 class="font-serif-display text-xl font-semibold group-hover:underline decoration-1 underline-offset-4">
                      {{ project.title }}
                    </h3>
                    <p class="text-sm leading-relaxed">
                      {{ project.summary }}
                    </p>
                  </div>

                  <div class="space-y-2.5 pt-3 border-t" style="border-color: var(--border);">
                    <div class="text-xs font-medium" style="color: var(--text-primary);">
                      {{ project.highlight }}
                    </div>
                    <div class="flex items-center justify-between gap-2 text-xs" style="color: var(--text-muted);">
                      <span class="truncate">{{ project.techStack.join(' · ') }}</span>
                      <span class="inline-flex items-center gap-1 flex-shrink-0" style="color: var(--text-primary);">
                        查看详情
                        <Icon name="arrow-up-right" size="xs" />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            <!-- Compact 2-Column Grid for Remaining / Filtered Projects -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5 spotlight-group">
              <article
                v-for="project in gridProjects"
                :key="project.id"
                class="spotlight-item liquid-glass liquid-glass-hover p-5 sm:p-6 group cursor-pointer space-y-4"
                @click="openProject(project)"
              >
                <div class="work-media">
                  <img
                    :src="project.image"
                    :alt="project.title"
                    loading="lazy"
                    class="group-hover:scale-[1.025]"
                  />
                </div>

                <div class="space-y-2">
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

                  <div class="flex items-center justify-between gap-4 pt-1 text-xs" style="color: var(--text-muted);">
                    <span class="truncate">{{ project.techStack.join(' · ') }}</span>
                    <span class="inline-flex items-center gap-1 flex-shrink-0" style="color: var(--text-secondary);">
                      查看详情
                      <Icon name="arrow-up-right" size="xs" />
                    </span>
                  </div>
                </div>
              </article>
            </div>
          </section>

          <!-- 02 Unified Resume Sheet -->
          <section id="resume" class="liquid-glass glass-section space-y-10 scroll-mt-24">
            <div>
              <div class="section-label">个人履历</div>
              <h2 class="section-title">教育、技能与荣誉</h2>
            </div>

            <!-- 关于 -->
            <div class="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 pt-8 border-t" style="border-color: var(--border);">
              <div class="md:col-span-3 text-sm font-medium" style="color: var(--text-muted);">关于</div>
              <div class="md:col-span-9 space-y-3.5">
                <p v-for="(paragraph, idx) in profile.aboutParagraphs" :key="idx" class="text-sm sm:text-base leading-relaxed">
                  {{ paragraph }}
                </p>
              </div>
            </div>

            <!-- 教育背景 -->
            <div class="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 pt-8 border-t" style="border-color: var(--border);">
              <div class="md:col-span-3 text-sm font-medium" style="color: var(--text-muted);">教育背景</div>
              <div class="md:col-span-9 space-y-2.5">
                <div class="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 class="text-base sm:text-lg font-medium">{{ profile.school }}</h3>
                  <span class="num-tabular text-xs sm:text-sm" style="color: var(--text-muted);">{{ profile.degree }}</span>
                </div>
                <p class="text-sm sm:text-base">
                  {{ profile.major }} · GPA {{ profile.gpa }} · {{ profile.rank }} · CET-6 562 分 · CFA 备考中
                </p>
                <p class="text-xs sm:text-sm" style="color: var(--text-muted);">
                  主修课程：{{ profile.courses.join('、') }}
                </p>
              </div>
            </div>

            <!-- 专业技能 -->
            <div id="skills" class="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 pt-8 border-t scroll-mt-24" style="border-color: var(--border);">
              <div class="md:col-span-3 text-sm font-medium" style="color: var(--text-muted);">专业技能</div>
              <div class="md:col-span-9 space-y-6">
                <div v-for="group in capabilities" :key="group.title" class="space-y-1.5">
                  <h3 class="text-base font-medium">{{ group.title }}</h3>
                  <p class="text-sm leading-relaxed">{{ group.summary }}</p>
                  <div class="text-xs" style="color: var(--text-muted);">{{ group.items.join(' · ') }}</div>
                </div>
              </div>
            </div>

            <!-- 获奖荣誉 (Hover Focus Spotlight) -->
            <div id="awards" class="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 pt-8 border-t scroll-mt-24" style="border-color: var(--border);">
              <div class="md:col-span-3 text-sm font-medium" style="color: var(--text-muted);">获奖荣誉</div>
              <div class="md:col-span-9 divide-y spotlight-group" style="border-color: var(--border);">
                <div
                  v-for="award in awards"
                  :key="award.id"
                  class="spotlight-item py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                  style="border-color: var(--border);"
                >
                  <div>
                    <div class="text-sm sm:text-base font-medium" style="color: var(--text-primary);">{{ award.title }}</div>
                    <div class="text-xs mt-0.5" style="color: var(--text-muted);">{{ award.description }}</div>
                  </div>
                  <span class="num-tabular text-xs flex-shrink-0" style="color: var(--text-muted);">{{ award.year }}</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>

    <!-- Project Detail & WeChat Modals -->
    <Teleport to="body">
      <transition name="modal-fade">
        <div
          v-if="selectedProject"
          class="modal-backdrop"
          role="dialog"
          aria-modal="true"
          :aria-label="selectedProject.title"
          @click.self="closeProject"
        >
          <div class="modal-card max-w-3xl max-h-[90vh] overflow-y-auto p-6 sm:p-9 space-y-6">
            <button
              type="button"
              class="modal-close-btn"
              aria-label="关闭项目详情"
              @click="closeProject"
            >
              <Icon name="x" size="sm" />
            </button>

            <div class="pr-10 space-y-1.5">
              <div class="text-xs" style="color: var(--text-muted);">
                {{ selectedProject.category }} · {{ selectedProject.time }} · {{ selectedProject.role }}
              </div>
              <h2 class="font-serif-display text-2xl sm:text-3xl font-semibold">
                {{ selectedProject.title }}
              </h2>
            </div>

            <!-- Image Stage -->
            <div class="space-y-3">
              <div
                class="rounded-lg border p-3 flex items-center justify-center"
                style="background: var(--media-bg); border-color: var(--border);"
              >
                <img
                  :src="activeGalleryImage"
                  :alt="selectedProject.title"
                  class="w-full max-h-80 object-contain rounded"
                />
              </div>

              <div
                v-if="selectedProject.gallery && selectedProject.gallery.length > 1"
                class="flex flex-wrap gap-2"
              >
                <button
                  v-for="(img, idx) in selectedProject.gallery"
                  :key="img"
                  type="button"
                  class="px-3.5 py-1 rounded-full text-xs cursor-pointer border transition-colors"
                  :style="
                    activeGalleryIndex === idx
                      ? {
                          background: 'var(--btn-solid-bg)',
                          borderColor: 'var(--btn-solid-bg)',
                          color: 'var(--btn-solid-text)'
                        }
                      : {
                          background: 'var(--btn-glass-bg)',
                          borderColor: 'var(--border-strong)',
                          color: 'var(--text-secondary)'
                        }
                  "
                  @click="activeGalleryIndex = idx"
                >
                  {{ selectedProject.galleryLabels?.[idx] || `视图 ${idx + 1}` }}
                </button>
              </div>
            </div>

            <p class="text-sm sm:text-base leading-relaxed">
              {{ selectedProject.description }}
            </p>

            <div
              class="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-t border-b"
              style="border-color: var(--border);"
            >
              <div v-for="metric in selectedProject.metrics" :key="metric" class="text-xs sm:text-sm font-medium" style="color: var(--text-primary);">
                {{ metric }}
              </div>
            </div>

            <div class="space-y-2.5">
              <div class="text-xs font-medium" style="color: var(--text-muted);">主要工作与成果</div>
              <ol class="space-y-2.5 pl-0 list-none m-0">
                <li
                  v-for="(detail, idx) in selectedProject.details"
                  :key="detail"
                  class="flex items-start gap-3 text-sm leading-relaxed"
                  style="color: var(--text-secondary);"
                >
                  <span class="num-tabular text-xs mt-1 flex-shrink-0" style="color: var(--text-muted);">
                    {{ idx + 1 }}.
                  </span>
                  <span>{{ detail }}</span>
                </li>
              </ol>
            </div>

            <div class="text-xs pt-2" style="color: var(--text-muted);">
              技术栈：{{ selectedProject.techStack.join(' · ') }}
            </div>
          </div>
        </div>
      </transition>

      <transition name="modal-fade">
        <div
          v-if="showWechatModal"
          class="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="微信联系方式"
          @click.self="showWechatModal = false"
        >
          <div class="modal-card max-w-xs p-6 text-center">
            <button
              type="button"
              class="modal-close-btn"
              aria-label="关闭微信弹窗"
              @click="showWechatModal = false"
            >
              <Icon name="x" size="sm" />
            </button>
            <h3 class="font-serif-display text-lg font-semibold">微信联系方式</h3>
            <p class="text-xs mt-1 mb-4">{{ profile.contact.wechat }}</p>
            <img
              :src="profile.wechatQr"
              alt="微信联系方式"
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
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { awards, capabilities, profile, projects, type ProjectItem } from '../data/profile'
import { useToast } from '../composables/useToast'
import { useModalEffects } from '../composables/useModalEffects'
import Icon from '../components/Icon.vue'

const route = useRoute()
const router = useRouter()
const { copyText } = useToast()

const sections = [
  { id: 'works', label: '全部项目' },
  { id: 'resume', label: '关于与教育' },
  { id: 'skills', label: '专业技能' },
  { id: 'awards', label: '获奖荣誉' }
] as const

const activeSection = ref<(typeof sections)[number]['id']>('works')

const categories = ['全部', '数据与数仓', '全栈开发', '金融量化', '实践项目'] as const
const activeCategory = ref<(typeof categories)[number]>('全部')

const flagshipProjects = computed(() => projects.slice(0, 2))
const gridProjects = computed(() => {
  if (activeCategory.value === '全部') {
    return projects.slice(2)
  }
  return projects.filter((p) => p.category === activeCategory.value)
})

const selectedProject = ref<ProjectItem | null>(null)
const showWechatModal = ref(false)
const activeGalleryIndex = ref(0)

const activeGalleryImage = computed(() => {
  if (!selectedProject.value) return ''
  const gallery = selectedProject.value.gallery
  if (gallery && gallery.length > 0) {
    return gallery[activeGalleryIndex.value] ?? gallery[0]
  }
  return selectedProject.value.image
})

const anyModalOpen = computed(() => selectedProject.value !== null || showWechatModal.value)

const openProject = (project: ProjectItem) => {
  selectedProject.value = project
  activeGalleryIndex.value = 0
}

const closeProject = () => {
  selectedProject.value = null
  if (route.query.project) {
    router.replace({ path: '/projects' })
  }
}

useModalEffects(anyModalOpen, () => {
  closeProject()
  showWechatModal.value = false
})

const syncFromQuery = () => {
  const slug = route.query.project
  if (typeof slug === 'string') {
    const matched = projects.find((p) => p.slug === slug)
    if (matched) {
      openProject(matched)
    }
  }
}

const updateActiveSectionOnScroll = () => {
  const scrollPos = window.scrollY + 180
  let current: (typeof sections)[number]['id'] = 'works'
  for (const sec of sections) {
    const el = document.getElementById(sec.id)
    if (el && el.offsetTop <= scrollPos) {
      current = sec.id
    }
  }
  activeSection.value = current
}

onMounted(() => {
  syncFromQuery()
  updateActiveSectionOnScroll()
  window.addEventListener('scroll', updateActiveSectionOnScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateActiveSectionOnScroll)
})

watch(() => route.query.project, syncFromQuery)
</script>
