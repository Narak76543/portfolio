<script setup lang="ts">
import { ref, onMounted } from 'vue'
import profileImage from '~/assets/image/358d975f-4197-4997-8e38-59fdbab514f4.png'

const displayedLines = ref<string[]>([])
const currentCommand = ref('')

const terminalSteps = [
  { type: 'command', text: 'whoami' },
  { type: 'output', lines: [
      '> Name: Sarat Narak , Age : 21 ',
      '> Role: Junior Full-Stack Developer',
      '> Stack: FastAPI, Flutter, PostgreSQL',
      '> OS: Linux Ubuntu',
      ''
  ]},
  { type: 'pause', ms: 1500 },
  { type: 'command', text: 'ls skills' },
  { type: 'output', lines: [
      '> frontend   (Flutter, Vue)',
      '> backend    (FastAPI)',
      '> database   (PostgreSQL)',
      '> devops     (Docker, Linux)',
      ''
  ]},
  { type: 'pause', ms: 2000 },
  { type: 'command', text: 'clear' }
]

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms))

onMounted(async () => {
  await sleep(800)

  let stepIndex = 0
  while (true) {
    const step = terminalSteps[stepIndex]

    if (step.type === 'command' && step.text) {
      for (const char of step.text) {
        currentCommand.value += char
        await sleep(40)
      }

      await sleep(200)

      if (step.text === 'clear') {
        displayedLines.value = []
      } else {
        displayedLines.value.push(`$ ${currentCommand.value}`)
      }

      currentCommand.value = ''
    }

    if (step.type === 'output' && step.lines) {
      displayedLines.value.push(...step.lines)
    }

    if (step.type === 'pause') {
      await sleep(step.ms)
    }

    stepIndex = (stepIndex + 1) % terminalSteps.length
  }
})
</script>

<template>
  <div class="max-w-[1400px] xl:max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 pt-10 pb-20">

    <div class="grid lg:grid-cols-[360px_1fr] xl:grid-cols-[400px_1fr] gap-10 xl:gap-16">

      <!-- ================= LEFT ================= -->
      <aside>
        <div class="card">

          <div class="relative rounded-[18px] overflow-hidden">
            <img :src="profileImage" class="w-full aspect-[4/5] object-cover" />

            <div class="badge absolute bottom-4 left-4">
              ● Available
            </div>
          </div>

          <div class="mt-5">
            <h2 class="text-[22px] font-bold">Sarat Narak</h2>
            <p class="text-[14px] text-neutral-600 mt-1">Full-Stack Developer</p>
          </div>

          <div class="flex flex-wrap gap-2 mt-4">
            <span class="tag">Flutter</span>
            <span class="tag">FastAPI</span>
            <span class="tag">PostgreSQL</span>
            <span class="tag">Linux</span>
          </div>

        </div>
      </aside>

      <!-- ================= RIGHT ================= -->
      <div class="flex flex-col gap-10">

        <!-- HERO -->
        <div>
          <p class="badge mb-4">Developer Portfolio</p>

          <h1 class="text-[clamp(2.2rem,3.5vw,3.5rem)] font-extrabold leading-tight">
            Building clean apps <br />
            with strong backend logic.
          </h1>

          <p class="mt-5 text-[15px] text-neutral-600 leading-7 max-w-[600px]">
            I build scalable backend systems and smooth mobile apps.
            Focused on real-world solutions with clean architecture.
          </p>

          <div class="mt-7 flex gap-4">
            <a class="btn-primary">View Projects</a>
            <a class="btn-secondary">Contact</a>
          </div>
        </div>

        <!-- STATS -->
        <div class="grid grid-cols-3 gap-4">
          <div class="stat-card">
            <p class="stat-number">3+</p>
            <p class="stat-label">Years</p>
          </div>
          <div class="stat-card">
            <p class="stat-number">20+</p>
            <p class="stat-label">Projects</p>
          </div>
          <div class="stat-card">
            <p class="stat-number">100%</p>
            <p class="stat-label">UX Focus</p>
          </div>
        </div>

        <!-- TERMINAL -->
        <div class="card overflow-hidden">

          <div class="terminal-header">
            <span></span><span></span><span></span>
          </div>

          <div class="terminal-body">
            <div v-for="(line, i) in displayedLines" :key="i">
              {{ line }}
            </div>

            <div>
              $ {{ currentCommand }}
              <span class="cursor"></span>
            </div>
          </div>

        </div>

      </div>

    </div>
  </div>
</template>

<style scoped>
/* ===== CORE ===== */
.card {
  @apply relative rounded-[18px] p-6 border overflow-hidden;

  background: rgba(255, 255, 255, 0.35);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);

  border: 1px solid rgba(255, 255, 255, 0.25);

  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.4);
}

.tag {
  @apply text-[10px] font-bold uppercase bg-black/5 px-2 py-1 rounded;
}

.badge {
  @apply text-[11px] px-3 py-1 rounded-full bg-white border border-black/10;
}

/* ===== BUTTONS ===== */
.btn-primary {
  @apply bg-neutral-900 text-white px-6 py-3 rounded font-bold text-[12px] hover:opacity-90;
}

.btn-secondary {
  @apply border border-black/10 px-6 py-3 rounded text-[12px] hover:bg-neutral-100;
}

/* ===== STATS ===== */
.stat-card {
  @apply border border-black/10 p-5 rounded text-center bg-white/30;
}

.stat-number {
  @apply text-[22px] font-bold;
}

.stat-label {
  @apply text-[11px] uppercase text-neutral-500;
}

/* ===== TERMINAL ===== */
.terminal-header {
  @apply flex gap-2 px-4 py-2 bg-neutral-200;
}

.terminal-header span {
  @apply w-3 h-3 rounded-full bg-neutral-400;
}

.terminal-body {
  @apply bg-black text-green-400 p-5 text-[13px] h-[260px] overflow-hidden;
  font-family: 'JetBrains Mono', monospace;
}

.cursor {
  @apply inline-block w-2 h-4 bg-green-400 animate-pulse ml-1;
}
</style>