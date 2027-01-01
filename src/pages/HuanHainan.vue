<template>
  <div class="page-shell">
    <div class="container-split space-y-6 sm:space-y-8">
      <!-- Hero & Route Controls -->
      <section class="liquid-glass glass-section space-y-6">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div class="space-y-2 max-w-2xl">
            <div class="section-label">海南环岛骑行规划 · 核心版</div>
            <h1 class="font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight">
              环海南岛骑行指南
            </h1>
            <p class="text-sm sm:text-base leading-relaxed">
              官方零公里起点统一为「新海港广场」（海口市秀英区粤海大道2号新海港码头客运枢纽站东北侧）。支持 6 条路线切换、可选天数、跨月跨年日期推算、沿海优先真实道路分色地图与住宿预算规划。
            </p>
          </div>
          <div
            class="text-xs px-3.5 py-2 rounded-2xl border leading-relaxed lg:max-w-xs"
            style="background: var(--btn-glass-bg); border-color: var(--border); color: var(--text-muted);"
          >
            数据说明：路线描线来自公开 OSM 道路几何（非实测 GPS）；住宿价格、洗衣信息与电话均为公开参考，未查到的如实标注，出发前请务必电话核实。
          </div>
        </div>

        <!-- 6 Route Selector Pills -->
        <div class="space-y-2">
          <div class="text-xs font-medium" style="color: var(--text-muted);">选择路线（6 条）</div>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            <button
              v-for="r in HAINAN_ROUTES"
              :key="r.id"
              type="button"
              class="min-h-[44px] px-3 py-2 rounded-2xl border text-left transition-all cursor-pointer"
              :style="
                selectedRouteId === r.id
                  ? {
                      background: 'var(--btn-solid-bg)',
                      color: 'var(--btn-solid-text)',
                      borderColor: 'transparent'
                    }
                  : {
                      background: 'var(--btn-glass-bg)',
                      color: 'var(--text-primary)',
                      borderColor: 'var(--border)'
                    }
              "
              @click="selectRoute(r.id)"
            >
              <div class="text-xs sm:text-sm font-medium leading-tight">{{ r.shortName }}</div>
              <div
                class="text-[11px] mt-0.5 num-tabular opacity-75"
              >
                {{ r.totalDistanceKm }}km · {{ r.direction }}
              </div>
            </button>
          </div>
          <p class="text-xs leading-relaxed pt-1" style="color: var(--text-secondary);">
            <strong>{{ currentRoute.name }}</strong>：{{ currentRoute.summary }}
            <span style="color: var(--text-muted);">（{{ currentRoute.officialRefNote }}）</span>
          </p>
        </div>

        <!-- Days & Cross-Month Start Date Controls -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-4 pt-4 border-t" style="border-color: var(--border);">
          <div class="md:col-span-5 space-y-2">
            <div class="text-xs font-medium" style="color: var(--text-muted);">骑行天数</div>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="d in currentRoute.dayOptions"
                :key="d"
                type="button"
                class="min-h-[40px] px-3.5 py-1.5 rounded-full border text-xs sm:text-sm cursor-pointer transition-colors num-tabular"
                :style="
                  selectedDays === d
                    ? {
                        background: 'var(--btn-solid-bg)',
                        color: 'var(--btn-solid-text)',
                        borderColor: 'transparent',
                        fontWeight: 500
                      }
                    : {
                        background: 'var(--btn-glass-bg)',
                        color: 'var(--text-secondary)',
                        borderColor: 'var(--border)'
                      }
                "
                @click="selectDays(d)"
              >
                {{ d }} 天
              </button>
            </div>
            <div class="text-[11px]" style="color: var(--text-muted);">
              {{ currentPlan.label }} · {{ currentPlan.summary }}
            </div>
          </div>

          <div class="md:col-span-7 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <label for="hainan-start-date" class="text-xs font-medium" style="color: var(--text-muted);">
                出发日期（支持跨月 / 跨年自动推算）
              </label>
              <div class="flex flex-wrap gap-1.5">
                <button
                  v-for="preset in datePresets"
                  :key="preset.label"
                  type="button"
                  class="px-2.5 py-1 rounded-full text-[11px] border cursor-pointer"
                  style="background: var(--btn-glass-bg); color: var(--text-secondary); border-color: var(--border);"
                  @click="startDate = preset.value"
                >
                  {{ preset.label }}
                </button>
              </div>
            </div>
            <div class="flex flex-col sm:flex-row sm:items-center gap-2.5">
              <input
                id="hainan-start-date"
                v-model="startDate"
                type="date"
                class="field-input sm:max-w-[200px] min-h-[42px] num-tabular"
              />
              <div class="text-xs sm:text-sm num-tabular" style="color: var(--text-secondary);">
                行程：<strong>{{ tripDateSpan.start }}</strong> → <strong>{{ tripDateSpan.end }}</strong>
                <span
                  v-if="tripDateSpan.crossYear"
                  class="ml-1.5 inline-block px-2 py-0.5 rounded-full text-[11px] border"
                  style="border-color: var(--accent); color: var(--accent);"
                >
                  跨年
                </span>
                <span
                  v-else-if="tripDateSpan.crossMonth"
                  class="ml-1.5 inline-block px-2 py-0.5 rounded-full text-[11px] border"
                  style="border-color: var(--accent); color: var(--accent);"
                >
                  跨月
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Live KPI Summary Strip -->
        <div
          class="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-5 border-t"
          style="border-color: var(--border);"
        >
          <div>
            <div class="font-serif-display num-tabular text-2xl sm:text-3xl font-semibold">
              {{ totalPlanDistance }} <span class="text-sm font-normal" style="color: var(--text-muted);">km</span>
            </div>
            <div class="text-xs mt-0.5" style="color: var(--text-muted);">计划总里程（{{ currentRoute.difficulty }}）</div>
          </div>
          <div>
            <div class="font-serif-display num-tabular text-2xl sm:text-3xl font-semibold">
              {{ selectedDays }} <span class="text-sm font-normal" style="color: var(--text-muted);">天</span>
            </div>
            <div class="text-xs mt-0.5" style="color: var(--text-muted);">累计爬升参考约 {{ totalElevationGain }} m</div>
          </div>
          <div>
            <div class="font-serif-display num-tabular text-2xl sm:text-3xl font-semibold">
              ¥{{ accommodationTotal }}
            </div>
            <div class="text-xs mt-0.5" style="color: var(--text-muted);">
              住宿预估（{{ roomType === 'double' ? '双人间整间' : '单人间' }}）
            </div>
          </div>
          <div>
            <div class="font-serif-display num-tabular text-2xl sm:text-3xl font-semibold">
              ¥{{ grandTotalBudget }}
            </div>
            <div class="text-xs mt-0.5" style="color: var(--text-muted);">
              住宿 + 租车参考（人均约 ¥{{ roomType === 'double' ? Math.round(accommodationTotal / 2) + rentalTotal : grandTotalBudget }}）
            </div>
          </div>
        </div>
      </section>

      <!-- Section Quick Navigation (Mobile-Friendly Sticky Pills) -->
      <nav
        class="flex flex-wrap items-center gap-2 px-1"
        aria-label="环海南页面分区"
      >
        <a
          v-for="sec in pageSections"
          :key="sec.id"
          :href="`#${sec.id}`"
          class="min-h-[38px] inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-sm border no-underline transition-colors"
          style="background: var(--glass-bg-strong); color: var(--text-primary); border-color: var(--border);"
        >
          {{ sec.label }}
        </a>
      </nav>

      <!-- 1. Interactive Route Map Section -->
      <section id="map-section" class="liquid-glass glass-section space-y-5 scroll-mt-24">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div class="section-label">沿海优先 · 真实道路几何</div>
            <h2 class="section-title">按天分色骑行地图</h2>
          </div>
          <div class="text-xs" style="color: var(--text-muted);">
            点击地图线路或下方天数标签，即可高亮当日路段并查看高德导航
          </div>
        </div>

        <HainanRouteMap
          ref="routeMapRef"
          :days="currentDays"
          :selected-day-number="selectedDayNumber"
          :route-id="selectedRouteId"
          @select-day="handleSelectDay"
        />

        <!-- Day Legend Chips -->
        <div class="flex flex-wrap gap-2">
          <button
            type="button"
            class="min-h-[36px] px-3.5 py-1.5 rounded-full border text-xs cursor-pointer transition-all"
            :style="
              selectedDayNumber === null
                ? { background: 'rgba(248, 250, 252, 0.95)', color: '#0f172a', borderColor: 'transparent', fontWeight: 600 }
                : { background: 'rgba(15, 23, 42, 0.78)', color: '#e2e8f0', borderColor: 'rgba(148, 163, 184, 0.28)' }
            "
            @click="resetMapView"
          >
            全部路段
          </button>
          <button
            v-for="(day, idx) in currentDays"
            :key="day.dayNumber"
            type="button"
            class="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs cursor-pointer transition-all num-tabular"
            :style="
              selectedDayNumber === day.dayNumber
                ? { background: 'rgba(15, 23, 42, 0.94)', color: '#f8fafc', borderColor: DAY_COLORS[idx % DAY_COLORS.length], fontWeight: 600, boxShadow: `0 0 0 1px ${DAY_COLORS[idx % DAY_COLORS.length]}` }
                : { background: 'rgba(15, 23, 42, 0.78)', color: '#e2e8f0', borderColor: 'rgba(148, 163, 184, 0.25)' }
            "
            @click="handleSelectDay(day.dayNumber)"
          >
            <span
              class="w-2.5 h-2.5 rounded-full flex-shrink-0"
              :style="{ background: DAY_COLORS[idx % DAY_COLORS.length], boxShadow: '0 0 0 1.5px rgba(255,255,255,0.65)' }"
            ></span>
            <span>D{{ day.dayNumber }} · {{ day.distanceKm }}km</span>
            <span class="opacity-70">{{ computedDates[idx]?.shortDisplay }}</span>
          </button>
        </div>

        <!-- Highlighted Day Quick Detail Card -->
        <div
          v-if="activeDayObj"
          class="rounded-2xl p-4 sm:p-5 border space-y-3"
          style="background: var(--btn-glass-bg); border-color: var(--border-strong);"
        >
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2 text-xs" style="color: var(--text-muted);">
                <span
                  class="px-2 py-0.5 rounded-full text-slate-900 font-semibold num-tabular"
                  :style="{ background: DAY_COLORS[(activeDayObj.dayNumber - 1) % DAY_COLORS.length] }"
                >
                  D{{ activeDayObj.dayNumber }}
                </span>
                <span class="num-tabular">{{ activeDayDate?.display }} {{ activeDayDate?.weekday }}</span>
                <span class="num-tabular">{{ activeDayObj.distanceKm }} km · 爬升参考 {{ activeDayObj.elevationGainM }} m</span>
              </div>
              <h3 class="text-base sm:text-lg font-semibold">{{ activeDayObj.title }}</h3>
            </div>
            <div class="flex flex-wrap gap-2">
              <a
                :href="getDayAmapRideUrl(activeDayObj)"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-solid !py-2 !px-3.5 !text-xs min-h-[38px]"
              >
                <Icon name="arrow-up-right" size="xs" />
                <span>高德骑行导航</span>
              </a>
              <a
                :href="getDayAmapNoHighwayUrl(activeDayObj)"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-outline !py-2 !px-3.5 !text-xs min-h-[38px]"
              >
                不走高速参考
              </a>
            </div>
          </div>

          <div v-if="activeDayObj.coastalNote" class="text-xs leading-relaxed" style="color: var(--text-secondary);">
            <strong>沿海策略：</strong>{{ activeDayObj.coastalNote }}
          </div>
          <div
            v-if="activeDayObj.inlandDetourReason"
            class="text-xs rounded-xl px-3 py-2 border leading-relaxed"
            style="border-color: rgba(251, 191, 36, 0.35); background: rgba(251, 191, 36, 0.08); color: var(--text-primary);"
          >
            <strong>内陆借道原因：</strong>{{ activeDayObj.inlandDetourReason }}
          </div>
          <div
            v-if="activeDayObj.splitAdvice"
            class="text-xs rounded-xl px-3 py-2 border leading-relaxed"
            style="border-color: rgba(251, 113, 133, 0.38); background: rgba(251, 113, 133, 0.08); color: var(--text-primary);"
          >
            <strong>拆分建议：</strong>{{ activeDayObj.splitAdvice }}
          </div>
          <div
            v-if="activeDayObj.supplyWarning"
            class="text-xs rounded-xl px-3 py-2 border leading-relaxed"
            style="border-color: rgba(248, 113, 113, 0.38); background: rgba(248, 113, 113, 0.08); color: var(--text-primary);"
          >
            <strong>补给预警：</strong>{{ activeDayObj.supplyWarning }}
          </div>
        </div>
      </section>

      <!-- 2. Day-by-Day Itinerary & Stay Planner -->
      <section id="stays-section" class="liquid-glass glass-section space-y-6 scroll-mt-24">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div class="section-label">优先推荐有洗衣房 · 双人 150 元左右</div>
            <h2 class="section-title">逐日行程与住宿规划</h2>
          </div>

          <!-- Stay Filters & Sorting -->
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <div class="inline-flex rounded-full border p-0.5" style="border-color: var(--border-strong); background: var(--btn-glass-bg);">
              <button
                type="button"
                class="min-h-[34px] px-3 rounded-full border-0 cursor-pointer transition-colors"
                :style="roomType === 'double' ? { background: 'var(--btn-solid-bg)', color: 'var(--btn-solid-text)', fontWeight: 500 } : { background: 'transparent', color: 'var(--text-secondary)' }"
                @click="roomType = 'double'"
              >
                双人间
              </button>
              <button
                type="button"
                class="min-h-[34px] px-3 rounded-full border-0 cursor-pointer transition-colors"
                :style="roomType === 'single' ? { background: 'var(--btn-solid-bg)', color: 'var(--btn-solid-text)', fontWeight: 500 } : { background: 'transparent', color: 'var(--text-secondary)' }"
                @click="roomType = 'single'"
              >
                单人间
              </button>
            </div>

            <button
              type="button"
              class="min-h-[36px] px-3 rounded-full border cursor-pointer transition-colors"
              :style="
                onlyLaundry
                  ? { background: 'var(--btn-solid-bg)', color: 'var(--btn-solid-text)', borderColor: 'transparent', fontWeight: 500 }
                  : { background: 'var(--btn-glass-bg)', color: 'var(--text-secondary)', borderColor: 'var(--border)' }
              "
              @click="onlyLaundry = !onlyLaundry"
            >
              只看有洗衣房
            </button>

            <button
              type="button"
              class="min-h-[36px] px-3 rounded-full border cursor-pointer transition-colors"
              :style="
                onlyDoubleAround150
                  ? { background: 'var(--btn-solid-bg)', color: 'var(--btn-solid-text)', borderColor: 'transparent', fontWeight: 500 }
                  : { background: 'var(--btn-glass-bg)', color: 'var(--text-secondary)', borderColor: 'var(--border)' }
              "
              @click="onlyDoubleAround150 = !onlyDoubleAround150"
            >
              双人房150左右
            </button>

            <select
              v-model="staySort"
              class="field-input !w-auto !py-1.5 !px-3 !rounded-full !text-xs min-h-[36px]"
              aria-label="住宿排序"
            >
              <option value="recommended">排序：推荐优先</option>
              <option value="price-asc">价格从低到高</option>
              <option value="price-desc">价格从高到低</option>
              <option value="distance">距路线最近</option>
            </select>
          </div>
        </div>

        <!-- Day Cards -->
        <div class="space-y-4">
          <article
            v-for="(day, idx) in currentDays"
            :key="`${selectedRouteId}-${selectedDays}-${day.dayNumber}`"
            class="rounded-2xl p-4 sm:p-5 border space-y-4 transition-colors"
            :style="{
              background: selectedDayNumber === day.dayNumber ? 'var(--glass-bg-hover)' : 'var(--btn-glass-bg)',
              borderColor: selectedDayNumber === day.dayNumber ? DAY_COLORS[idx % DAY_COLORS.length] : 'var(--border)'
            }"
          >
            <!-- Day Header -->
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2 text-xs" style="color: var(--text-muted);">
                  <span
                    class="px-2 py-0.5 rounded-full text-slate-900 font-semibold num-tabular"
                    :style="{ background: DAY_COLORS[idx % DAY_COLORS.length] }"
                  >
                    D{{ day.dayNumber }}
                  </span>
                  <span class="num-tabular">{{ computedDates[idx]?.display }} {{ computedDates[idx]?.weekday }}</span>
                  <span
                    v-if="computedDates[idx]?.yearChanged"
                    class="px-1.5 py-0.5 rounded text-[10px] border"
                    style="border-color: var(--accent); color: var(--accent);"
                  >
                    跨年
                  </span>
                  <span
                    v-else-if="computedDates[idx]?.monthChanged"
                    class="px-1.5 py-0.5 rounded text-[10px] border"
                    style="border-color: var(--accent); color: var(--accent);"
                  >
                    跨月
                  </span>
                  <span class="num-tabular">
                    {{ day.distanceKm === 0 ? '休整日' : `${day.distanceKm} km · 爬升约 ${day.elevationGainM} m` }}
                  </span>
                </div>
                <h3 class="text-base sm:text-lg font-semibold">{{ day.title }}</h3>
                <div class="text-xs" style="color: var(--text-muted);">
                  {{ day.fromName }} → {{ day.toName }}
                  <span v-if="day.highlights.length > 0"> · 亮点：{{ day.highlights.join(' / ') }}</span>
                </div>
              </div>

              <div class="flex flex-wrap gap-2 flex-shrink-0">
                <button
                  type="button"
                  class="btn-outline !py-1.5 !px-3 !text-xs min-h-[36px]"
                  @click="focusDayOnMap(day.dayNumber)"
                >
                  地图高亮
                </button>
                <a
                  v-if="day.distanceKm > 0"
                  :href="getDayAmapRideUrl(day)"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-solid !py-1.5 !px-3 !text-xs min-h-[36px]"
                >
                  <Icon name="arrow-up-right" size="xs" />
                  <span>高德骑行</span>
                </a>
              </div>
            </div>

            <!-- Alerts -->
            <div v-if="day.splitAdvice || day.inlandDetourReason || day.supplyWarning" class="space-y-1.5 text-xs">
              <div
                v-if="day.splitAdvice"
                class="rounded-xl px-3 py-2 border"
                style="border-color: rgba(251, 113, 133, 0.36); background: rgba(251, 113, 133, 0.08);"
              >
                <strong>拆分建议：</strong>{{ day.splitAdvice }}
              </div>
              <div
                v-if="day.inlandDetourReason"
                class="rounded-xl px-3 py-2 border"
                style="border-color: rgba(251, 191, 36, 0.34); background: rgba(251, 191, 36, 0.08);"
              >
                <strong>内陆借道说明：</strong>{{ day.inlandDetourReason }}
              </div>
              <div
                v-if="day.supplyWarning"
                class="rounded-xl px-3 py-2 border"
                style="border-color: rgba(248, 113, 113, 0.36); background: rgba(248, 113, 113, 0.08);"
              >
                <strong>无补给预警：</strong>{{ day.supplyWarning }}
              </div>
            </div>

            <!-- Night Stays Grid -->
            <div v-if="HAINAN_STAYS[day.stayStopId]" class="space-y-2 pt-2 border-t" style="border-color: var(--border);">
              <div class="flex flex-wrap items-center justify-between gap-2 text-xs" style="color: var(--text-muted);">
                <span>
                  晚间住宿：<strong>{{ HAINAN_STAYS[day.stayStopId].cityName }}</strong>（{{ HAINAN_STAYS[day.stayStopId].areaNote }}）
                </span>
                <span class="num-tabular">
                  当前计入预算：¥{{ getSelectedStayPrice(day.dayNumber, day.stayStopId) }}
                </span>
              </div>

              <div
                v-if="getFilteredStays(day.stayStopId).length === 0"
                class="text-xs py-3 px-3 rounded-xl border"
                style="border-color: var(--border); color: var(--text-muted);"
              >
                该晚暂无同时满足当前筛选条件（{{ onlyLaundry ? '有洗衣房' : '' }}{{ onlyLaundry && onlyDoubleAround150 ? ' + ' : '' }}{{ onlyDoubleAround150 ? '双人房150左右' : '' }}）的公开核实房源。乡镇小旅社常需手洗，可关闭筛选查看全部选项。
              </div>

              <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div
                  v-for="stay in getFilteredStays(day.stayStopId)"
                  :key="stay.id"
                  class="rounded-xl p-3.5 border flex flex-col justify-between gap-3 cursor-pointer transition-all"
                  :style="
                    selectedStaysByDay[day.dayNumber] === stay.id
                      ? {
                          background: 'var(--glass-bg-strong)',
                          borderColor: 'var(--accent)',
                          boxShadow: '0 0 0 1px var(--accent)'
                        }
                      : {
                          background: 'transparent',
                          borderColor: 'var(--border)'
                        }
                  "
                  @click="selectedStaysByDay[day.dayNumber] = stay.id"
                >
                  <div class="space-y-1.5">
                    <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span
                        class="px-1.5 py-0.5 rounded border"
                        style="border-color: var(--border-strong); color: var(--text-secondary);"
                      >
                        {{ stay.tier }}
                      </span>
                      <span
                        v-if="stay.recommendedLaundry150"
                        class="px-1.5 py-0.5 rounded font-medium text-slate-900"
                        style="background: #34d399;"
                      >
                        推荐·有洗衣房
                      </span>
                      <span
                        v-else-if="stay.hasLaundry"
                        class="px-1.5 py-0.5 rounded border"
                        style="border-color: rgba(52, 211, 153, 0.45); color: #34d399;"
                      >
                        有洗衣设施
                      </span>
                      <span
                        v-else
                        class="px-1.5 py-0.5 rounded border"
                        style="border-color: var(--border); color: var(--text-muted);"
                      >
                        洗衣未查到
                      </span>
                    </div>

                    <div class="text-sm font-medium leading-snug" style="color: var(--text-primary);">
                      {{ stay.name }}
                    </div>

                    <div class="text-xs leading-relaxed space-y-0.5" style="color: var(--text-muted);">
                      <div>{{ stay.distanceText }}</div>
                      <div>洗衣：{{ stay.laundryInfo }}</div>
                      <div>电话：{{ stay.phone }}</div>
                      <div>停放：{{ stay.bikeStorage }}</div>
                    </div>
                  </div>

                  <div class="pt-2 border-t flex items-end justify-between gap-2" style="border-color: var(--border);">
                    <div>
                      <div class="num-tabular text-base font-semibold" style="color: var(--text-primary);">
                        ¥{{ roomType === 'double' ? stay.doublePrice : stay.singlePrice }}
                        <span class="text-[11px] font-normal" style="color: var(--text-muted);">
                          /{{ roomType === 'double' ? '双人间' : '单人间' }}
                        </span>
                      </div>
                      <div class="text-[10px]" style="color: var(--text-muted);">
                        {{ roomType === 'double' ? `单间约 ¥${stay.singlePrice}` : `双间约 ¥${stay.doublePrice}` }} · 参考价
                      </div>
                    </div>

                    <button
                      type="button"
                      class="px-2.5 py-1.5 rounded-full text-[11px] border cursor-pointer flex-shrink-0 min-h-[32px]"
                      style="background: var(--btn-glass-bg); border-color: var(--border-strong); color: var(--text-primary);"
                      @click.stop="openHotelMiniMap(stay)"
                    >
                      地图与周边
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <!-- 3. Rental & Resupply Section -->
      <section id="rental-section" class="liquid-glass glass-section space-y-6 scroll-mt-24">
        <div>
          <div class="section-label">装备与补水保障</div>
          <h2 class="section-title">租车估算与沿途补给</h2>
        </div>

        <!-- Rental Cost Estimator -->
        <div
          class="rounded-2xl p-4 sm:p-5 border space-y-4"
          style="background: var(--btn-glass-bg); border-color: var(--border-strong);"
        >
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 class="text-base font-semibold">租车费用估算（自动计入总预算）</h3>
            <div class="num-tabular text-lg font-semibold" style="color: var(--text-primary);">
              ¥{{ rentalTotal }}
              <span class="text-xs font-normal" style="color: var(--text-muted);">/ 辆（{{ selectedDays }} 天）</span>
            </div>
          </div>

          <div class="flex flex-wrap gap-2">
            <button
              v-for="preset in RENTAL_PRESETS"
              :key="preset.id"
              type="button"
              class="min-h-[38px] px-3.5 py-1.5 rounded-full border text-xs cursor-pointer transition-colors"
              :style="
                selectedRentalPresetId === preset.id
                  ? { background: 'var(--btn-solid-bg)', color: 'var(--btn-solid-text)', borderColor: 'transparent', fontWeight: 500 }
                  : { background: 'transparent', color: 'var(--text-secondary)', borderColor: 'var(--border)' }
              "
              @click="selectedRentalPresetId = preset.id"
            >
              {{ preset.label }}
            </button>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3 text-xs" style="color: var(--text-muted);">
            <span>{{ currentRentalPreset.note }}</span>
            <label class="inline-flex items-center gap-2 cursor-pointer" style="color: var(--text-primary);">
              <input v-model="includeOneWayFee" type="checkbox" class="accent-sky-400 w-4 h-4" />
              <span>含异地还车参考费（+¥{{ currentRentalPreset.oneWayFeeRef }}，海口租三亚还）</span>
            </label>
          </div>
        </div>

        <!-- Rental Shops Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            v-for="shop in RENTAL_SHOPS"
            :key="shop.id"
            class="rounded-2xl p-4 border space-y-2"
            style="background: var(--btn-glass-bg); border-color: var(--border);"
          >
            <div class="flex items-start justify-between gap-2">
              <h3 class="text-sm sm:text-base font-semibold">{{ shop.name }}</h3>
              <span class="text-[11px] flex-shrink-0" style="color: var(--text-muted);">{{ shop.area }}</span>
            </div>
            <div class="text-xs leading-relaxed space-y-1" style="color: var(--text-secondary);">
              <div><strong>参考价：</strong>{{ shop.priceSummary }}</div>
              <div><strong>异地还车：</strong>{{ shop.oneWayReturn }}</div>
              <div><strong>随车装备：</strong>{{ shop.includedGear }}</div>
              <div><strong>押金：</strong>{{ shop.deposit }}</div>
              <div><strong>地址：</strong>{{ shop.address }}</div>
              <div><strong>电话：</strong>{{ shop.phone }}</div>
            </div>
            <div class="text-[11px] pt-1" style="color: var(--text-muted);">{{ shop.sourceNote }}</div>
          </div>
        </div>

        <!-- No Supply Gap Warnings -->
        <div class="space-y-3 pt-4 border-t" style="border-color: var(--border);">
          <h3 class="text-base font-semibold">无补给空白段预警</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            <div
              v-for="zone in NO_SUPPLY_ZONES"
              :key="zone.id"
              class="rounded-xl p-3.5 border space-y-1.5 text-xs"
              style="border-color: rgba(248, 113, 113, 0.36); background: rgba(248, 113, 113, 0.08);"
            >
              <div class="flex items-center justify-between gap-2 font-semibold">
                <span>{{ zone.segment }}</span>
                <span class="num-tabular flex-shrink-0">~{{ zone.approxKm }}km</span>
              </div>
              <div><strong>补水建议：</strong>{{ zone.waterAdvice }}</div>
              <div class="opacity-85">{{ zone.note }}</div>
            </div>
          </div>
        </div>

        <!-- Key Supply Points Table/Grid -->
        <div class="space-y-3 pt-4 border-t" style="border-color: var(--border);">
          <h3 class="text-base font-semibold">沿线核心补给与修车节点（{{ SUPPLY_POINTS.length }} 处）</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
            <div
              v-for="sp in SUPPLY_POINTS"
              :key="sp.id"
              class="rounded-xl px-3 py-2.5 border flex flex-col justify-between gap-1.5"
              style="background: var(--btn-glass-bg); border-color: var(--border);"
            >
              <div class="flex items-start justify-between gap-2">
                <div class="font-medium" style="color: var(--text-primary);">{{ sp.name }}</div>
                <span
                  class="px-1.5 py-0.5 rounded text-[10px] flex-shrink-0"
                  :style="
                    sp.type === '无补给预警'
                      ? { background: 'rgba(239,68,68,0.2)', color: '#f87171' }
                      : sp.type === '车店维修'
                        ? { background: 'rgba(245,158,11,0.2)', color: '#fbbf24' }
                        : { background: 'rgba(16,185,129,0.18)', color: '#34d399' }
                  "
                >
                  {{ sp.type }}
                </span>
              </div>
              <div style="color: var(--text-muted);">{{ sp.note }}</div>
              <button
                type="button"
                class="text-link !text-[11px] self-start mt-0.5"
                @click="locateOnMainMap(sp.lat, sp.lng, sp.name)"
              >
                在地图定位 →
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Photo Spots (41) Section -->
      <section id="photos-section" class="liquid-glass glass-section space-y-6 scroll-mt-24">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div class="section-label">机位与构图手册</div>
            <h2 class="section-title">沿途打卡拍照点（{{ HAINAN_PHOTO_SPOTS.length }} 个）</h2>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <input
              v-model="photoQuery"
              type="search"
              placeholder="搜索景点、城市或关键词..."
              class="field-input !py-1.5 !px-3.5 !rounded-full !text-xs w-full sm:!w-56 min-h-[38px]"
            />
          </div>
        </div>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="reg in photoRegions"
            :key="reg"
            type="button"
            class="min-h-[36px] px-3.5 py-1 rounded-full border text-xs cursor-pointer transition-colors"
            :style="
              activePhotoRegion === reg
                ? { background: 'var(--btn-solid-bg)', color: 'var(--btn-solid-text)', borderColor: 'transparent', fontWeight: 500 }
                : { background: 'var(--btn-glass-bg)', color: 'var(--text-secondary)', borderColor: 'var(--border)' }
            "
            @click="activePhotoRegion = reg"
          >
            {{ reg }}
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <article
            v-for="spot in filteredPhotoSpots"
            :key="spot.id"
            class="rounded-2xl p-4 border flex flex-col justify-between gap-3"
            style="background: var(--btn-glass-bg); border-color: var(--border);"
          >
            <div class="space-y-2">
              <div class="flex items-center justify-between gap-2 text-[11px]" style="color: var(--text-muted);">
                <span class="num-tabular">#{{ spot.id }} · {{ spot.region }} · {{ spot.city }}</span>
                <span>{{ spot.focalLength }}</span>
              </div>
              <h3 class="text-sm sm:text-base font-semibold leading-snug">{{ spot.name }}</h3>
              <dl class="text-xs leading-relaxed space-y-1 m-0" style="color: var(--text-secondary);">
                <div><dt class="inline font-medium" style="color: var(--text-primary);">站位：</dt><dd class="inline m-0">{{ spot.stance }}</dd></div>
                <div><dt class="inline font-medium" style="color: var(--text-primary);">高度：</dt><dd class="inline m-0">{{ spot.phoneHeight }}</dd></div>
                <div><dt class="inline font-medium" style="color: var(--text-primary);">构图：</dt><dd class="inline m-0">{{ spot.composition }}</dd></div>
                <div><dt class="inline font-medium" style="color: var(--text-primary);">时间：</dt><dd class="inline m-0">{{ spot.bestTime }}</dd></div>
                <div><dt class="inline font-medium text-rose-400">避坑：</dt><dd class="inline m-0">{{ spot.pitfall }}</dd></div>
              </dl>
            </div>

            <div class="flex items-center justify-between gap-2 pt-2 border-t" style="border-color: var(--border);">
              <button
                type="button"
                class="text-link !text-xs"
                @click="locateOnMainMap(spot.lat, spot.lng, spot.name)"
              >
                地图定位 →
              </button>
              <a
                :href="buildAmapMarkerUrl(spot.lng, spot.lat, spot.name)"
                target="_blank"
                rel="noopener noreferrer"
                class="text-link !text-xs"
              >
                高德打开
              </a>
            </div>
          </article>
        </div>
      </section>

      <!-- 5. Pitfalls, Data Authenticity & Roadmap -->
      <section id="tips-section" class="liquid-glass glass-section space-y-6 scroll-mt-24">
        <div>
          <div class="section-label">安全与说明</div>
          <h2 class="section-title">避坑提示与数据声明</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            v-for="tip in SAFETY_PITFALLS"
            :key="tip.id"
            class="rounded-2xl p-4 border space-y-2 text-xs leading-relaxed"
            style="background: var(--btn-glass-bg); border-color: var(--border);"
          >
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-sm font-semibold">{{ tip.title }}</h3>
              <span
                class="px-2 py-0.5 rounded-full text-[10px] flex-shrink-0"
                :style="
                  tip.level === '高危'
                    ? { background: 'rgba(239,68,68,0.2)', color: '#f87171' }
                    : tip.level === '注意'
                      ? { background: 'rgba(251,191,36,0.2)', color: '#fbbf24' }
                      : { background: 'rgba(56,189,248,0.18)', color: '#38bdf8' }
                "
              >
                {{ tip.level }}
              </span>
            </div>
            <p class="m-0 text-xs leading-relaxed" style="color: var(--text-secondary);">{{ tip.detail }}</p>
          </div>
        </div>

        <div
          class="rounded-2xl p-4 sm:p-5 border space-y-2 text-xs leading-relaxed"
          style="background: var(--btn-glass-bg); border-color: var(--border-strong); color: var(--text-secondary);"
        >
          <div class="font-semibold" style="color: var(--text-primary);">数据真实性与核心版说明</div>
          <ul class="m-0 pl-4 space-y-1">
            <li>官方主线里程：海南环岛旅游公路主线 988 km（含各节点与起讫点接驳约 989 km）；环热带雨林国家公园旅游公路主线约 466 km。</li>
            <li>路线几何：地图描线通过公开 OSM 路网（OSRM API）按沿海关键航点生成，<strong>并非个人实测 GPS 轨迹</strong>，实地施工或封闭请以现场交警及高德骑行导航为准。</li>
            <li>住宿与租车：价格区间、洗衣房状态及驿站电话整理自公开游记与官方信息（参考价随淡旺季/春节/发射日剧烈浮动）；凡未能从公开来源确认的电话或洗衣设施均已如实标注「未查到·电话问」。</li>
            <li>关于骑友论坛：找骑友 / 打卡晒图 / 问答需要独立账号鉴权、数据库、对象存储与内容审核能力，本核心版不提供假论坛，后续将视需要单独立项。</li>
          </ul>
        </div>
      </section>
    </div>

    <!-- Lazy-Loaded Hotel Mini-Map Modal (Only 1 instance rendered on demand) -->
    <Teleport to="body">
      <transition name="modal-fade">
        <div
          v-if="activeHotelForMap"
          class="modal-backdrop"
          role="dialog"
          aria-modal="true"
          :aria-label="`${activeHotelForMap.name} 位置与周边`"
          @click.self="activeHotelForMap = null"
        >
          <div class="modal-card max-w-2xl max-h-[90vh] overflow-y-auto p-5 sm:p-7 space-y-4">
            <button
              type="button"
              class="modal-close-btn"
              aria-label="关闭小地图"
              @click="activeHotelForMap = null"
            >
              <Icon name="x" size="sm" />
            </button>
            <div class="pr-10 space-y-1">
              <div class="text-xs" style="color: var(--text-muted);">{{ activeHotelForMap.tier }} · {{ activeHotelForMap.distanceText }}</div>
              <h3 class="font-serif-display text-xl font-semibold">{{ activeHotelForMap.name }}</h3>
              <div class="text-xs" style="color: var(--text-muted);">
                洗衣：{{ activeHotelForMap.laundryInfo }} · 电话：{{ activeHotelForMap.phone }}
              </div>
            </div>
            <HotelMiniMap :hotel="activeHotelForMap" />
          </div>
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import {
  DAY_COLORS,
  HAINAN_ROUTES,
  SAFETY_PITFALLS,
  type RouteDay
} from '../data/hainanRoutes'
import {
  getDefaultStayId,
  HAINAN_STAYS,
  type StayOption
} from '../data/hainanStays'
import {
  NO_SUPPLY_ZONES,
  RENTAL_PRESETS,
  RENTAL_SHOPS,
  SUPPLY_POINTS
} from '../data/hainanRentalsAndSupplies'
import { HAINAN_PHOTO_SPOTS, type PhotoRegion } from '../data/hainanPhotoSpots'
import {
  addDaysToIsoDate,
  buildAmapMarkerUrl,
  buildAmapNoHighwayUrl,
  buildAmapRideUrl,
  getTomorrowIsoDate
} from '../utils/coordTransform'
import HainanRouteMap from '../components/hainan/HainanRouteMap.vue'
import HotelMiniMap from '../components/hainan/HotelMiniMap.vue'
import Icon from '../components/Icon.vue'
import { useModalEffects } from '../composables/useModalEffects'

