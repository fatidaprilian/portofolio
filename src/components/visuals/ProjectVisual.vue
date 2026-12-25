<script setup>
import { computed } from 'vue'
import SchematicAuraSqm from './SchematicAuraSqm.vue'
import SchematicCredentialChain from './SchematicCredentialChain.vue'
import SchematicNeuroSymbolic from './SchematicNeuroSymbolic.vue'

const props = defineProps({
  project: { type: Object, required: true },
  lang: { type: String, default: 'id' },
  compact: { type: Boolean, default: false },
  imgAttr: { type: Boolean, default: false },
  interactive: { type: Boolean, default: true },
  eager: { type: Boolean, default: false }
})

const schematicComponent = computed(() => {
  switch (props.project?.schematic) {
    case 'aura-sqm':
      return SchematicAuraSqm
    case 'credential-chain':
      return SchematicCredentialChain
    case 'neuro-symbolic':
      return SchematicNeuroSymbolic
    default:
      return null
  }
})
</script>

<template>
  <img
    v-if="project.screenshot"
    :data-work-img="imgAttr ? '' : undefined"
    :src="project.screenshot"
    :alt="project.title"
    class="w-full h-full object-cover will-change-transform"
    :loading="eager ? 'eager' : 'lazy'"
    decoding="async"
  />
  <component
    v-else-if="schematicComponent"
    :is="schematicComponent"
    :lang="lang"
    :compact="compact"
    :interactive="interactive"
  />
  <div
    v-else
    class="w-full h-full flex items-center justify-center bg-[var(--surface-subtle)] text-2xl sm:text-4xl font-black text-[var(--ink-muted)] font-mono"
  >
    {{ project.title.substring(0, 2).toUpperCase() }}
  </div>
</template>
