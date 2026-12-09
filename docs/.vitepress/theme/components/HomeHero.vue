<template>
  <div class="home" :style="{ '--scroll': scroll }">
    <!-- ───────── Hero ───────── -->
    <section class="hero">
      <div class="grid-lines" aria-hidden="true" />
      <h1 class="title">
        {{ titleTop }}<br />{{ titleBottom }}
      </h1>
      <p class="tagline">{{ frontmatter.homeHero.tagline }}</p>
      <div class="buttons">
        <DownloadButton class="btn ql-pri">{{ frontmatter.homeHero.actions[0].text }}</DownloadButton>
        <a class="btn ghost" :href="withBase(frontmatter.homeHero.actions[1].link)">
          {{ frontmatter.homeHero.actions[1].text }}
        </a>
      </div>

      <!-- Sizes in here are written as calc(N * var(--u)), so the whole
           scene shrinks with the screen like a single picture. -->
      <div class="stage-wrap">
        <div ref="stage" class="stage" :class="{ closed: !open, pressed }">
          <div class="win side s1" aria-hidden="true">
            <div class="bar">useRelease.ts</div>
            <div class="code">
              <i>const</i> <b>release</b> = ref(null)<br />
              <i>async function</i> <b>fetch</b>() {<br />
              &nbsp;&nbsp;<i>const</i> res = <i>await</i> get(API)<br />
              &nbsp;&nbsp;<i>return</i> res.json()<br />
              }
            </div>
          </div>
          <div class="win side s2" aria-hidden="true">
            <div class="bar">report.pdf</div>
            <div class="page">
              <h6 />
              <i v-for="w in [96, 90, 94, 62, 92, 80]" :key="w" :style="{ width: w + '%' }" />
              <div class="chart">
                <s v-for="h in [34, 52, 45, 70, 62, 96]" :key="h" :style="{ height: h + '%' }" />
              </div>
            </div>
          </div>
          <div class="win main">
            <div class="bar">
              <img :src="withBase('/favicon.webp')" alt="" />mountain-lake.jpg
              <span class="tools"><em>Open with Photos</em><span>⛶</span><span>✕</span></span>
            </div>
            <img class="photo" :src="withBase('/preview.webp')" alt="QuickLook previewing a photo of mountains and a lake" />
          </div>
          <div class="win side s3" aria-hidden="true">
            <div class="bar">interview.mp3<span class="tools">2:14</span></div>
            <div class="wave">
              <s v-for="(h, i) in wave" :key="i" :class="{ on: i < 22 }" :style="{ '--h': h }" />
            </div>
          </div>
          <div class="win side s4" aria-hidden="true">
            <div class="bar">assets.zip<span class="tools">12 MB</span></div>
            <div class="zip">
              <div><s />icons<em>18 items</em></div>
              <div><s />logo.webp<em>5 KB</em></div>
              <div><s />og-image.png<em>64 KB</em></div>
            </div>
          </div>
          <button class="ql-key space" type="button" :aria-pressed="open" aria-label="Open or close the demo preview" @click="toggle">
            <span v-if="pulse" :key="pulse" class="ripple" aria-hidden="true" />
            <span class="shine" aria-hidden="true" />
            Space
          </button>
        </div>
      </div>
    </section>

    <div class="stats"><div class="panel"><StatsBanner /></div></div>

    <!-- ───────── Features (text comes from index.md) ───────── -->
    <section class="wrap bento">
      <article v-for="(f, i) in frontmatter.homeFeatures" :key="f.title" class="ql-card tile ql-reveal" :class="'t' + i">
        <div v-if="i === 0" class="vis rings">
          <i /><i /><i />
          <span class="ql-key cap">Space</span>
        </div>
        <div v-else-if="i === 1" class="vis files">
          <span v-for="(e, n) in extensions" :key="e" :class="'c' + ((n * 3) % 4)">{{ e }}</span>
        </div>
        <div v-else-if="i === 2" class="vis plugins">
          <div v-for="(p, n) in plugins" :key="p[0]"><s :class="'c' + n" />{{ p[0] }}<em>{{ p[1] }}</em></div>
        </div>
        <div v-else-if="i === 3" class="vis">
          <div class="split">
            <i /><i /><i /><i />
            <img :src="withBase('/preview.webp')" alt="" loading="lazy" />
          </div>
        </div>
        <div v-else-if="i === 4" class="vis caps">
          <div v-for="k in keys" :key="k[0]"><span class="ql-key">{{ k[0] }}</span><small>{{ k[1] }}</small></div>
        </div>
        <div v-else class="vis licence">GPL-3.0</div>
        <div class="txt">
          <h3>{{ f.title }}</h3>
          <p>{{ f.details }}</p>
        </div>
      </article>
    </section>

    <!-- ───────── How it works ───────── -->
    <section class="wrap">
      <h2>As simple as pressing Space</h2>
      <div class="steps">
        <article v-for="(step, i) in steps" :key="step.title" class="ql-card step ql-reveal">
          <div class="vis">
            <div v-if="i === 0" class="list">
              <div><s />notes.md</div>
              <div class="on"><s />mountain-lake.jpg</div>
              <div><s />report.pdf</div>
            </div>
            <span v-else-if="i === 1" class="ql-key big">Space</span>
            <img v-else :src="withBase('/preview.webp')" alt="" loading="lazy" />
          </div>
          <h3>{{ step.title }}</h3>
          <p>{{ step.desc }}</p>
        </article>
      </div>
    </section>

    <!-- ───────── Formats ───────── -->
    <section class="wrap">
      <h2>Preview anything</h2>
      <p class="sub">50+ formats natively, infinitely more with plugins.</p>
      <div class="chips">
        <span v-for="(f, i) in formats" :key="f" class="chip ql-reveal" :style="{ transitionDelay: i * 0.03 + 's' }">
          <s :class="'c' + (i % 4)" />{{ f }}
        </span>
      </div>
    </section>

    <!-- ───────── Call to action ───────── -->
    <section class="wrap">
      <div class="ql-card cta ql-reveal">
        <div class="cta-bg" aria-hidden="true"><i /><i /></div>
        <div class="cta-logo"><img :src="withBase('/logo.webp')" alt="" /></div>
        <h2>Ready to speed up your workflow?</h2>
        <p>Join thousands of developers and power users. Free, always.</p>
        <div class="buttons">
          <DownloadButton class="btn ql-pri">
            {{ release ? `Download ${release.tag}` : 'Download Free' }}
          </DownloadButton>
          <a class="btn ghost" href="https://github.com/QL-Win/QuickLook/releases" target="_blank" rel="noopener">View on GitHub</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { useRelease } from '../composables/useRelease'
