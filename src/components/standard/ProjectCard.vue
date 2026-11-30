<script setup>
defineProps({
  project: { type: Object, required: true },
})

const emit = defineEmits(['preview'])

const badgeClass = {
  success: 'text-bg-success-subtle text-success-emphasis border border-success-subtle',
  primary: 'text-bg-primary-subtle text-primary-emphasis border border-primary-subtle',
  secondary: 'text-bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle',
}
</script>

<template>
  <article class="cv-project-card">
    <div class="row g-4 align-items-center">
      <!-- Device Mockup -->
      <div class="col-lg-6">
        <div
          class="cv-mockup-stage"
          :class="{ 'has-mobile': project.mobileScreenshot }"
          role="button"
          tabindex="0"
          :aria-label="`Inspect ${project.name} screenshot`"
          @click="emit('preview', project)"
          @keydown.enter.prevent="emit('preview', project)"
          @keydown.space.prevent="emit('preview', project)"
        >
          <div class="cv-browser-frame">
            <div class="cv-browser-bar">
              <span class="cv-dot cv-dot-red"></span>
              <span class="cv-dot cv-dot-yellow"></span>
              <span class="cv-dot cv-dot-green"></span>
              <span class="cv-browser-url">{{ project.name.toLowerCase() }}.app</span>
            </div>
            <div class="cv-browser-screen">
              <img
                :src="project.screenshot"
                :alt="`${project.name} web interface screenshot`"
                loading="lazy"
              />
            </div>
          </div>

          <div v-if="project.mobileScreenshot" class="cv-phone-frame">
            <div class="cv-phone-notch"></div>
            <img
              :src="project.mobileScreenshot"
              :alt="`${project.name} mobile Capacitor version screenshot`"
              loading="lazy"
            />
          </div>

          <span class="cv-mockup-zoom no-print">
            <i class="bi bi-arrows-fullscreen me-1" aria-hidden="true"></i>View larger
          </span>
        </div>
      </div>

      <!-- Details -->
      <div class="col-lg-6">
        <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
          <h3 class="h4 mb-0">{{ project.name }}</h3>
          <span
            class="badge rounded-pill fw-medium"
            :class="badgeClass[project.statusTone] || badgeClass.secondary"
          >
            {{ project.status }}
          </span>
        </div>

        <p class="text-primary fw-semibold small mb-2">{{ project.tagline }}</p>
        <p class="text-body-secondary mb-3">{{ project.description }}</p>

        <ul class="cv-highlights small mb-3">
          <li v-for="(feat, i) in project.features" :key="i">{{ feat }}</li>
        </ul>

        <div v-if="project.clientValue" class="cv-value-box mb-3">
          <div class="cv-value-label">
            <i class="bi bi-graph-up-arrow me-1" aria-hidden="true"></i>Why {{ project.name }}?
          </div>
          <p class="mb-0 small">{{ project.clientValue }}</p>
        </div>

        <div class="d-flex flex-wrap gap-1">
          <span v-for="t in project.tech" :key="t" class="cv-skill">{{ t }}</span>
        </div>
        
      </div>
    </div>
  </article>
</template>
