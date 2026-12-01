<script setup>
import { RouterLink } from 'vue-router'
import resume from '@/data/resume'
import ProfileHero from '@/components/standard/ProfileHero.vue'
import ResumeSection from '@/components/standard/ResumeSection.vue'
import ExperienceItem from '@/components/standard/ExperienceItem.vue'
const { profile, experience, iot, skills, languages, education } = resume
const year = new Date().getFullYear()
</script>

<template>
  <ProfileHero :profile="profile" show-print />

  <main class="container cv-content pb-5">
    <div class="row g-4 cv-resume-grid">
      <!-- Main column -->
      <div id="experience" class="col-lg-8 order-lg-2">
        <ResumeSection title="About" icon="bi-person">
          <p class="mb-0 fs-6">{{ profile.summary }}</p>
        </ResumeSection>

        <ResumeSection title="Career History" icon="bi-briefcase">
          <ol class="cv-timeline">
            <ExperienceItem v-for="job in experience" :key="job.id" :item="job" />
          </ol>
        </ResumeSection>

        <ResumeSection v-if="iot?.length" title="Hardware & IoT" icon="bi-cpu">
          <div v-for="item in iot" :key="item.title">
            <div class="d-flex flex-wrap justify-content-between align-items-start gap-2">
              <div>
                <h3 class="h5 mb-0">{{ item.title }}</h3>
                <div class="text-primary fw-semibold">{{ item.platform }}</div>
              </div>
              <span class="cv-period">Personal Project</span>
            </div>
            <p class="text-secondary mt-2 mb-2">{{ item.description }}</p>
            <div v-if="item.tech?.length" class="d-flex flex-wrap gap-1">
              <span v-for="t in item.tech" :key="t" class="cv-skill">{{ t }}</span>
            </div>
          </div>
        </ResumeSection>

        <ResumeSection title="Education" icon="bi-mortarboard">
          <div v-for="ed in education" :key="ed.title">
            <div class="d-flex flex-wrap justify-content-between align-items-start gap-2">
              <div>
                <h3 class="h5 mb-0">{{ ed.title }}</h3>
                <div class="text-primary fw-semibold">{{ ed.institution }}</div>
              </div>
              <span class="cv-period">{{ ed.status }}</span>
            </div>
            <p v-if="ed.note" class="text-secondary mt-2 mb-0">{{ ed.note }}</p>
          </div>
        </ResumeSection>
      </div>

      <!-- Side column -->
      <div id="skills" class="col-lg-4 order-lg-1">
        <ResumeSection title="Skills" icon="bi-tools">
          <div class="cv-skills-body">
            <div v-for="group in skills" :key="group.group" class="mb-3">
              <div class="cv-skill-group-title">{{ group.group }}</div>
              <div class="d-flex flex-wrap gap-1">
                <span v-for="s in group.items" :key="s" class="cv-skill">{{ s }}</span>
              </div>
            </div>
          </div>
        </ResumeSection>

        <ResumeSection title="Languages" icon="bi-translate">
          <ul class="list-unstyled mb-0 d-grid gap-1">
            <li v-for="lang in languages" :key="lang">
              <i class="bi bi-check2 text-primary me-2" aria-hidden="true"></i>{{ lang }}
            </li>
          </ul>
        </ResumeSection>

        <!-- <ResumeSection title="Certifications" icon="bi-patch-check">
          <ul class="list-unstyled mb-0 d-grid gap-3">
            <li v-for="cert in certifications" :key="cert.title">
              <div class="fw-semibold lh-sm">{{ cert.title }}</div>
              <div class="small text-secondary">
                {{ cert.issuer }} · {{ formatMonth(cert.date) }}
              </div>
            </li>
          </ul>
        </ResumeSection> -->
      </div>
    </div>

    <aside
      class="cv-card cv-cta d-flex flex-wrap align-items-center justify-content-between gap-3 no-print"
    >
      <div>
        <div class="fw-semibold">Want to see my work in action?</div>
        <div class="text-secondary small">
          Browse my featured projects or explore the pixel-art interactive mode.
        </div>
      </div>
      <div class="d-flex flex-wrap gap-2">
        <RouterLink :to="{ name: 'portfolio' }" class="btn btn-primary">
          <i class="bi bi-grid-1x2 me-1" aria-hidden="true"></i>View portfolio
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
</template>
