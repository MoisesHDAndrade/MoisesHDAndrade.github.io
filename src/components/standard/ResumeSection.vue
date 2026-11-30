<script setup>
defineProps({
  title: { type: String, required: true },
  icon: { type: String, default: '' },
})
</script>

<template>
  <section class="cv-card mb-4">
    <h2 class="cv-card-title">
      <span v-if="icon" class="cv-card-icon"><i :class="['bi', icon]" aria-hidden="true"></i></span>
      {{ title }}
    </h2>
    <slot />
  </section>
</template>