import DownloadButton from './DownloadButton.vue'
import StatsBanner from './StatsBanner.vue'

const { frontmatter } = useData()
const { release, fetchRelease } = useRelease()

// "macOS Quick Look for Windows" split over two balanced lines
const titleTop = computed(() => frontmatter.value.homeHero.text.split(' for ')[0])
const titleBottom = computed(() => 'for ' + frontmatter.value.homeHero.text.split(' for ')[1])

const open = ref(true)
const pulse = ref(0) // changes on every press, which replays the ripple
const pressed = ref(false) // the key looks pushed in while Space is held
const stage = ref<HTMLElement | null>(null)
const scroll = ref(0)

const wave = Array.from({ length: 48 }, (_, i) =>
  Math.round(14 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.31)) * 50),
)
const extensions = 'jpg mp4 pdf ts zip png mp3 docx md ttf heic mkv csv py 7z'.split(' ')
const plugins = [['QL-Office', '.docx .xlsx'], ['QL-ePub', '.epub'], ['QL-3D / GLTF', '.stl .gltf']]
const keys = [['Space', 'Toggle preview'], ['Esc', 'Close preview'], ['F11', 'Full screen'], ['Enter', 'Open with default app']]
const steps = [
  { title: 'Select a file', desc: 'Click any file in Windows Explorer — image, video, PDF, code, zip, or anything else.' },
  { title: 'Press Space', desc: 'Hit the Spacebar. QuickLook intercepts it and instantly springs open a live preview.' },
  { title: 'Preview & move on', desc: 'Full-resolution preview appears. Press Space or Esc to close. Zero friction.' },
]
const formats = ['Images', 'Video', 'Audio', 'PDF', 'Code', 'Archives', 'Markdown', 'Fonts', '3D Models', 'Office', 'ePub', 'Plugins+']