const pageSections = [
  { id: 'map-section', label: '路线地图' },
  { id: 'stays-section', label: '逐日与住宿' },
  { id: 'rental-section', label: '租车与补给' },
  { id: 'photos-section', label: `打卡拍照点 (${HAINAN_PHOTO_SPOTS.length})` },
  { id: 'tips-section', label: '避坑与说明' }
]

const selectedRouteId = ref<string>('west-to-east')
const selectedDays = ref<number>(10)
const selectedDayNumber = ref<number | null>(null)
const startDate = ref<string>(getTomorrowIsoDate())

const routeMapRef = ref<InstanceType<typeof HainanRouteMap> | null>(null)

const currentRoute = computed(
  () => HAINAN_ROUTES.find((r) => r.id === selectedRouteId.value) ?? HAINAN_ROUTES[0]
)

const currentPlan = computed(() => {
  const plans = currentRoute.value.plans
  return plans[selectedDays.value] ?? plans[currentRoute.value.defaultDays] ?? Object.values(plans)[0]
})

const currentDays = computed<RouteDay[]>(() => currentPlan.value.items)

const totalPlanDistance = computed(() =>
  currentDays.value.reduce((sum, d) => sum + d.distanceKm, 0)
)

const totalElevationGain = computed(() =>
  currentDays.value.reduce((sum, d) => sum + d.elevationGainM, 0)
)

