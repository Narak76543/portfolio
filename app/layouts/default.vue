<script setup lang="ts">
import bgImage from '~/assets/image/—Pngtree—thai gold background abstract king_3644250.png'

const menuItems = ['Home', 'About', 'Projects', 'Articles']

const socials = [
  {
    label: 'Telegram',
    color: 'text-[#24A1DE]',
    href: 'https://t.me/narak_sarat',
    icon: 'M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.892-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z',
  },
  {
    label: 'GitHub',
    color: 'text-neutral-900',
    href: 'https://github.com/Narak76543',
    icon: 'M12 .5C5.65.5.5 5.66.5 12.02c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.01-.02-1.98-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.72-1.55-2.56-.29-5.24-1.28-5.24-5.71 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.05 0 0 .97-.31 3.19 1.18a11.1 11.1 0 0 1 5.8 0c2.22-1.49 3.19-1.18 3.19-1.18.63 1.58.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.44-2.68 5.41-5.24 5.7.41.36.77 1.05.77 2.11 0 1.53-.01 2.76-.01 3.14 0 .31.21.68.8.56A11.53 11.53 0 0 0 23.5 12C23.5 5.66 18.35.5 12 .5Z',
  },
  {
    label: 'LinkedIn',
    color: 'text-blue-600',
    href: 'https://www.linkedin.com/in/narak-sarat-87b60834b/',
    icon: 'M4.98 3.5C4.98 4.88 3.87 6 2.49 6A2.5 2.5 0 1 1 4.98 3.5ZM.5 8h4V23h-4ZM8 8h3.83v2.05h.05c.53-1.01 1.84-2.08 3.8-2.08 4.06 0 4.82 2.67 4.82 6.14V23h-4v-7.02c0-1.68-.03-3.84-2.34-3.84-2.35 0-2.71 1.84-2.71 3.72V23H8Z',
  },
]
</script>

<template>
  <main class="min-h-screen w-full overflow-x-hidden bg-transparent relative flex flex-col justify-between">
    <div 
      class="fixed inset-0 z-[-1] opacity-25 blur-[2px]" 
      :style="{ backgroundImage: `url(${bgImage})`, backgroundSize: 'cover', backgroundAttachment: 'fixed', backgroundPosition: 'center' }"
    ></div>
    
    <header class="relative border-b border-black/8 bg-white/90 backdrop-blur-md shadow-sm z-20">
      <div class="flex w-full items-center justify-between px-6 py-7 sm:px-10 lg:px-14 xl:px-20 2xl:px-24">
        <nav class="hidden items-center gap-9 md:flex">
          <NuxtLink
            v-for="item in menuItems"
            :key="item"
            :to="item === 'Home' ? '/' : '/' + item.toLowerCase()"
            class="text-[15px] font-medium text-neutral-600 transition hover:text-black"
            active-class="border-b-2 border-black pb-1 text-black"
            exact-active-class="border-b-2 border-black pb-1 text-black"
          >
            {{ item }}
          </NuxtLink>
        </nav>

        <div class="text-2xl font-extrabold tracking-[-0.05em] text-neutral-900">
          
        </div>

        <div class="hidden items-center gap-5 md:flex">
          <a
            v-for="social in socials"
            :key="social.label"
            :href="social.href"
            :aria-label="social.label"
            target="_blank"
            rel="noopener noreferrer"
            class="transition hover:-translate-y-0.5"
            :class="social.color"
          >
            <svg viewBox="0 0 24 24" class="h-5 w-5 fill-current">
              <path :d="social.icon" />
            </svg>
          </a>
        </div>

        <button
          type="button"
          class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 text-neutral-800 md:hidden"
          aria-label="Menu"
        >
          <span class="flex w-5 flex-col gap-1.5">
            <span class="h-0.5 w-full rounded bg-current" />
            <span class="h-0.5 w-full rounded bg-current" />
            <span class="h-0.5 w-full rounded bg-current" />
          </span>
        </button>
      </div>
    </header>

    <div class="flex-1 w-full flex flex-col">
      <slot />
    </div>

    <footer class="relative mt-8 border-t border-black/8 bg-white/90 backdrop-blur-md shadow-sm z-10 w-full">
      <div class="flex w-full flex-col gap-6 px-6 py-8 text-sm uppercase tracking-[0.14em] text-neutral-500 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-14 xl:px-20 2xl:px-24">
        <div class="text-2xl font-extrabold normal-case tracking-[-0.05em] text-neutral-900">
          CB
        </div>
        <p class="text-center">
          © 2026 Developer Portfolio. Built with precision.
        </p>
        <div class="flex flex-wrap items-center gap-8">
          <a href="https://t.me/narak_sarat" target="_blank" rel="noopener noreferrer" class="border-b border-black/20 pb-1 hover:border-black/60 transition-colors">TELEGRAM</a>
          <a href="https://github.com/Narak76543" target="_blank" rel="noopener noreferrer" class="border-b border-black/20 pb-1 hover:border-black/60 transition-colors">GitHUB</a>
          <a href="https://www.linkedin.com/in/narak-sarat-87b60834b/" target="_blank" rel="noopener noreferrer" class="border-b border-black/20 pb-1 hover:border-black/60 transition-colors">LinkeIN</a>
        </div>
      </div>
    </footer>
  </main>
</template>