let observer: IntersectionObserver | undefined
let frame = 0

// Floating windows drift as you scroll (at most one update per frame)
function onScroll() {
  if (frame) return
  frame = requestAnimationFrame(() => {
    scroll.value = Math.min(window.scrollY, 900)
    frame = 0
  })
}

function toggle() {
  open.value = !open.value
  pulse.value++
}

// Space toggles the demo while the scene is on screen, instead of scrolling the page.
function isTyping(el: EventTarget | null) {
  return el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT|A|BUTTON)$/.test(el.tagName))
}

// "On screen" = the scene covers the middle of the window
function sceneInView() {
  const box = stage.value?.getBoundingClientRect()
  return !!box && box.top < window.innerHeight * 0.55 && box.bottom > window.innerHeight * 0.45
}

function onKeyDown(event: KeyboardEvent) {
  if (event.code !== 'Space' || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return
  // Buttons and links already handle Space themselves (the demo key included)
  if (isTyping(event.target) || !sceneInView()) return
  event.preventDefault() // stops the page scrolling
  pressed.value = true
  toggle()
}

const onKeyUp = (event: KeyboardEvent) => {
  if (event.code === 'Space') pressed.value = false
}

onMounted(() => {
  fetchRelease()
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)

  observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('visible')
        observer?.unobserve(entry.target)
      }),
    { threshold: 0.1 },
  )
  document.querySelectorAll('.home .ql-reveal').forEach((el) => observer!.observe(el))

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', onScroll, { passive: true })
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
  window.removeEventListener('keyup', onKeyUp)
  observer?.disconnect()
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(frame)
})
</script>

<style scoped>
.home { overflow-x: clip; padding-bottom: 20px; }
.home h2, .title {
  background: var(--ql-title); -webkit-background-clip: text; background-clip: text; color: transparent;
  font-weight: 600; text-align: center;
}

