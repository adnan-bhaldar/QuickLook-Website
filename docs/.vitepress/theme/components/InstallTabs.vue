<template>
  <div class="install-wrap">
    <div class="tab-bar" ref="bar">
      <!-- The blue pill that slides under the active tab -->
      <span class="tab-thumb" :class="{ ready }" :style="thumb" aria-hidden="true"></span>
      <button v-for="t in tabs" :key="t.id" @click="active = t.id" class="tab-btn" :class="{ active: active === t.id }">
        {{ t.label }}
      </button>
    </div>

    <!-- Only one panel exists at a time; the old one fades out, then the new one fades in -->
    <Transition name="panel" mode="out-in">
      <!-- Store -->
      <div v-if="active === 'store'" class="ql-card tab-panel">
        <div class="panel-head">
          <div class="panel-icon ql-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none"
              stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </div>
          <div>
            <h3 class="panel-title">Microsoft Store</h3>
            <p class="panel-sub">Recommended — auto-updates included</p>
          </div>
        </div>
        <ol class="steps">
          <li v-for="(s, i) in storeSteps" :key="i">
            <span class="step-n">{{ i + 1 }}</span>
            <div>
              <strong>{{ s.t }}</strong><br /><span v-html="s.d" />
            </div>
          </li>
        </ol>
        <a href="https://www.microsoft.com/store/apps/9nv4bs3l1h4s" target="_blank" class="cta-link ql-pri">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
          Open in Microsoft Store
        </a>
      </div>

      <!-- GitHub -->
      <div v-else-if="active === 'github'" class="ql-card tab-panel">
        <div class="panel-head">
          <div class="panel-icon ql-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none"
              stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path
                d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
          </div>
          <div>
            <h3 class="panel-title">GitHub Release</h3>
            <p class="panel-sub">
              Direct download —
              <span v-if="release">latest {{ release.tag }}</span>
              <span v-else>portable option available</span>
            </p>
          </div>
        </div>
        <ol class="steps">
          <li v-for="(s, i) in ghSteps" :key="i">
            <span class="step-n">{{ i + 1 }}</span>
            <div>
              <strong>{{ s.t }}</strong><br /><span v-html="s.d" />
            </div>
          </li>
        </ol>
        <button @click="handleDownload" :disabled="downloading || loading || downloadState === 'started'"
          class="cta-link ql-pri">
          <svg v-if="!downloading && !loading" xmlns="http://www.w3.org/2000/svg" width="18" height="18"
            viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
            stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="spin">
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
          {{
            downloading || loading
              ? "Fetching latest..."
              : downloadState === 'started'
                ? "Download started"
                : release
                  ? `Download ${release.tag}`
                  : "Download from GitHub"
          }}
        </button>
      </div>

      <!-- CLI -->
      <div v-else-if="active === 'cli'" class="ql-card tab-panel">
        <div class="panel-head">
          <div class="panel-icon ql-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none"
              stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="4 17 10 11 4 5" />
              <line x1="12" y1="19" x2="20" y2="19" />
            </svg>
          </div>
          <div>
            <h3 class="panel-title">Package Managers</h3>
            <p class="panel-sub">For CLI power users</p>
          </div>
        </div>
        <div class="pm-list">
          <div v-for="pm in pms" :key="pm.n" class="pm-block">
            <p class="pm-name">{{ pm.n }}</p>
            <div class="code-wrap">
              <pre><span v-for="(line, i) in pm.code.split('\n')" :key="i" class="ln"><span class="ps">$</span><b>{{ line.split(' ')[0] }}</b> {{ line.slice(line.indexOf(' ') + 1) }}</span></pre>
              <button @click="copy(pm.code, pm.n)" class="copy-btn" :class="{ done: copied === pm.n }"
                :aria-label="`Copy ${pm.n} command`">
                <!-- The two icons sit in the same spot and cross-fade, so the button never changes size -->
                <span class="ic ic-copy">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="9" y="9" width="13" height="13" rx="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                </span>
                <span class="ic ic-tick">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span class="lbl"><span class="l-copy">Copy</span><span class="l-done">Copied</span></span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Toast -->
    <Transition name="toast">
      <div v-if="toastMsg" class="toast">
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#22c55e"
          stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
        {{ toastMsg }}
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRelease } from '../composables/useRelease'
import { ghSteps, pms, storeSteps, tabs } from '../data/install'

