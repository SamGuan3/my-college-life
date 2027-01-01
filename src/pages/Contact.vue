<template>
  <div class="page-shell">
    <div class="container-editorial space-y-8">
      <!-- Page Header -->
      <section class="liquid-glass glass-section space-y-3">
        <div class="section-label">保持联系</div>
        <h1 class="font-serif-display text-3xl sm:text-4xl font-semibold">联系我</h1>
        <p class="text-sm sm:text-base max-w-xl">
          如果你有数据分析、量化研究或项目开发相关的交流与实习机会，欢迎通过以下方式联系，或在下方留言。
        </p>
      </section>

      <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <!-- Left Contact Info -->
        <aside class="md:col-span-4 liquid-glass p-6 space-y-6">
          <div class="divide-y border-t border-b text-sm" style="border-color: var(--border);">
            <button
              type="button"
              class="w-full py-3.5 flex items-center justify-between gap-3 text-left bg-transparent border-0 cursor-pointer"
              @click="copyText(profile.contact.email, '邮箱')"
            >
              <span style="color: var(--text-muted);">邮箱</span>
              <span class="inline-flex items-center gap-1.5 truncate" style="color: var(--text-primary);">
                <span class="truncate">{{ profile.contact.email }}</span>
                <Icon name="copy" size="xs" style="color: var(--text-muted);" class="flex-shrink-0" />
              </span>
            </button>

            <button
              type="button"
              class="w-full py-3.5 flex items-center justify-between gap-3 text-left bg-transparent border-0 cursor-pointer"
              @click="showWechatModal = true"
            >
              <span style="color: var(--text-muted);">微信</span>
              <span class="inline-flex items-center gap-1.5" style="color: var(--text-primary);">
                <span>{{ profile.contact.wechat }}</span>
                <Icon name="qrcode" size="xs" style="color: var(--text-muted);" />
              </span>
            </button>

            <button
              type="button"
              class="w-full py-3.5 flex items-center justify-between gap-3 text-left bg-transparent border-0 cursor-pointer"
              @click="copyText(profile.contact.phone, '手机号')"
            >
              <span style="color: var(--text-muted);">电话</span>
              <span class="inline-flex items-center gap-1.5 num-tabular" style="color: var(--text-primary);">
                <span>{{ profile.contact.phoneMasked }}</span>
                <Icon name="copy" size="xs" style="color: var(--text-muted);" />
              </span>
            </button>

            <a
              :href="profile.contact.github"
              target="_blank"
              rel="noreferrer"
              class="w-full py-3.5 flex items-center justify-between gap-3 no-underline"
            >
              <span style="color: var(--text-muted);">GitHub</span>
              <span class="inline-flex items-center gap-1.5" style="color: var(--text-primary);">
                <span>SamGuan3</span>
                <Icon name="arrow-up-right" size="xs" style="color: var(--text-muted);" />
              </span>
            </a>

            <div class="w-full py-3.5 flex items-center justify-between gap-3">
              <span style="color: var(--text-muted);">城市</span>
              <span style="color: var(--text-primary);">{{ profile.contact.location }}</span>
            </div>
          </div>

          <a
            :href="`mailto:${profile.contact.email}?subject=来自个人网站的联系`"
            class="btn-outline w-full"
          >
            <Icon name="mail" size="xs" />
            <span>发送邮件</span>
          </a>
        </aside>

        <!-- Right Message Composer & Feed -->
        <div class="md:col-span-8 space-y-6">
          <section class="liquid-glass glass-section space-y-5">
            <h2 class="font-serif-display text-xl font-semibold">在线留言</h2>

            <form @submit.prevent="submitForm" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="contact-name" class="block text-xs mb-1.5" style="color: var(--text-muted);">姓名</label>
                <input
                  id="contact-name"
                  v-model="form.name"
                  type="text"
                  placeholder="您的称呼"
                  class="field-input"
                  maxlength="50"
                  required
                />
              </div>

              <div>
                <label for="contact-email" class="block text-xs mb-1.5" style="color: var(--text-muted);">
                  邮箱（仅用于回复，不会公开）
                </label>
                <input
                  id="contact-email"
                  v-model="form.email"
                  type="email"
                  placeholder="name@example.com"
                  class="field-input"
                  required
                />
              </div>

              <div class="sm:col-span-2">
                <label for="contact-subject" class="block text-xs mb-1.5" style="color: var(--text-muted);">主题</label>
                <input
                  id="contact-subject"
                  v-model="form.subject"
                  type="text"
                  placeholder="留言主题"
                  class="field-input"
                  maxlength="100"
                  required
                />
              </div>

              <div class="sm:col-span-2">
                <div class="flex items-center justify-between mb-1.5">
                  <label for="contact-message" class="text-xs" style="color: var(--text-muted);">内容</label>
                  <span class="num-tabular text-xs" style="color: var(--text-muted);">
                    {{ form.message.length }} / 500
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  v-model="form.message"
                  rows="5"
                  placeholder="写下想交流的内容..."
                  class="field-input resize-none"
                  maxlength="500"
                  required
                ></textarea>
              </div>

              <input
                v-model="form.website"
                type="text"
                class="hidden"
                tabindex="-1"
                autocomplete="off"
                aria-hidden="true"
              />

              <div class="sm:col-span-2 pt-1">
                <button
                  type="submit"
                  :disabled="isLoading"
                  class="btn-solid disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {{ isLoading ? '发送中...' : '提交留言' }}
                </button>
              </div>
            </form>

            <p v-if="errorMessage" class="text-xs text-red-500">
              {{ errorMessage }}
            </p>
          </section>

          <section class="liquid-glass glass-section space-y-5">
            <div class="flex items-center justify-between gap-4">
              <h2 class="font-serif-display text-xl font-semibold">留言记录</h2>
              <button
                type="button"
                class="text-link !text-xs"
                :disabled="messagesLoading"
                @click="fetchMessages"
              >
                <Icon name="refresh" size="xs" :class="{ 'animate-spin': messagesLoading }" />
                <span>{{ messagesLoading ? '加载中' : '刷新' }}</span>
              </button>
            </div>

            <div v-if="messagesLoading" class="py-8 text-sm" style="color: var(--text-muted);">
              正在读取留言...
            </div>

            <div v-else-if="messagesError" class="py-6 space-y-2">
              <p class="text-sm">{{ messagesError }}</p>
              <button type="button" class="text-link !text-xs underline" @click="fetchMessages">
                重试加载
              </button>
            </div>

            <div v-else-if="messages.length === 0" class="py-6 text-sm" style="color: var(--text-muted);">
              暂无留言。
            </div>

            <div v-else class="divide-y" style="border-color: var(--border);">
              <article v-for="message in messages" :key="message._id" class="py-4 first:pt-0 space-y-1.5">
                <div class="flex items-baseline justify-between gap-3">
                  <span class="text-sm font-medium" style="color: var(--text-primary);">{{ message.name }}</span>
                  <span class="num-tabular text-xs" style="color: var(--text-muted);">
                    {{ formatDate(message.createdAt) }}
                  </span>
                </div>
                <div class="text-sm font-medium" style="color: var(--text-primary);">{{ message.subject }}</div>
                <p class="text-sm whitespace-pre-line">{{ message.message }}</p>
              </article>
            </div>
          </section>
        </div>
      </div>
    </div>

    <!-- 微信二维码弹窗 -->
    <Teleport to="body">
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
import { onMounted, ref } from 'vue'
import { profile } from '../data/profile'
import { requestJson } from '../utils/api'
import { useToast } from '../composables/useToast'
import { useModalEffects } from '../composables/useModalEffects'
import Icon from '../components/Icon.vue'