/* ── Hero ── */
.hero { position: relative; text-align: center; padding: 56px 20px 0; }
/* Faint grid that fades out on every side */
.grid-lines {
  position: absolute; left: 0; right: 0; top: -76px; height: 760px; pointer-events: none;
  background-image: linear-gradient(var(--ql-line) 1px, transparent 1px), linear-gradient(90deg, var(--ql-line) 1px, transparent 1px);
  background-size: 64px 64px; background-position: center top;
  -webkit-mask-image: radial-gradient(50% 55% at 50% 35%, #000, transparent);
  mask-image: radial-gradient(50% 55% at 50% 35%, #000, transparent);
}
.title { position: relative; font-size: clamp(2.5rem, 6.4vw, 5.25rem); line-height: 1.04; letter-spacing: -0.055em; padding-bottom: 6px; animation: rise 0.9s var(--ql-ease) both; }
.tagline { position: relative; max-width: 620px; margin: 20px auto 32px; font-size: clamp(1rem, 1.6vw, 1.18rem); line-height: 1.6; color: var(--vp-c-text-2); animation: rise 0.9s var(--ql-ease) 0.08s both; }
.buttons { position: relative; display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; animation: rise 0.9s var(--ql-ease) 0.16s both; }
.btn { padding: 12px 26px; border-radius: 99px; font-size: 15px; font-weight: 500; transition: transform 0.25s var(--ql-ease); }
.btn { position: relative; overflow: hidden; }
.btn:hover { transform: translateY(-2px); }
/* A single sheen sweeps across the main button on hover */
.btn.ql-pri::after {
  content: ""; position: absolute; inset: 0; translate: -110% 0;
  background: linear-gradient(105deg, transparent 35%, rgba(255, 255, 255, 0.28) 50%, transparent 65%);
  transition: translate 0.7s var(--ql-ease);
}
.btn.ql-pri:hover::after { translate: 110% 0; }
.ghost { background: var(--ql-glass); color: var(--vp-c-text-1); box-shadow: inset 0 0 0 1px var(--ql-line); }
@keyframes rise { from { opacity: 0; transform: translateY(22px); } }

/* ── Demo scene ── */
.stage-wrap { container-type: inline-size; max-width: 1240px; margin: 52px auto 0; animation: rise 1s var(--ql-ease) 0.24s both; }
.stage { --u: calc(100cqw / 1240); position: relative; height: calc(720 * var(--u)); text-align: left; font-size: calc(13 * var(--u)); line-height: 1.5; }
.win {
  position: absolute; overflow: hidden; border-radius: calc(18 * var(--u));
  background: var(--ql-glass);
  backdrop-filter: blur(28px) saturate(150%); -webkit-backdrop-filter: blur(28px) saturate(150%);
  box-shadow: inset 0 0 0 1px var(--ql-edge), var(--ql-shadow);
  transition: opacity 0.4s var(--ql-ease) var(--in, 0ms), transform 0.55s var(--ql-spring) var(--in, 0ms);
}
.bar { display: flex; align-items: center; gap: calc(10 * var(--u)); height: calc(46 * var(--u)); padding: 0 calc(18 * var(--u)); white-space: nowrap; }
.bar img { width: calc(18 * var(--u)); border-radius: calc(5 * var(--u)); }
.tools { margin-left: auto; display: flex; align-items: center; gap: calc(22 * var(--u)); color: var(--vp-c-text-2); }
.tools em { font-style: normal; color: var(--vp-c-text-1); background: var(--ql-chip); padding: calc(2 * var(--u)) calc(12 * var(--u)); border-radius: calc(7 * var(--u)); }
.main { --in: 0ms; --out: 260ms; left: calc(170 * var(--u)); top: 0; width: calc(900 * var(--u)); z-index: 3; }
.photo { display: block; width: calc(884 * var(--u)); height: calc(508 * var(--u)); margin: 0 calc(8 * var(--u)) calc(8 * var(--u)); border-radius: calc(12 * var(--u)); object-fit: cover; }
.side { z-index: 4; translate: 0 calc(var(--scroll) * var(--speed) * -1px); }
.s1 { --in: 140ms; --out: 180ms; --speed: 0.05; left: calc(4 * var(--u)); top: calc(96 * var(--u)); width: calc(268 * var(--u)); }
.s2 { --in: 260ms; --out: 120ms; --speed: 0.09; left: calc(974 * var(--u)); top: calc(54 * var(--u)); width: calc(262 * var(--u)); }
.s3 { --in: 380ms; --out: 60ms; --speed: 0.03; left: calc(50 * var(--u)); top: calc(404 * var(--u)); width: calc(310 * var(--u)); z-index: 5; }
.s4 { --in: 500ms; --out: 0ms; --speed: 0.06; left: calc(922 * var(--u)); top: calc(386 * var(--u)); width: calc(300 * var(--u)); z-index: 5; }
.code { padding: 0 calc(18 * var(--u)) calc(22 * var(--u)); font-family: var(--vp-font-family-mono); font-size: calc(11.5 * var(--u)); line-height: 2.1; color: var(--vp-c-text-2); }
.code i { font-style: normal; color: var(--vp-c-brand-1); }
.code b { font-weight: 500; color: var(--vp-c-text-1); }
.page { margin: 0 calc(14 * var(--u)) calc(14 * var(--u)); padding: calc(22 * var(--u)); border-radius: calc(8 * var(--u)); background: #fff; }
.page h6 { width: 55%; height: calc(12 * var(--u)); margin: 0 0 calc(18 * var(--u)); border-radius: 3px; background: #16345c; }
.page i { display: block; height: calc(6 * var(--u)); margin-bottom: calc(10 * var(--u)); border-radius: 3px; background: #dfe4ee; }
.chart { display: flex; align-items: flex-end; gap: calc(9 * var(--u)); height: calc(70 * var(--u)); margin-top: calc(20 * var(--u)); }
.chart s { flex: 1; border-radius: 3px 3px 0 0; background: #93a6c9; }
.wave { display: flex; align-items: center; gap: calc(3 * var(--u)); height: calc(84 * var(--u)); padding: 0 calc(20 * var(--u)) calc(10 * var(--u)); }
.wave s { flex: 1; height: calc(var(--h) * var(--u)); border-radius: 3px; background: #93a6c9; opacity: 0.45; }
.wave s.on { background: #2b95e8; opacity: 1; }
.zip { padding: 0 calc(10 * var(--u)) calc(12 * var(--u)); }
.zip div { display: flex; align-items: center; gap: calc(10 * var(--u)); padding: calc(7 * var(--u)) calc(10 * var(--u)); border-radius: calc(8 * var(--u)); }
.zip div:nth-child(2) { background: var(--ql-chip); }
.zip em { margin-left: auto; font-style: normal; color: var(--vp-c-text-2); }
.zip s { width: calc(14 * var(--u)); height: calc(17 * var(--u)); border-radius: 3px; background: #93a6c9; }
.space { position: absolute; z-index: 6; transition: transform 0.45s var(--ql-spring), box-shadow 0.3s; left: calc(400 * var(--u)); top: calc(616 * var(--u)); width: calc(440 * var(--u)); height: calc(74 * var(--u)); border-radius: calc(16 * var(--u)); font-size: max(13px, calc(16 * var(--u))); cursor: pointer; }
/* A light that travels around the edge of the key (--ang is animated, see @property) */
@property --ang { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
.space::before {
  content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 1.5px; pointer-events: none;
  background: conic-gradient(from var(--ang), transparent 0 62%, rgba(43, 149, 232, 0.9) 82%, #cfe6ff 92%, transparent 100%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude;
  animation: spin 4.5s linear infinite; transition: opacity 0.5s;
}
@keyframes spin { to { --ang: 360deg; } }
.closed .space::before { opacity: 0.3; }
/* A soft band of light sweeping across the key every few seconds */
.shine { position: absolute; inset: 0; border-radius: inherit; overflow: hidden; pointer-events: none; }
.shine::before {
  content: ""; position: absolute; top: -20%; bottom: -20%; left: 0; width: 34%;
  background: linear-gradient(100deg, transparent, var(--ql-highlight), transparent);
  transform: translateX(-130%) skewX(-18deg);
  animation: sheen 5s ease-in-out 1.2s infinite;
}
@keyframes sheen { 0% { transform: translateX(-130%) skewX(-18deg); } 38%, 100% { transform: translateX(400%) skewX(-18deg); } }
.space:hover { transform: translateY(-3px); box-shadow: inset 0 1px var(--ql-edge), inset 0 0 0 1px var(--ql-line), 0 8px 0 rgba(0, 20, 50, 0.22), 0 18px 40px -12px rgba(43, 149, 232, 0.6); }
.space:active { transition-duration: 0.08s; transform: translateY(4px); box-shadow: inset 0 0 0 1px var(--ql-line), 0 1px 0 rgba(0, 20, 50, 0.22); }
.space::after { content: ""; position: absolute; left: 36%; right: 36%; bottom: calc(12 * var(--u)); height: 3px; border-radius: 3px; background: #2b95e8; box-shadow: 0 0 18px 3px #2b95e8; transition: left 0.5s var(--ql-ease), right 0.5s var(--ql-ease), opacity 0.4s; }
/* The glow under the label breathes while the preview is open */
.stage:not(.closed) .space::after { animation: breathe 3s ease-in-out infinite; }
@keyframes breathe { 50% { box-shadow: 0 0 28px 6px #2b95e8; left: 33%; right: 33%; } }
/* The line under the key glows while the preview is open and shrinks away when it is closed */
.closed .space::after { left: 47%; right: 47%; opacity: 0.35; }
/* A ring that spreads out from the key on every press */
.ripple {
  position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  border: 2px solid #2b95e8; box-shadow: 0 0 24px #2b95e8, inset 0 0 24px rgba(43, 149, 232, 0.35);
  animation: ripple 0.75s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}
@keyframes ripple { from { opacity: 0.9; transform: scale(1); } to { opacity: 0; transform: scale(1.22, 1.55); } }
/* Pressing Space tucks the windows away */
.closed .win {
  opacity: 0; pointer-events: none; transform: translateY(calc(70 * var(--u))) scale(0.82);
  transition-delay: var(--out, 0ms);
}
/* The on-screen key sinks while the real Space key is held */
.pressed .space { transition-duration: 0.08s; transform: translateY(4px); box-shadow: inset 0 0 0 1px var(--ql-line), 0 1px 0 rgba(0, 20, 50, 0.22); }

/* Phones: show just the main preview and the key */
@media (max-width: 700px) {
  .stage { --u: calc(100cqw / 900); height: calc(690 * var(--u)); }
  .side { display: none; }
  .main { left: 0; }
  .space { left: calc(230 * var(--u)); top: calc(590 * var(--u)); height: calc(86 * var(--u)); }
  .main { --in: 0ms; --out: 0ms; }
}

/* ── Stats ── */
.stats { position: relative; max-width: 1140px; margin: 0 auto 120px; padding: 0 20px; }
.panel { border-radius: 32px; padding: 14px 8px; background: var(--ql-card); box-shadow: inset 0 0 0 1px var(--ql-line), inset 0 1px 0 var(--ql-highlight); }
.panel :deep(.stats-wrap) { margin: 0; gap: 0; }
.stats :deep(.stat) { background: none; box-shadow: none; }
.stats :deep(.stat::after) { display: none; }
.stats :deep(.val) { font-size: clamp(2rem, 4.4vw, 3.25rem); }
@media (min-width: 640px) { .stats :deep(.stat + .stat) { border-left: 1px solid var(--ql-line); border-radius: 0; } }

/* ── Sections ── */
.wrap { max-width: 1140px; margin: 0 auto 120px; padding: 0 20px; }
.home h2 { font-size: clamp(2rem, 4.4vw, 3.25rem); line-height: 1.15; letter-spacing: -0.045em; margin: 0 0 48px; padding-bottom: 4px; }
.home h3 { font-size: 20px; font-weight: 600; letter-spacing: -0.02em; margin: 0 0 6px; }
.home p { color: var(--vp-c-text-2); }
.tile p, .step p { font-size: 14.5px; line-height: 1.6; }

/* ── Feature cards ── */
.bento { display: grid; grid-template-columns: repeat(6, 1fr); gap: 16px; }
.tile { position: relative; overflow: hidden; grid-column: span 2; }
.t0, .t1 { grid-column: span 3; }
.t5 { grid-column: span 6; display: grid; grid-template-columns: 1fr 1fr; align-items: center; padding: 28px 0; }
.tile .vis { position: relative; height: 270px; }
.txt { padding: 0 30px 30px; }
.t5 .txt { padding-bottom: 0; }
.t5 .vis { height: auto; }
.licence { text-align: center; font-size: clamp(3.5rem, 9vw, 7rem); font-weight: 600; letter-spacing: -0.065em; line-height: 1.2; background: linear-gradient(180deg, #2b95e8, #00528f); -webkit-background-clip: text; background-clip: text; color: transparent; }

.rings { display: grid; place-items: center; }
.rings i { position: absolute; width: 290px; height: 150px; border-radius: 40px; border: 1px solid rgba(43, 149, 232, 0.45); animation: ripple 3.6s ease-out infinite; }
.rings i:nth-child(2) { animation-delay: 1.2s; }
.rings i:nth-child(3) { animation-delay: 2.4s; }
@keyframes ripple { from { transform: scale(0.65); opacity: 1; } to { transform: scale(1.5); opacity: 0; } }
.cap { width: 190px; height: 70px; }

.c0 { background: linear-gradient(160deg, #2b95e8, #005494); }
.c1 { background: linear-gradient(160deg, #a9bbdc, #6a7fa8); }
.c2 { background: linear-gradient(160deg, #35598c, #12294a); }
.c3 { background: linear-gradient(160deg, #6cc0f0, #1f78bd); }

.files { display: grid; grid-template-columns: repeat(5, minmax(0, 62px)); gap: 14px 20px; justify-content: center; align-content: center; padding: 0 16px; }
.files span { height: 66px; display: flex; align-items: flex-end; justify-content: center; padding-bottom: 9px; border-radius: 8px 22px 8px 8px; font-size: 12px; font-weight: 600; color: #fff; box-shadow: inset 0 1px rgba(255, 255, 255, 0.35); transition: translate 0.35s var(--ql-spring); }
.files span:hover { translate: 0 -6px; }

.plugins { display: flex; flex-direction: column; justify-content: center; gap: 12px; padding: 0 28px; }
.plugins div { display: flex; align-items: center; gap: 12px; padding: 11px 14px; border-radius: 14px; background: var(--ql-chip); box-shadow: inset 0 0 0 1px var(--ql-line); font-size: 13px; font-weight: 500; }
.plugins s { width: 30px; height: 30px; flex-shrink: 0; border-radius: 9px; }
.plugins em { margin-left: auto; font-style: normal; font-weight: 400; font-size: 12px; color: var(--vp-c-text-2); }

.split { position: absolute; inset: 44px 30px 34px; overflow: hidden; border-radius: 14px; background: linear-gradient(105deg, #fff 50%, #0c1626 50%); box-shadow: var(--ql-shadow); }
.split i { position: absolute; left: 22px; top: 60px; width: 38%; height: 9px; border-radius: 5px; background: #93a6c9; opacity: 0.5; }
.split i:nth-child(1) { top: 26px; width: 26%; opacity: 1; }
.split i:nth-child(3) { top: 82px; width: 32%; }
.split i:nth-child(4) { top: 104px; }
.split img { position: absolute; right: 18px; top: 42px; width: 36%; height: 110px; object-fit: cover; border-radius: 10px; }

.caps { display: grid; grid-template-columns: 1fr 1fr; align-content: center; gap: 22px 14px; padding: 0 30px; }
.caps span { height: 58px; font-size: 14px; }
.caps small { display: block; margin-top: 11px; text-align: center; font-size: 11px; color: var(--vp-c-text-2); }

/* ── Steps ── */
.steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.step { padding: 0 30px 30px; }
.step .vis { height: 200px; display: grid; place-items: center; }
.step img { width: 100%; max-width: 220px; height: 132px; object-fit: cover; border-radius: 14px; box-shadow: 0 0 0 6px var(--ql-glass), var(--ql-shadow); }
.big { width: 100%; max-width: 220px; height: 76px; }
.list { width: 100%; max-width: 220px; padding: 8px; border-radius: 14px; background: var(--ql-glass); box-shadow: var(--ql-shadow); font-size: 12px; }
.list div { display: flex; gap: 10px; align-items: center; padding: 7px 10px; border-radius: 8px; }
.list .on { background: #0063af; color: #fff; }
.list s { width: 13px; height: 16px; border-radius: 3px; background: #93a6c9; }

/* ── Formats ── */
.home .sub { margin: -32px 0 40px; text-align: center; font-size: 18px; }
.chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; max-width: 960px; margin: 0 auto; }
.chip { display: flex; align-items: center; gap: 12px; padding: 15px 24px 15px 17px; border-radius: 18px; background: var(--ql-chip); box-shadow: inset 0 0 0 1px var(--ql-line); font-weight: 500; font-size: 15px; }
.chip s { width: 22px; height: 28px; border-radius: 4px 9px 4px 4px; }

/* ── Call to action ── */
.cta { position: relative; overflow: hidden; isolation: isolate; text-align: center; padding: 84px 24px 76px; border-radius: 36px; }
.cta > * { position: relative; }

/* Moving light behind the content: two soft blobs and a faint grid */
.cta > .cta-bg { position: absolute; inset: 0; z-index: -1; pointer-events: none; }
.cta-bg::before {
  content: ""; position: absolute; inset: 0; opacity: 0.55;
  background-image: linear-gradient(var(--ql-line) 1px, transparent 1px), linear-gradient(90deg, var(--ql-line) 1px, transparent 1px);
  background-size: 44px 44px;
  mask-image: radial-gradient(ellipse 60% 70% at 50% 35%, #000, transparent);
  -webkit-mask-image: radial-gradient(ellipse 60% 70% at 50% 35%, #000, transparent);
}
.cta-bg i { position: absolute; border-radius: 50%; filter: blur(60px); }
.cta-bg i:nth-child(1) { width: 62%; height: 80%; left: 19%; top: -34%; background: var(--ql-glow); animation: drift 14s ease-in-out infinite alternate; }
.cta-bg i:nth-child(2) { width: 40%; height: 60%; right: -8%; bottom: -30%; background: rgba(147, 166, 201, 0.28); animation: drift 18s ease-in-out infinite alternate-reverse; }
@keyframes drift { to { transform: translate(7%, 9%) scale(1.12); } }

/* The logo floats, with a light circling its edge and a glow breathing behind it */
.cta-logo { position: relative; width: 108px; height: 108px; margin: 0 auto 32px; animation: float 6s ease-in-out infinite; }
@keyframes float { 50% { transform: translateY(-8px); } }
.cta-logo::before {
  content: ""; position: absolute; inset: -7px; border-radius: 33px; padding: 2px;
  background: conic-gradient(from var(--ang), transparent 0 55%, rgba(43, 149, 232, 0.9) 80%, #cfe6ff 92%, transparent 100%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude;
  animation: spin 5s linear infinite;
}
.cta-logo::after {
  content: ""; position: absolute; inset: 14px; z-index: -1; border-radius: 30px; background: #0b7bd0;
  filter: blur(34px); opacity: 0.55; animation: breathe-logo 4s ease-in-out infinite;
}
@keyframes breathe-logo { 50% { opacity: 0.9; transform: scale(1.25); } }
.cta img { display: block; width: 108px; height: 108px; border-radius: 27px; box-shadow: inset 0 1px rgba(255, 255, 255, 0.3), 0 24px 50px -16px #0063af; }

.home .cta h2 { font-size: clamp(1.9rem, 4vw, 3.2rem); margin-bottom: 14px; }
.cta > p { margin-bottom: 34px; font-size: 17px; }
.cta .buttons { animation: none; }
.cta .btn { padding: 15px 32px; font-size: 16px; }

/* The same sheen as the Space key, sweeping over the big download button */
.cta .btn.ql-pri::before {
  content: ""; position: absolute; top: -20%; bottom: -20%; left: 0; width: 34%; pointer-events: none;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.45), transparent);
  transform: translateX(-160%) skewX(-18deg); animation: sheen 5s ease-in-out 1.5s infinite;
}
.cta .btn.ql-pri:hover { box-shadow: inset 0 1px rgba(255, 255, 255, 0.35), 0 18px 50px -8px rgba(43, 149, 232, 0.95); }

/* Keeps the stats panel from touching the Space key above it */
@media (max-width: 1000px) { .stats { margin-top: 34px; } }
@media (max-width: 520px) {
  .cta .buttons { flex-direction: column; align-items: center; }
  .cta .btn { min-width: 240px; text-align: center; }
}

@media (max-width: 860px) {
  .tile, .t0, .t1 { grid-column: span 6; }
  .t5 { grid-template-columns: 1fr; text-align: center; gap: 12px; }
  .steps { grid-template-columns: 1fr; }
  .stats, .wrap { margin-bottom: 80px; }
}
</style>