const { release, loading, downloadState, fetchRelease, downloadLatest } = useRelease()

// The button spins while the file is being looked up and stops as soon as the download starts
const downloading = computed(() => downloadState.value === 'preparing')
const active = ref('store') // which tab is open
const copied = ref('') // name of the package manager whose command was just copied
const toastMsg = ref('')

function handleDownload() {
  downloadLatest()
}

// Sliding pill: measure the active button and move one shared highlight to it.
// Animating transform/width (instead of colouring each button) is what makes the switch glide.
const bar = ref<HTMLElement | null>(null)
const thumb = ref({ width: '0px', transform: 'translateX(0)' })
const ready = ref(false) // stays false for the first paint so the pill doesn't fly in from the left

function moveThumb() {
  const el = bar.value?.querySelector<HTMLElement>('.tab-btn.active')
  if (el) thumb.value = { width: `${el.offsetWidth}px`, transform: `translateX(${el.offsetLeft}px)` }
}

watch(active, async () => { await nextTick(); moveThumb() })

onMounted(() => {
  fetchRelease()
  moveThumb()
  requestAnimationFrame(() => (ready.value = true))
  window.addEventListener('resize', moveThumb)
  document.fonts?.ready.then(moveThumb) // text width can change once the web font loads
})
onBeforeUnmount(() => window.removeEventListener('resize', moveThumb))

// Copies a command and shows a small "copied" message for a couple of seconds
let timer: ReturnType<typeof setTimeout>
function copy(code: string, name: string) {
  navigator.clipboard.writeText(code)
  copied.value = name
  toastMsg.value = `${name} copied!`
  clearTimeout(timer)
  timer = setTimeout(() => {
    copied.value = ''
    toastMsg.value = ''
  }, 2200)
}
</script>

<style scoped>
.install-wrap {
  margin: 1.25rem 0;
}

.tab-bar {
  position: relative;
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 5px;
  border-radius: 24px;
  background: var(--ql-chip);
  box-shadow: inset 0 0 0 1px var(--ql-line);
  margin-bottom: 14px;
}

/* On phones the tabs stay on one line and scroll sideways instead of wrapping */
@media (max-width: 640px) {
  .tab-bar {
    display: flex;
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .tab-bar::-webkit-scrollbar {
    display: none;
  }

  .tab-bar .tab-btn {
    white-space: nowrap;
    flex-shrink: 0;
    padding: 7px 13px;
    font-size: 13px;
  }
}

.tab-btn {
  position: relative;
  z-index: 1;
  padding: 7px 18px;
  border-radius: 99px;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: color 0.3s var(--ql-ease);
}

.tab-btn.active {
  color: #fff;
}

.tab-thumb {
  position: absolute;
  z-index: 0;
  top: 5px;
  bottom: 5px;
  left: 0;
  border-radius: 99px;
  background: #0063af;
  box-shadow: 0 4px 14px -4px rgba(0, 99, 175, 0.7);
}

.tab-thumb.ready {
  transition: transform 0.45s cubic-bezier(0.34, 1.2, 0.5, 1), width 0.45s var(--ql-ease);
}

@media (prefers-reduced-motion: reduce) {
  .tab-thumb.ready {
    transition: none;
  }
}

.tab-panel {
  padding: 28px;
}

.panel-enter-active {
  transition: opacity 0.28s var(--ql-ease), transform 0.28s var(--ql-ease);
}

.panel-leave-active {
  transition: opacity 0.14s ease, transform 0.14s ease;
}

.panel-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.panel-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

.panel-head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 22px;
}

.panel-icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
}

.vp-doc .panel-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}

.vp-doc .panel-sub {
  font-size: 13px;
  margin: 0;
  color: var(--vp-c-text-3);
  line-height: 1.5;
}

.vp-doc .steps {
  list-style: none;
  padding: 0;
  margin: 0 0 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.vp-doc .steps li {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  font-size: 14.5px;
  line-height: 1.6;
  margin: 0;
}

.step-n {
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  border-radius: 10px;
  display: grid;
  place-items: center;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
  font-size: 13px;
}

.cta-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 24px;
  border-radius: 99px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.25s var(--ql-ease);
}

.vp-doc a.cta-link:hover {
  text-decoration: none;
}

.cta-link:hover {
  transform: translateY(-2px);
}

.cta-link:disabled {
  opacity: 0.75;
  cursor: wait;
  transform: none;
}

