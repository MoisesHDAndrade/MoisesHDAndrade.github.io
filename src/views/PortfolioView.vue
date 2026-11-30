<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import resume from '@/data/resume'
import ProfileHero from '@/components/standard/ProfileHero.vue'
import ResumeSection from '@/components/standard/ResumeSection.vue'
import ProjectCard from '@/components/standard/ProjectCard.vue'

const { profile, projects } = resume
const year = new Date().getFullYear()

const previewProject = ref(null)

function closePreview() {
  previewProject.value = null
}

function onKeydown(e) {
  if (e.key === 'Escape' && previewProject.value) {
    closePreview()
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <ProfileHero :profile="profile" />

  <main class="container cv-content pb-5">
    <ResumeSection title="About" icon="bi-person">
      <p class="mb-0 fs-6">{{ profile.summary }}</p>
    </ResumeSection>

    <ResumeSection id="projects" title="Portfolio · Featured Projects" icon="bi-grid-1x2">
      <ProjectCard
        v-for="project in projects"
        :key="project.id"
        :project="project"
        @preview="previewProject = $event"
      />
    </ResumeSection>

    <aside
      class="cv-card cv-cta d-flex flex-wrap align-items-center justify-content-between gap-3 no-print"
    >
      <div>
        <div class="fw-semibold">Want the full career history, skills, and certifications?</div>
        <div class="text-secondary small">
          View the conventional resume (with PDF export) or try the pixel-art interactive mode.
        </div>
      </div>
      <div class="d-flex flex-wrap gap-2">
        <RouterLink :to="{ name: 'resume' }" class="btn btn-primary">
          <i class="bi bi-file-earmark-text me-1" aria-hidden="true"></i>View full resume
        </RouterLink>
        <RouterLink :to="{ name: 'interactive' }" class="btn btn-outline-primary">
          <i class="bi bi-controller me-1" aria-hidden="true"></i>Interactive mode
        </RouterLink>
      </div>
    </aside>

    <footer class="text-center small text-secondary mt-4 no-print">
      © {{ year }} {{ profile.name }} · Built with Vue.js &amp; Bootstrap
    </footer>
  </main>

  <!-- Screenshot Preview Modal -->
  <div
    v-if="previewProject"
    class="cv-lightbox-backdrop no-print"
    role="dialog"
    aria-modal="true"
    :aria-label="`${previewProject.name} screenshot preview`"
    @click.self="closePreview"
  >
    <div class="cv-lightbox-dialog p-3 p-md-4">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h3 class="h5 mb-0">{{ previewProject.name }}</h3>
          <div class="small text-secondary">{{ previewProject.tagline }}</div>
        </div>
        <button
          type="button"
          class="btn btn-outline-secondary btn-sm"
          aria-label="Close preview"
          @click="closePreview"
        >
          <i class="bi bi-x-lg" aria-hidden="true"></i>
        </button>
      </div>

      <div class="row g-3 align-items-start">
        <div :class="previewProject.mobileScreenshot ? 'col-md-8' : 'col-12'">
          <img
            :src="previewProject.screenshot"
            :alt="`${previewProject.name} desktop preview`"
            class="img-fluid rounded border"
          />
        </div>
        <div v-if="previewProject.mobileScreenshot" class="col-md-4">
          <img
            :src="previewProject.mobileScreenshot"
            :alt="`${previewProject.name} mobile preview`"
            class="img-fluid rounded border"
          />
        </div>
      </div>
    </div>
  </div>
</template>
