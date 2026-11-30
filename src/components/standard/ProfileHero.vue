<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const props = defineProps({
  profile: { type: Object, required: true },
  showPrint: { type: Boolean, default: false },
})

const route = useRoute()
const avatarFailed = ref(false)
const initials = computed(() =>
  props.profile.name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join(''),
)
const phoneHref = computed(() => `tel:${props.profile.phone?.replace(/\s+/g, '')}`)
const githubLabel = computed(() => props.profile.github?.replace(/^https?:\/\/(www\.)?/, ''))

function printResume() {
  window.print()
}
</script>

<template>
  <header class="cv-hero">
    <div class="container">
      <div
        class="cv-topbar d-flex flex-wrap justify-content-between align-items-center gap-2 no-print"
      >
        <nav class="d-flex gap-2" aria-label="Primary navigation">
          <RouterLink
            :to="{ name: 'portfolio' }"
            class="btn btn-sm"
            :class="route.name === 'portfolio' ? 'btn-light fw-semibold' : 'btn-ghost'"
          >
            <i class="bi bi-grid-1x2 me-1" aria-hidden="true"></i>Portfolio
          </RouterLink>
          <RouterLink
            :to="{ name: 'resume' }"
            class="btn btn-sm"
            :class="route.name === 'resume' ? 'btn-light fw-semibold' : 'btn-ghost'"
          >
            <i class="bi bi-file-earmark-text me-1" aria-hidden="true"></i>Resume
          </RouterLink>
        </nav>

        <div class="d-flex gap-2">
          <button v-if="showPrint" type="button" class="btn btn-ghost btn-sm" @click="printResume">
            <i class="bi bi-file-earmark-arrow-down me-1" aria-hidden="true"></i>Save PDF
          </button>
          <RouterLink :to="{ name: 'interactive' }" class="btn btn-ghost btn-sm">
            <i class="bi bi-controller me-1" aria-hidden="true"></i>Interactive mode
          </RouterLink>
        </div>
      </div>

      <div
        class="d-flex flex-column flex-md-row align-items-center align-items-md-center gap-4 pt-3 pt-md-4 text-center text-md-start"
      >
        <img
          v-if="profile.avatar && !avatarFailed"
          :src="profile.avatar"
          :alt="`Photo of ${profile.name}`"
          class="cv-avatar"
          width="152"
          height="152"
          @error="avatarFailed = true"
        />
        <div v-else class="cv-avatar cv-avatar-fallback" aria-hidden="true">{{ initials }}</div>

        <div>
          <h1 class="cv-name mb-1">{{ profile.name }}</h1>
          <p class="cv-headline mb-3">{{ profile.headline }}</p>
          <div class="d-flex flex-wrap justify-content-center justify-content-md-start gap-2">
            <a class="cv-contact-chip" :href="`mailto:${profile.email}`">
              <i class="bi bi-envelope" aria-hidden="true"></i>{{ profile.email }}
            </a>
            <a v-if="profile.phone" class="cv-contact-chip" :href="phoneHref">
              <i class="bi bi-telephone" aria-hidden="true"></i>{{ profile.phone }}
            </a>
            <a
              v-if="profile.github"
              class="cv-contact-chip"
              :href="profile.github"
              target="_blank"
              rel="noopener"
            >
              <i class="bi bi-github" aria-hidden="true"></i>{{ githubLabel }}
            </a>
            <a
              v-if="profile.linkedin"
              class="cv-contact-chip"
              :href="profile.linkedin"
              target="_blank"
              rel="noopener"
            >
              <i class="bi bi-linkedin" aria-hidden="true"></i>LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