.pm-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.vp-doc .pm-name {
  font-size: 13px;
  margin: 0 0 6px;
}

.code-wrap {
  position: relative;
  border-radius: 14px;
  padding: 15px 108px 15px 18px;
  background: #eef3fa;
  color: #1b2b44;
  box-shadow: inset 0 0 0 1px rgba(0, 60, 130, 0.12);
  transition: box-shadow 0.25s var(--ql-ease), background-color 0.25s var(--ql-ease);
}

.code-wrap:hover {
  box-shadow: inset 0 0 0 1px rgba(0, 99, 175, 0.45), 0 6px 22px -10px rgba(0, 99, 175, 0.5);
}

html.dark .code-wrap {
  background: #0a1424;
  color: #cfe3f7;
  box-shadow: inset 0 0 0 1px rgba(160, 190, 235, 0.14);
}

html.dark .code-wrap:hover {
  box-shadow: inset 0 0 0 1px rgba(90, 160, 255, 0.45), 0 6px 22px -10px rgba(40, 120, 255, 0.55);
}

.vp-doc .code-wrap pre {
  margin: 0;
  padding: 0;
  background: transparent;
  color: inherit;
  font-size: 13px;
  line-height: 1.75;
  white-space: pre-wrap;
}

.ln {
  display: block;
}

.ln b {
  font-weight: 600;
  color: #0063af;
}

html.dark .ln b {
  color: #6db3ff;
}

.ps {
  margin-right: 10px;
  opacity: 0.4;
  user-select: none;
}

/* Copy button: always visible, with a label so it clearly reads as a button */
.copy-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 11px 6px 9px;
  border-radius: 9px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  color: #36506f;
  background: rgba(0, 99, 175, 0.09);
  box-shadow: inset 0 0 0 1px rgba(0, 99, 175, 0.16);
  transition: background-color 0.2s, color 0.2s, box-shadow 0.2s, transform 0.15s;
}

.copy-btn:hover {
  background: rgba(0, 99, 175, 0.17);
  color: #0063af;
}

.copy-btn:active {
  transform: scale(0.95);
}

.copy-btn:focus-visible {
  outline: 2px solid #3b8cff;
  outline-offset: 2px;
}

html.dark .copy-btn {
  color: #a9c4e6;
  background: rgba(120, 170, 255, 0.1);
  box-shadow: inset 0 0 0 1px rgba(150, 190, 255, 0.18);
}

html.dark .copy-btn:hover {
  background: rgba(120, 170, 255, 0.2);
  color: #fff;
}

.ic {
  display: grid;
  grid-area: 1 / 1;
}

.ic-tick {
  opacity: 0;
  transform: scale(0.5);
}

.ic-copy,
.ic-tick {
  transition: opacity 0.2s, transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.copy-btn .ic {
  grid-area: auto;
  position: relative;
  width: 14px;
  height: 14px;
}

.copy-btn .ic-tick {
  position: absolute;
  left: 9px;
}

.lbl {
  display: inline-grid;
}

.l-copy,
.l-done {
  grid-area: 1 / 1;
  transition: opacity 0.2s;
}

.l-done {
  opacity: 0;
}

.copy-btn.done {
  color: #15803d;
  background: rgba(34, 197, 94, 0.14);
  box-shadow: inset 0 0 0 1px rgba(34, 197, 94, 0.4);
}

html.dark .copy-btn.done {
  color: #4ade80;
}

.copy-btn.done .ic-copy {
  opacity: 0;
  transform: scale(0.5);
}

.copy-btn.done .ic-tick {
  opacity: 1;
  transform: scale(1);
}

.copy-btn.done .l-copy {
  opacity: 0;
}

.copy-btn.done .l-done {
  opacity: 1;
}

@media (max-width: 520px) {
  .code-wrap {
    padding-right: 18px;
    padding-bottom: 52px;
  }

  .copy-btn {
    top: auto;
    bottom: 10px;
  }
}

.toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 999;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 14px;
  font-size: 13px;
  font-weight: 500;
  background: var(--vp-c-bg-elv);
  box-shadow: var(--ql-shadow);
}

.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.3s var(--ql-ease), transform 0.3s var(--ql-ease);
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

.spin {
  animation: spinning 0.8s linear infinite;
}

@keyframes spinning {
  to {
    transform: rotate(360deg);
  }
}
</style>