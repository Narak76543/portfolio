<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import profileImage from '~/assets/image/358d975f-4197-4997-8e38-59fdbab514f4.png'
import hvacImg from '~/assets/image/image.png'
import atInnotech from '~/assets/image/at_innotech.jpg'
import flutterCode from '~/assets/image/flutter.jpg'
import hvac2Img from '~/assets/image/photo_2023-02-17_14-45-15 (2).jpg'

const isGalleryOpen = ref(false)
const currentPhotoIndex = ref(0)
const galleryPhotos = ref<any[]>([])

const academicPhotos = [
  {
    src: atInnotech,
    alt: 'Academic Setup',
    description: 'Diving deep into Backend Architectures at Norton University.',
    classes: 'rotate-1 group-hover:translate-x-3 group-hover:-translate-y-3 group-hover:rotate-3'
  },
  {
    src: profileImage,
    alt: 'The Discipline',
    description: 'Applying real-world problem-solving to complex university projects.',
    classes: '-rotate-2 group-hover:-translate-x-4 group-hover:-translate-y-1 group-hover:-rotate-4'
  }
]

const hvacPhotos = [
  {
    src: hvacImg,
    alt: 'HVAC Hardware Maintenance',
    description: 'Diagnosing systemic failures in high-temperature environments.',
    classes: '-rotate-2 group-hover:-translate-x-4 group-hover:-translate-y-2 group-hover:-rotate-5'
  },
  {
    src: hvac2Img,
    alt: 'Early Days',
    description: 'Building resilience through hands-on troubleshooting.',
    classes: 'rotate-3 group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:rotate-0'
  }
]

const shiftPhotos = [
  {
    src: flutterCode,
    alt: 'Code Terminal',
    description: 'Writing high-performance code and building robust infrastructures.',
    classes: 'rotate-2 group-hover:translate-x-3 group-hover:-translate-y-2 group-hover:rotate-5'
  },
  {
    src: atInnotech,
    alt: 'Digital Realm Transition',
    description: 'Translating mechanical grit into binary frameworks.',
    classes: '-rotate-1 group-hover:-translate-x-3 group-hover:-translate-y-2 group-hover:-rotate-3'
  }
]

const openGallery = (photos: any[], index = 0) => {
  galleryPhotos.value = photos
  currentPhotoIndex.value = index
  currentPhotoIndex.value = index
  isGalleryOpen.value = true
  // Prevent scrolling
  if (typeof document !== 'undefined') {
    document.body.style.overflow = 'hidden'
  }
}

const closeGallery = () => {
  isGalleryOpen.value = false
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
}

const nextPhoto = () => {
  currentPhotoIndex.value = (currentPhotoIndex.value + 1) % galleryPhotos.value.length
}

const prevPhoto = () => {
  currentPhotoIndex.value = (currentPhotoIndex.value - 1 + galleryPhotos.value.length) % galleryPhotos.value.length
}