interface Message {
  _id: string
  name: string
  subject: string
  message: string
  createdAt: string
}

interface ApiResponse<T> {
  success: boolean
  message?: string
  data: T
}

const { copyText, showToast } = useToast()

const showWechatModal = ref(false)
useModalEffects(showWechatModal, () => {
  showWechatModal.value = false
})

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: '',
  website: ''
})

const messages = ref<Message[]>([])
const isLoading = ref(false)
const messagesLoading = ref(false)
const errorMessage = ref('')
const messagesError = ref('')

const submitForm = async () => {
  isLoading.value = true
  errorMessage.value = ''

  try {
    const result = await requestJson<ApiResponse<Message>>('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form.value)
    })

    if (result.success) {
      form.value = { name: '', email: '', subject: '', message: '', website: '' }
      showToast('留言已提交', 'success')
      await fetchMessages()
    } else {
      errorMessage.value = result.message || '提交失败，请检查内容后重试'
    }
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : '网络错误，请稍后重试'
  } finally {
    isLoading.value = false
  }
}

const fetchMessages = async () => {
  messagesLoading.value = true
  messagesError.value = ''

  try {
    const result = await requestJson<ApiResponse<Message[]>>('/api/messages')
    if (result.success) {
      messages.value = result.data
    } else {
      messagesError.value = result.message || '留言加载失败'
    }
  } catch (error) {
    messagesError.value =
      error instanceof Error ? `暂时无法连接留言服务（${error.message}）` : '留言加载失败'
  } finally {
    messagesLoading.value = false
  }
}

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
}

onMounted(fetchMessages)
</script>
