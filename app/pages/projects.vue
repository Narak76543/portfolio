<script setup lang="ts">
import { ref, computed } from 'vue'

const projects = useProjects()
const isListView = ref(false)
const search = ref('')

const filteredProjects = computed(() => {
  return projects.filter(p =>
    p.title.toLowerCase().includes(search.value.toLowerCase())
  )
})
</script>

<template>
  <div>
    <!-- Detail Page -->
    <div v-if="$route.params.id">
      <NuxtPage />
    </div>

    <!-- LIST PAGE -->
    <div v-else class="max-w-[1400px] xl:max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 pt-6 pb-24">

      <!-- 🔥 HEADER BAR -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

        <!-- Title -->
        <div>
          <h1 class="text-[22px] font-extrabold text-neutral-900 tracking-tight">
            Projects
          </h1>
          <p class="text-[13px] text-neutral-500 mt-1">
            A collection of my work and experiments
          </p>
        </div>

        <!-- Controls -->
        <div class="flex items-center gap-3">

          <!-- Search -->
          <input
            v-model="search"
            placeholder="Search projects..."
            class="px-4 py-2 text-[13px] rounded-[10px] border border-black/10 bg-white/60 backdrop-blur focus:outline-none focus:ring-2 focus:ring-neutral-200 transition w-[200px]"
          />

          <!-- Toggle -->
          <button
            @click="isListView = !isListView"
            class="px-4 py-2 text-[11px] font-bold uppercase tracking-wider rounded-[10px] border border-black/10 bg-white hover:bg-neutral-50 transition"
          >
            {{ isListView ? 'Grid' : 'List' }}
          </button>

        </div>
      </div>

      <!-- ================= GRID ================= -->
      <div v-if="!isListView"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

        <div
          v-for="project in filteredProjects"
          :key="project.id"
          @click="navigateTo(`/projects/${project.id}`)"
          class="card group cursor-pointer"
        >

          <!-- Header -->
          <div class="flex justify-between items-start mb-2">
            <h3 class="title group-hover:text-[#527da5]">
              {{ project.title }}
            </h3>

            <span v-if="project.starred" class="star">★</span>
          </div>

          <p class="client">{{ project.client }}</p>

          <!-- Image -->
          <div class="img-box">
            <img :src="project.image" />
          </div>

          <p class="desc">
            {{ project.description }}
          </p>

          <!-- Tags -->
          <div class="flex flex-wrap gap-2 mb-4">
            <span v-for="tech in project.techStack" :key="tech" class="tag">
              {{ tech }}
            </span>
          </div>

          <!-- Footer -->
          <div class="footer">
            <span class="time">{{ project.activeTime }}</span>
            <span class="status" :class="project.statusClass">
              {{ project.status }}
            </span>
          </div>

        </div>
      </div>

      <!-- ================= LIST ================= -->
      <div v-else class="flex flex-col gap-3">

        <div
          v-for="project in filteredProjects"
          :key="project.id"
          @click="navigateTo(`/projects/${project.id}`)"
          class="card-list group cursor-pointer"
        >
          <div class="flex items-center gap-4 flex-1">

            <span v-if="project.starred" class="star">★</span>

            <h3 class="title-sm group-hover:text-[#527da5]">
              {{ project.title }}
            </h3>

            <p class="client hidden sm:block">
              {{ project.client }}
            </p>
          </div>

          <div class="flex items-center gap-6">
            <span class="status" :class="project.statusClass">
              {{ project.status }}
            </span>
            <span class="time hidden lg:block">
              {{ project.activeTime }}
            </span>
          </div>
        </div>

      </div>

    </div>
  </div>
</template>

<style scoped>
/* ===== CARDS ===== */

.card {
  @apply bg-white/65 backdrop-blur rounded-[18px] p-5 border border-black/5
  shadow-[0_8px_30px_rgba(63,41,16,0.04)]
  hover:shadow-[0_20px_50px_rgba(63,41,16,0.1)]
  transition-all duration-300 hover:-translate-y-1 flex flex-col;
}

.card-list {
  @apply bg-white/65 backdrop-blur rounded-[14px] p-4 border border-black/5
  flex justify-between items-center;
}

/* ===== TEXT ===== */

.title {
  @apply text-[16px] font-extrabold text-neutral-900;
}

.title-sm {
  @apply text-[14px] font-extrabold text-neutral-900;
}

.client {
  @apply text-[12px] font-bold text-neutral-600 mb-3;
}

.desc {
  @apply text-[13px] text-neutral-600 line-clamp-2 mb-4;
}

/* ===== IMAGE ===== */

.img-box {
  @apply w-full aspect-video rounded-[10px] overflow-hidden mb-4 border border-black/5;
}

.img-box img {
  @apply w-full h-full object-cover transition duration-700 group-hover:scale-105;
}

/* ===== TAG ===== */

.tag {
  @apply text-[9px] font-bold uppercase bg-black/5 border border-black/10 px-2 py-1 rounded;
}

/* ===== FOOTER ===== */

.footer {
  @apply mt-auto flex justify-between items-center pt-4 border-t border-black/5;
}

.time {
  @apply text-[10px] text-neutral-400 font-bold;
}

.status {
  @apply text-[9px] font-bold uppercase px-2 py-1 rounded;
}

/* ===== MISC ===== */

.star {
  @apply text-[#c49a74] text-[14px];
}
</style>