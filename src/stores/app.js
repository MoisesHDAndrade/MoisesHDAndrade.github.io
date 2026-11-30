import { defineStore } from 'pinia'
import { ref } from 'vue'

/**
 * Global UI state shared by both modes.
 * The interactive mode can later store progress here (e.g. visited sections).
 */
export const useAppStore = defineStore('app', () => {
  const visitedSections = ref(new Set())

  function markVisited(sectionId) {
    visitedSections.value.add(sectionId)
  }

  return { visitedSections, markVisited }
})