// Quick cross-month & cross-year date presets
const datePresets = computed(() => {
  const now = new Date()
  const y = now.getFullYear()
  const nextMonthFirst = new Date(y, now.getMonth() + 1, 1)
  const nmIso = `${nextMonthFirst.getFullYear()}-${String(nextMonthFirst.getMonth() + 1).padStart(2, '0')}-01`
  const crossYearIso = `${y}-12-28`
  return [
    { label: '明天', value: getTomorrowIsoDate() },
    { label: '下月初', value: nmIso },
    { label: '跨年12/28', value: crossYearIso },
    { label: '2027-01-13', value: '2027-01-13' }
  ]
})

const computedDates = computed(() =>
  currentDays.value.map((_, idx) => addDaysToIsoDate(startDate.value, idx))
)

const tripDateSpan = computed(() => {
  const list = computedDates.value
  if (list.length === 0) return { start: startDate.value, end: startDate.value, crossMonth: false, crossYear: false }
  const first = list[0]
  const last = list[list.length - 1]
  return {
    start: first.display,
    end: last.display,
    crossMonth: first.iso.slice(0, 7) !== last.iso.slice(0, 7),
    crossYear: first.iso.slice(0, 4) !== last.iso.slice(0, 4)
  }
})

// Accommodation state
const roomType = ref<'double' | 'single'>('double')
const onlyLaundry = ref(false)
const onlyDoubleAround150 = ref(false)
const staySort = ref<'recommended' | 'price-asc' | 'price-desc' | 'distance'>('recommended')
const selectedStaysByDay = reactive<Record<number, string>>({})

