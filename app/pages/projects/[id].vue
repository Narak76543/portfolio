<script setup lang="ts">
import { computed } from 'vue'

const route = useRoute()
const projectId = Number(route.params.id)
const projects = useProjects()

const projectData = computed(() => {
  return projects.find(p => p.id === projectId)
})

const caseStudyFeatures = [
  "Bilateral WebSocket communication for instantaneous updates.",
  "Engineered a custom SQLite caching layer.",
  "Maintains strict 60fps across low-end mobile devices.",
  "Complete end-to-end payload encryption."
]
</script>

<template>
  <div class="w-full px-4 sm:px-8 lg:px-10 pb-24 pt-6 mx-auto max-w-[1400px] xl:max-w-[1600px] animate-fade-in_custom">

    <div v-if="projectData" class="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6">

      <!-- ================= MAIN CONTENT ================= -->
      <div class="flex flex-col gap-5">

        <!-- Header -->
        <div class="card">
          <div class="flex justify-between items-start mb-3">
            <div>
              <h3 class="text-[20px] font-extrabold text-neutral-900 leading-tight">
                {{ projectData.title }}
              </h3>
              <p class="text-[13px] font-bold text-neutral-700 mt-1">
                {{ projectData.client }}
              </p>
            </div>

            <span class="text-[9px] font-bold uppercase tracking-[0.15em] px-2.5 py-[5px] rounded-sm"
              :class="projectData.statusClass">
              {{ projectData.status }}
            </span>
          </div>

          <p class="text-[13px] text-neutral-600 leading-[1.8] mb-5">
            {{ projectData.description }}
          </p>

          <div class="flex flex-wrap gap-2 mb-6">
            <span
              v-for="tech in projectData.techStack"
              :key="tech"
              class="tag">
              {{ tech }}
            </span>
          </div>

          <div class="flex flex-wrap gap-3 pt-5 border-t border-black/5">
            <a :href="projectData.videoLink" class="btn-primary">
              ▶ View Demo
            </a>
            <a href="#" class="btn-secondary">
              GitHub
            </a>
          </div>
        </div>

        <!-- Features -->
        <div class="card">
          <h4 class="section-title">Key Highlights</h4>

          <ul class="flex flex-col gap-3">
            <li v-for="(feature, i) in caseStudyFeatures" :key="i"
              class="flex items-start gap-3 text-[13px] text-neutral-600">
              
              <span class="text-[#c49a74] mt-1">✔</span>
              {{ feature }}
            </li>
          </ul>
        </div>

        <!-- Gallery -->
        <div class="card" id="gallery">
          <h4 class="section-title">Gallery</h4>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div v-for="(img, i) in projectData.images" :key="i"
              class="relative overflow-hidden rounded-[10px] group border border-black/5">

              <img :src="img"
                class="w-full h-full object-cover transition duration-700 group-hover:scale-110" />

              <div class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition"></div>
            </div>
          </div>
        </div>

        <!-- Video -->
        <div class="card">
          <h4 class="section-title">Demo Video</h4>

          <a :href="projectData.videoLink"
            class="relative block aspect-video rounded-[10px] overflow-hidden bg-black group">

            <img :src="projectData.images[0]"
              class="w-full h-full object-cover opacity-50 group-hover:scale-105 transition duration-700" />

            <div class="absolute inset-0 flex items-center justify-center">
              <div class="play-btn">▶</div>
            </div>
          </a>
        </div>

        <!-- Docs + Deploy -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">

          <!-- Docs -->
          <div class="card">
            <h4 class="section-title">Documentation</h4>

            <a v-for="doc in projectData.documentation"
              :key="doc.type"
              :href="doc.url"
              class="doc-item">
              {{ doc.type }} →
            </a>
          </div>

          <!-- Deploy -->
          <div v-if="projectData.isMobileApp" class="card">
            <h4 class="section-title">Deployment</h4>

            <p class="text-[12.5px] text-neutral-600 mb-5">
              Install APK directly to test performance.
            </p>

            <a :href="projectData.apkDownloadUrl" class="btn-accent">
              Download APK
            </a>
          </div>
        </div>

      </div>

      <!-- ================= SIDE PANEL ================= -->
      <div class="hidden lg:flex flex-col gap-4 sticky top-6 h-fit">

        <!-- Quick Info -->
        <div class="card-sm">
          <h5 class="text-[12px] font-bold mb-2">Tech Stack</h5>
          <div class="flex flex-wrap gap-2">
            <span v-for="tech in projectData.techStack" :key="tech" class="tag">
              {{ tech }}
            </span>
          </div>
        </div>

        <!-- Navigation -->
        <div class="card-sm">
          <h5 class="text-[12px] font-bold mb-2">Sections</h5>
          <div class="flex flex-col gap-2 text-[12px]">
            <a href="#gallery" class="link">Gallery</a>
            <a href="#" class="link">Video</a>
            <a href="#" class="link">Docs</a>
          </div>
        </div>

      </div>
    </div>

    <!-- Not Found -->
    <div v-else class="text-center py-20 text-neutral-500">
      Project not found
    </div>
  </div>
</template>

<style scoped>
/* ===== REUSABLE STYLES ===== */

.card {
  @apply bg-white/65 backdrop-blur rounded-[18px] p-6 border border-black/5 shadow-[0_8px_30px_rgba(63,41,16,0.04)];
}

.card-sm {
  @apply bg-white/65 backdrop-blur rounded-[14px] p-4 border border-black/5;
}

.section-title {
  @apply text-[14px] font-bold text-neutral-900 mb-4;
}

.tag {
  @apply text-[9.5px] font-bold uppercase tracking-wider bg-black/5 text-neutral-700 border border-black/10 px-2 py-1 rounded-sm;
}

.btn-primary {
  @apply bg-neutral-900 text-white px-5 py-2.5 rounded-[8px] text-[11px] font-bold uppercase tracking-wider;
}

.btn-secondary {
  @apply bg-white border border-black/10 text-neutral-800 px-5 py-2.5 rounded-[8px] text-[11px] font-bold uppercase;
}

.btn-accent {
  @apply bg-[#fcf8f3] border border-[#c49a74]/30 text-[#c49a74] px-4 py-3 rounded-[10px] text-[11px] font-bold uppercase;
}

.doc-item {
  @apply block p-3 rounded hover:bg-white transition text-[12px] font-bold text-neutral-700;
}

.link {
  @apply text-neutral-500 hover:text-neutral-900 transition;
}

.play-btn {
  @apply w-14 h-14 bg-white/10 backdrop-blur rounded-full flex items-center justify-center text-white;
}

/* animation */
.animate-fade-in_custom {
  animation: fadeIn 0.4s ease-out forwards;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>