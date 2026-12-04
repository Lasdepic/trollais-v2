<template>
  <button type="button" class="app-button" @click="emit('click')">
    <span v-if="flag" :class="['fi', `fi-${flag}`]" class="app-button__flag"></span>
    <font-awesome-icon v-else-if="icon" :icon="icon" />
    <span v-if="label">{{ label }}</span>
  </button>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  label?: string
  icon?: string
  flag?: string
}>(), {
  label: '',
  icon: '',
  flag: ''
})

const emit = defineEmits<{ click: [] }>()
</script>

<style scoped>
.app-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
  color: var(--text);
  font: inherit;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.app-button:hover {
  background: var(--accent-soft);
  border-color: var(--accent);
  color: var(--accent);
}

.app-button:active {
  background: var(--accent);
  color: var(--surface);
}

.app-button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.app-button__flag {
  border-radius: 2px;
}
</style>