<script setup>
import { RouterLink } from 'vue-router'
import resume from '@/data/resume'

// Placeholder "level select" built from the same resume data.
// When the game is implemented (e.g. Phaser, mounted here), each entry
// becomes a building/zone in the pixel world.
const zones = [
  { id: 'summary', label: 'About Me', count: 1 },
  { id: 'experience', label: 'Career', count: resume.experience?.length ?? 0 },
  {
    id: 'skills',
    label: 'Skills',
    count: (resume.skills ?? []).reduce((n, g) => n + g.items.length, 0),
  },
  { id: 'education', label: 'Education', count: resume.education?.length ?? 0 },
  { id: 'certifications', label: 'Certs', count: resume.certifications?.length ?? 0 },
].filter((z) => z.count > 0)
</script>

<template>
  <main class="pixel-screen d-flex align-items-center justify-content-center p-3">
    <div class="pixel-box text-center">
      <p class="pixel-blink mb-4">PLAYER 1</p>
      <h1 class="pixel-title mb-4">{{ resume.profile.name.toUpperCase() }}</h1>
      <p class="mb-4 pixel-sub">INTERACTIVE RESUME<br />COMING SOON</p>

      <ul class="list-unstyled text-start mx-auto mb-4 pixel-menu">
        <li v-for="z in zones" :key="z.id" class="d-flex justify-content-between gap-4">
          <span>▸ {{ z.label }}</span>
          <span class="pixel-dim">x{{ z.count }}</span>
        </li>
      </ul>

      <div class="d-flex flex-wrap justify-content-center gap-3">
        <RouterLink :to="{ name: 'portfolio' }" class="pixel-btn">◂ PORTFOLIO</RouterLink>
        <RouterLink :to="{ name: 'resume' }" class="pixel-btn">RESUME ▸</RouterLink>
      </div>
    </div>
  </main>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');

.pixel-screen {
  min-height: 100vh;
  background-color: #10121c;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 16px 16px;
  color: #e8e8e8;
  font-family: 'Press Start 2P', monospace;
  image-rendering: pixelated;
}

.pixel-box {
  max-width: 34rem;
  width: 100%;
  padding: 2rem 1.5rem;
  background: #1c2033;
  border: 4px solid #e8e8e8;
  box-shadow:
    0 0 0 4px #10121c,
    8px 8px 0 4px #000;
}

.pixel-title {
  font-size: clamp(1rem, 4vw, 1.5rem);
  line-height: 1.6;
  color: #ffd166;
  text-shadow: 3px 3px 0 #b5179e;
}

.pixel-sub {
  font-size: 0.7rem;
  line-height: 2;
  color: #06d6a0;
}

.pixel-menu {
  max-width: 18rem;
  font-size: 0.65rem;
  line-height: 2.4;
}

.pixel-dim {
  color: #7a80a0;
}

.pixel-blink {
  font-size: 0.6rem;
  color: #ef476f;
  animation: blink 1s steps(1) infinite;
}

.pixel-btn {
  display: inline-block;
  font-size: 0.65rem;
  padding: 0.9rem 1.2rem;
  color: #10121c;
  background: #ffd166;
  border: 3px solid #000;
  box-shadow: 4px 4px 0 #000;
  text-decoration: none;
}

.pixel-btn:hover,
.pixel-btn:focus-visible {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0 #000;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pixel-blink {
    animation: none;
  }
}
</style>