const handleKeydown = (e: KeyboardEvent) => {
  if (!isGalleryOpen.value) return
  if (e.key === 'Escape') closeGallery()
  if (e.key === 'ArrowRight') nextPhoto()
  if (e.key === 'ArrowLeft') prevPhoto()
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleKeydown)
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <div class="relative w-full px-6 pb-20 pt-8 sm:px-10 lg:px-14 lg:pt-12 xl:px-20 2xl:px-24 mx-auto max-w-[1500px]">
    
    <!-- Top Section - Identity Module -->
    <div class="flex flex-col lg:flex-row gap-10 items-start mb-24 relative xl:pl-10">
      <div class="w-full lg:w-[450px] relative shrink-0">
        <div class="hidden xl:block absolute -left-12 top-0 h-full w-[1px] bg-black/5"></div>
        <div class="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-neutral-400"></div>
        <div class="p-3 border border-black/10 bg-white/40 shadow-sm backdrop-blur-[2px]">
          <img :src="profileImage" alt="Profile" class="w-full aspect-[4/5] object-cover filter grayscale mix-blend-multiply border border-black/5 bg-black/5" />
        </div>
        <div class="absolute bottom-6 left-6 bg-black text-white text-[10px] uppercase px-3 py-1.5 flex items-center gap-2 shadow-sm">
          <span class="w-1.5 h-1.5 bg-emerald-500 animate-pulse rounded-full shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span> 
          SYS: BIOMETRIC_01
        </div>
      </div>
      
      <div class="flex-1 lg:pl-10 relative w-full pt-4">
        <h2 class="flex items-center gap-4 text-xl font-bold tracking-[0.2em] uppercase text-neutral-900 mb-10">
          <span class="h-px bg-neutral-400 w-16"></span> IDENTITY MODULE
        </h2>
        
        <div class="border border-black/8 bg-white/40 backdrop-blur-md p-8 sm:p-10 shadow-[0_18px_45px_rgba(63,41,16,0.06)] relative overflow-hidden">
          <!-- Subtle grid background for the card -->
          <div class="absolute inset-0 pointer-events-none opacity-[0.03]" style="background-image: linear-gradient(black 1px, transparent 1px), linear-gradient(90deg, black 1px, transparent 1px); background-size: 20px 20px;"></div>
          
          <div class="mb-8 relative">
            <p class="text-[10.5px] uppercase tracking-[0.2em] text-neutral-500 mb-2">USER_ID</p>
            <p class="text-3xl font-extrabold text-neutral-900 tracking-[-0.04em] font-sans">Sarat Narak (raqq)</p>
          </div>
          
          <div class="mb-4 relative pt-6 border-t border-black/8">
            <p class="text-xs uppercase tracking-[0.2em] text-neutral-800 mb-3 font-bold">The Responsible Architect</p>
            <p class="text-[15px] sm:text-[16px] text-neutral-700 leading-loose font-sans">
              "I am the eldest son and a big brother, a role that has instilled in me a deep sense of responsibility and leadership from a young age. Currently, I am iterating through my 3rd year (Semester 2) of Software Development at Norton University. My approach to engineering is simple: build with integrity, ensure structural stability, and never stop optimizing. I don't just write code; I architect digital solutions that are meant to last, carrying the same discipline I use to lead my family into every project I undertake."
            </p>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Middle Section - Academic Logs -->
    <div class="flex flex-col-reverse lg:flex-row gap-10 xl:gap-20 items-stretch mb-32 relative xl:pr-10">
      <div class="flex-1 relative lg:pt-14 w-full">
        <h2 class="flex items-center gap-4 text-xl font-bold tracking-[0.2em] uppercase text-neutral-900 mb-10 lg:pl-10">
          ACADEMIC_LOGS <span class="h-px bg-neutral-400 w-16"></span>
        </h2>
        
        <div class="bg-[#1a1b26] border border-black shadow-2xl p-6 sm:p-10 relative flex flex-col rounded-sm lg:ml-10">
          <div class="absolute -right-4 -bottom-4 w-12 h-12 border-b-2 border-r-2 border-neutral-400"></div>
          
          <div class="flex items-center justify-between mb-10 pb-4 border-b border-white/10">
            <div class="flex gap-2">
               <span class="w-3 h-3 rounded-full bg-rose-500"></span>
               <span class="w-3 h-3 rounded-full bg-amber-500"></span>
               <span class="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
            </div>
            <p class="text-[10px] text-neutral-400 tracking-[0.2em] uppercase">RUNTIME: EDU_TRACKER.SH</p>
          </div>
          
          <div class="space-y-10 text-sm">
            <div class="flex gap-5">
              <span class="text-[#7aa2f7] font-semibold text-base mt-0.5">01</span>
              <div>
                <p class="text-[11px] text-neutral-500 tracking-[0.15em] uppercase mb-2">THE FOUNDATION (Primary & High School)</p>
                <p class="text-[#c0caf5] text-[15px] leading-loose " >"My journey began with a curiosity for how things work. In my early school years, I wasn't just a student; I was a tinkerer. I developed a strong foundational discipline in local schools, where I learned that complex problems are just a series of small, logical puzzles waiting to be solved."</p>
              </div>
            </div>
            
            <div class="flex gap-5">
              <span class="text-[#7aa2f7] font-semibold text-base mt-0.5">02</span>
              <div>
                <p class="text-[11px] text-neutral-500 tracking-[0.15em] uppercase mb-2">NORTON UNIVERSITY (Bachelor of CS)</p>
                <p class="text-[#c0caf5] text-[15px] leading-loose font-['JetBrains_Mono']">"Pursuing a Bachelor of Computer Science has been the bridge between my raw curiosity and professional engineering. I am currently diving deep into Backend Architectures, Database Design, and Mobile Frameworks. My academic path is driven by one core directive: mastering the logic that powers the modern world."</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="w-full lg:w-[500px] xl:w-[600px] shrink-0 relative pt-6 mb-10 lg:mb-0">
        <div class="relative w-full aspect-[4/3] sm:aspect-[16/10] cursor-pointer group" @click="openGallery(academicPhotos, 0)">
          <!-- Click visualizer -->
          <div class="absolute -top-4 -right-4 z-20 flex items-center justify-center animate-bounce">
            <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-black/10 shadow-md text-xs font-bold uppercase tracking-widest text-[#527da5] transition-colors group-hover:bg-[#527da5] group-hover:text-white">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              View Gallery
            </span>
          </div>

          <!-- Photo Stack -->
          <div 
            v-for="(photo, index) in academicPhotos" 
            :key="index"
            class="absolute inset-0 p-2 sm:p-3 border border-black/10 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-500 ease-in-out group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
            :class="photo.classes"
            :style="{ zIndex: academicPhotos.length - index, transformOrigin: 'center bottom' }"
          >
            <img :src="photo.src" :alt="photo.alt" class="w-full h-full object-cover border border-black/5 mix-blend-normal" :class="index === 1 ? 'filter grayscale brightness-110 opacity-70' : ''" />
            
            <div class="absolute top-4 left-4 bg-black/80 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest backdrop-blur-md rounded-sm">
              0{{ index + 1 }}
            </div>
          </div>
        </div>
        
        <p class="mt-12 text-[11px] uppercase tracking-[0.2em] text-neutral-400 font-bold flex items-center justify-center gap-3 text-center">
          <span class="w-8 h-px bg-neutral-300"></span>
          Academic Visuals
          <span class="w-8 h-px bg-neutral-300"></span>
        </p>
      </div>
    </div>

    <!-- Bottom Section - Protocol -->
    <div class="flex flex-col xl:flex-row gap-14 lg:gap-20 items-start xl:pl-10 relative">
      <div class="hidden xl:block absolute -left-12 top-0 h-full w-[1px] bg-black/5"></div>
      
      <div class="w-full xl:w-[450px] shrink-0 relative flex flex-col items-center pt-8 space-y-12 mb-10 xl:mb-0">
        <!-- Hardware Stack -->
        <div class="w-full">
          <div class="relative w-full aspect-[4/3] sm:aspect-[16/10] cursor-pointer group" @click="openGallery(hvacPhotos, 0)">
            <div class="absolute -top-4 -right-4 z-20 flex items-center justify-center animate-bounce opacity-0 group-hover:opacity-100 transition-opacity">
              <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-black/10 shadow-md text-xs font-bold uppercase tracking-widest text-[#527da5]">
                View Hardware
              </span>
            </div>
            <div 
              v-for="(photo, index) in hvacPhotos" 
              :key="index"
              class="absolute inset-0 p-2 sm:p-3 border border-black/10 bg-white shadow-md transition-all duration-500 ease-in-out group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
              :class="photo.classes"
              :style="{ zIndex: hvacPhotos.length - index, transformOrigin: 'center bottom' }"
            >
              <img :src="photo.src" class="w-full h-full object-cover border border-black/5" :class="index === 1 ? photo.filter : ''" />
              <div class="absolute top-4 left-4 bg-black/80 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest backdrop-blur-md rounded-sm">0{{ index + 1 }}</div>
            </div>
          </div>
          <p class="mt-8 text-[11px] uppercase tracking-[0.2em] text-neutral-400 font-bold flex items-center justify-center gap-3">
            <span class="w-6 h-px bg-neutral-300"></span> Hardware Phase <span class="w-6 h-px bg-neutral-300"></span>
          </p>
        </div>

        <div class="py-2">
          <svg class="h-8 w-8 text-neutral-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 13l-7 7-7-7m14-8l-7 7-7-7" />
          </svg>
        </div>

        <!-- Software Stack -->
        <div class="w-full">
          <div class="relative w-full aspect-[4/3] sm:aspect-[16/10] cursor-pointer group" @click="openGallery(shiftPhotos, 0)">
            <div class="absolute -top-4 -right-4 z-20 flex items-center justify-center animate-bounce opacity-0 group-hover:opacity-100 transition-opacity">
              <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-black/10 shadow-md text-xs font-bold uppercase tracking-widest text-[#527da5]">
                View Digital
              </span>
            </div>
            <div 
              v-for="(photo, index) in shiftPhotos" 
              :key="index"
              class="absolute inset-0 p-2 sm:p-3 border border-black/10 bg-white shadow-md transition-all duration-500 ease-in-out group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
              :class="photo.classes"
              :style="{ zIndex: shiftPhotos.length - index, transformOrigin: 'center bottom' }"
            >
              <img :src="photo.src" class="w-full h-full object-cover border border-black/5" />
              <div class="absolute top-4 left-4 bg-black/80 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest backdrop-blur-md rounded-sm">0{{ index + 1 }}</div>
            </div>
          </div>
          <p class="mt-8 text-[11px] uppercase tracking-[0.2em] text-neutral-400 font-bold flex items-center justify-center gap-3">
            <span class="w-6 h-px bg-neutral-300"></span> Software Stack <span class="w-6 h-px bg-neutral-300"></span>
          </p>
        </div>
      </div>

      <div class="flex-1 w-full pt-6">
        <h2 class="flex items-center gap-4 text-xl font-bold tracking-[0.2em] uppercase text-neutral-900 mb-2">
          <span class="h-px bg-neutral-400 w-16"></span> TRANSFORMATION_PROTOCOL
        </h2>
        <p class="text-[13px] font-semibold tracking-widest text-neutral-500 mb-12 uppercase lg:pl-20">
          PROCESS: FROM HARDWARE TO CODE
        </p>
        
        <div class="space-y-12 lg:pl-20">
          <div class="relative pl-6">
            <div class="absolute left-0 top-1 text-[#7aa2f7] text-xs font-bold leading-none">>></div>
            <p class="text-[12px] uppercase tracking-[0.2em] text-[#527da5] mb-3 font-semibold">
               THE STARTING POINT (HVAC Helper)
            </p>
            <p class="text-[15px] sm:text-[16px] text-neutral-700 leading-loose font-sans">
              "Post-High School, my office was the field. I started as an HVAC Helper, diagnosing systemic failures in physical hardware and working in high-temperature environments. This wasn't just labor; it was where I forged my resilience. It taught me to stay calm under pressure and that 'fixing it' requires both sweat and a sharp mind."
            </p>
          </div>
          
          <div class="relative pl-6">
            <div class="absolute left-0 top-1 text-[#7aa2f7] text-xs font-bold leading-none">>></div>
            <p class="text-[12px] uppercase tracking-[0.2em] text-[#527da5] mb-3 font-semibold">
               THE SHIFT (Transition Vector)
            </p>
            <p class="text-[15px] sm:text-[16px] text-neutral-700 leading-loose font-sans">
              "I used the discipline—and the earnings—from hardware maintenance to fuel my migration into the digital realm. I realized that the logic used to troubleshoot a cooling system is the same logic used to debug a server. I began translating mechanical grit into binary frameworks, moving from physical pipes to high-performance Backend and DevOps infrastructures."
            </p>
          </div>

          <div class="border border-dashed border-black/20 bg-[rgba(240,235,225,0.4)] p-6 lg:p-8 relative mt-16 shadow-inner backdrop-blur-[1px]">
            <p class="text-[12px] uppercase tracking-[0.2em] text-neutral-900 flex items-center gap-3 mb-5 font-bold">
              <span class="w-4 h-4 bg-neutral-900 flex items-center justify-center rounded-sm">
                 <span class="w-1.5 h-1.5 bg-white rounded-full"></span>
              </span> 
              CURRENT STATE (Value Proposition)
            </p>
            <p class="text-[15px] sm:text-[16px] text-neutral-700 leading-loose italic border-l-[3px] border-neutral-400 pl-5 font-sans">
              "Today, I bridge the gap between hardware resilience and software precision. My background in physical labor gives me a unique 'troubleshooting grit' that most developers lack. I don't just deploy code; I ensure the infrastructure is as solid as the systems I used to fix with my hands."
            </p>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Custom Lightbox/Gallery Modal -->
    <div v-if="isGalleryOpen" class="fixed inset-0 z-[100] flex items-center justify-center bg-neutral-900/95 backdrop-blur-sm p-4 sm:p-8" @click.self="closeGallery">
      <button @click="closeGallery" class="absolute top-6 right-6 text-white/50 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full p-2" aria-label="Close Gallery">
        <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      
      <!-- Prev Button -->
      <button @click="prevPhoto" class="absolute left-4 sm:left-8 text-white/50 hover:text-white transition-colors bg-black/20 hover:bg-black/50 p-3 rounded-full backdrop-blur-md" v-if="galleryPhotos.length > 1" aria-label="Previous Photo">
        <svg class="w-6 h-6 sm:w-8 sm:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      <div class="relative w-full max-w-5xl flex flex-col items-center">
        <!-- Main Image -->
        <div class="relative w-full flex justify-center h-[50vh] sm:h-[65vh]">
          <img 
            :src="galleryPhotos[currentPhotoIndex].src" 
            :alt="galleryPhotos[currentPhotoIndex].alt" 
            class="max-w-full max-h-full object-contain shadow-2xl transition-all duration-300"
          />
        </div>
        
        <!-- Info Card -->
        <div class="mt-6 sm:mt-10 w-full max-w-2xl bg-black/40 p-6 sm:p-8 border border-white/10 backdrop-blur-xl relative overflow-hidden">
          <div class="absolute top-0 left-0 w-2 h-full bg-[#527da5]"></div>
          
          <div class="flex items-center gap-3 mb-4 text-[#527da5] text-[11px] font-bold uppercase tracking-widest">
            <span>0{{ currentPhotoIndex + 1 }}</span>
            <span class="w-6 h-px bg-[#527da5]"></span>
            <span>{{ galleryPhotos.length }} PHOTOS</span>
          </div>
          
          <h3 class="text-white text-xl sm:text-2xl font-bold tracking-tight mb-3 font-sans">{{ galleryPhotos[currentPhotoIndex].alt }}</h3>
          
          <p class="text-neutral-400 text-[14px] sm:text-[15px] leading-relaxed font-sans border-t border-white/10 pt-4">
            {{ galleryPhotos[currentPhotoIndex].description }}
          </p>
          
          <!-- Dots Indicator -->
          <div class="mt-8 flex gap-2">
            <button 
              v-for="(photo, idx) in galleryPhotos" 
              :key="idx" 
              @click="currentPhotoIndex = idx"
              class="h-1.5 transition-all duration-300 rounded-full" 
              :class="idx === currentPhotoIndex ? 'w-8 bg-white' : 'w-4 bg-white/20 hover:bg-white/40'"
              aria-label="Go to slide"
            ></button>
          </div>
        </div>
      </div>
      
      <!-- Next Button -->
      <button @click="nextPhoto" class="absolute right-4 sm:right-8 text-white/50 hover:text-white transition-colors bg-black/20 hover:bg-black/50 p-3 rounded-full backdrop-blur-md" v-if="galleryPhotos.length > 1" aria-label="Next Photo">
        <svg class="w-6 h-6 sm:w-8 sm:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  </div>
</template>