const initDefaultStays = () => {
  for (const k of Object.keys(selectedStaysByDay)) {
    delete selectedStaysByDay[Number(k)]
  }
  for (const day of currentDays.value) {
    selectedStaysByDay[day.dayNumber] = getDefaultStayId(day.stayStopId)
  }
}

initDefaultStays()

watch([selectedRouteId, selectedDays], () => {
  selectedDayNumber.value = null
  initDefaultStays()
})

const selectRoute = (id: string) => {
  selectedRouteId.value = id
  const r = HAINAN_ROUTES.find((item) => item.id === id)
  if (r) {
    selectedDays.value = r.defaultDays
  }
}

const selectDays = (d: number) => {
  selectedDays.value = d
}

const handleSelectDay = (dayNumber: number) => {
  selectedDayNumber.value = selectedDayNumber.value === dayNumber ? null : dayNumber
}

const resetMapView = () => {
  selectedDayNumber.value = null
  routeMapRef.value?.fitAllRoutes()
}

const focusDayOnMap = (dayNumber: number) => {
  selectedDayNumber.value = dayNumber
  document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const locateOnMainMap = (lat: number, lng: number, label: string) => {
  document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  setTimeout(() => {
    routeMapRef.value?.focusCoordinate(lat, lng, label)
  }, 300)
}

const activeDayObj = computed(() =>
  selectedDayNumber.value === null
    ? null
    : currentDays.value.find((d) => d.dayNumber === selectedDayNumber.value) ?? null
)

const activeDayDate = computed(() => {
  if (!activeDayObj.value) return null
  const idx = currentDays.value.findIndex((d) => d.dayNumber === activeDayObj.value?.dayNumber)
  return idx >= 0 ? computedDates.value[idx] : null
})

const getDayAmapRideUrl = (day: RouteDay) =>
  buildAmapRideUrl(day.fromCoord, day.toCoord, day.viaCoord)

const getDayAmapNoHighwayUrl = (day: RouteDay) =>
  buildAmapNoHighwayUrl(day.fromCoord, day.toCoord, day.viaCoord)

const getFilteredStays = (stopId: string): StayOption[] => {
  const stop = HAINAN_STAYS[stopId]
  if (!stop) return []
  let list = [...stop.options]
  if (onlyLaundry.value) {
    list = list.filter((o) => o.hasLaundry)
  }
  if (onlyDoubleAround150.value) {
    list = list.filter((o) => o.doublePrice >= 120 && o.doublePrice <= 180)
  }
  if (staySort.value === 'recommended') {
    list.sort((a, b) => {
      const scoreA = (a.recommendedLaundry150 ? 4 : 0) + (a.hasLaundry ? 2 : 0) + (a.tier === '经济' ? 1 : 0)
      const scoreB = (b.recommendedLaundry150 ? 4 : 0) + (b.hasLaundry ? 2 : 0) + (b.tier === '经济' ? 1 : 0)
      if (scoreB !== scoreA) return scoreB - scoreA
      return a.doublePrice - b.doublePrice
    })
  } else if (staySort.value === 'price-asc') {
    list.sort((a, b) => (roomType.value === 'double' ? a.doublePrice - b.doublePrice : a.singlePrice - b.singlePrice))
  } else if (staySort.value === 'price-desc') {
    list.sort((a, b) => (roomType.value === 'double' ? b.doublePrice - a.doublePrice : b.singlePrice - a.singlePrice))
  } else if (staySort.value === 'distance') {
    list.sort((a, b) => a.distanceToRouteKm - b.distanceToRouteKm)
  }
  return list
}

const getSelectedStayPrice = (dayNumber: number, stopId: string): number => {
  const stop = HAINAN_STAYS[stopId]
  if (!stop) return 0
  const chosenId = selectedStaysByDay[dayNumber] ?? getDefaultStayId(stopId)
  const stay = stop.options.find((o) => o.id === chosenId) ?? stop.options[0]
  if (!stay) return 0
  return roomType.value === 'double' ? stay.doublePrice : stay.singlePrice
}

const accommodationTotal = computed(() =>
  currentDays.value.reduce((sum, day) => sum + getSelectedStayPrice(day.dayNumber, day.stayStopId), 0)
)

// Rental estimator
const selectedRentalPresetId = ref('mtb-27')
const includeOneWayFee = ref(false)

const currentRentalPreset = computed(
  () => RENTAL_PRESETS.find((p) => p.id === selectedRentalPresetId.value) ?? RENTAL_PRESETS[1]
)

const rentalTotal = computed(() => {
  const preset = currentRentalPreset.value
  if (preset.id === 'own') return 0
  const base =
    selectedDays.value === 10
      ? preset.tenDayRefPrice
      : Math.round(preset.dailyRate * selectedDays.value * (selectedDays.value >= 8 ? 0.94 : 1))
  return base + (includeOneWayFee.value ? preset.oneWayFeeRef : 0)
})

const grandTotalBudget = computed(() => accommodationTotal.value + rentalTotal.value)

// Photo spots filter
const photoRegions: ('全部' | PhotoRegion)[] = ['全部', '西线', '西南线', '东线', '东北线', '中线雨林']
const activePhotoRegion = ref<'全部' | PhotoRegion>('全部')
const photoQuery = ref('')

const filteredPhotoSpots = computed(() => {
  const q = photoQuery.value.trim().toLowerCase()
  return HAINAN_PHOTO_SPOTS.filter((s) => {
    if (activePhotoRegion.value !== '全部' && s.region !== activePhotoRegion.value) return false
    if (!q) return true
    return (
      s.name.toLowerCase().includes(q) ||
      s.city.toLowerCase().includes(q) ||
      s.region.toLowerCase().includes(q) ||
      s.composition.toLowerCase().includes(q)
    )
  })
})

// Hotel Mini-Map Modal (lazy mount on demand)
const activeHotelForMap = ref<StayOption | null>(null)
const miniMapModalOpen = computed(() => activeHotelForMap.value !== null)

const openHotelMiniMap = (stay: StayOption) => {
  activeHotelForMap.value = stay
}

useModalEffects(miniMapModalOpen, () => {
  activeHotelForMap.value = null
})
</script>

<style scoped>
select.field-input option {
  background-color: var(--bg);
  color: var(--text-primary);
}
</style>
