<script setup>
import { computed, ref } from 'vue'
import { formatDuration, formatMonth } from '@/utils/date'

const VISIBLE = 4

const props = defineProps({
  item: { type: Object, required: true },
})

const expanded = ref(false)
const hiddenCount = computed(() => Math.max(props.item.highlights.length - VISIBLE, 0))
const icon = computed(() => (props.item.category === 'software' ? 'bi-code-slash' : 'bi-building'))
</script>

<template>
  <li class="cv-timeline-item">
    <span class="cv-timeline-dot"><i :class="['bi', icon]" aria-hidden="true"></i></span>

    <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-1">
      <div>
        <div class="d-flex flex-wrap align-items-center gap-2">
          <h3 class="h5 mb-0">{{ item.role }}</h3>
          <span
            v-if="item.employmentType"
            class="badge rounded-pill text-bg-light border text-secondary fw-medium"
          >
            {{ item.employmentType }}
          </span>
        </div>
        <div class="text-primary fw-semibold">{{ item.company }}</div>
      </div>
      <span class="cv-period">
        {{ formatMonth(item.start) }} – {{ formatMonth(item.end) }} ·
        {{ formatDuration(item.start, item.end) }}
      </span>
    </div>

    <ul class="cv-highlights mt-2" :class="{ 'no-print': item.printHighlights?.length }">
      <li
        v-for="(h, i) in item.highlights"
        v-show="expanded || i < VISIBLE"
        :key="i"
        :class="{ 'print-show': !item.printHighlights?.length && i >= VISIBLE }"
      >
        {{ h }}
      </li>
    </ul>

    <ul v-if="item.printHighlights?.length" class="cv-highlights mt-2 print-only">
      <li v-for="(h, i) in item.printHighlights" :key="i">
        {{ h }}
      </li>
    </ul>

    <button
      v-if="hiddenCount"
      type="button"
      class="btn btn-link btn-sm p-0 text-decoration-none no-print"
      :aria-expanded="expanded"
      @click="expanded = !expanded"
    >
      <i
        :class="['bi', expanded ? 'bi-chevron-up' : 'bi-chevron-down', 'me-1']"
        aria-hidden="true"
      ></i>
      {{ expanded ? 'Show less' : `Show ${hiddenCount} more` }}
    </button>

    <div v-if="item.tech?.length" class="d-flex flex-wrap gap-1 mt-2">
      <span v-for="t in item.tech" :key="t" class="cv-skill">{{ t }}</span>
    </div>
  </li>
</template>
