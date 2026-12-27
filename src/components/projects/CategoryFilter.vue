<script setup>
defineProps({
  categories: { type: Array, default: () => [] },
  modelValue: { type: String, default: 'Semua' },
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="filter" role="group" aria-label="Filter kategori">
    <button
      v-for="category in categories"
      :key="category"
      type="button"
      class="filter-item"
      :class="{ active: category === modelValue }"
      :aria-pressed="category === modelValue"
      @click="emit('update:modelValue', category)"
    >
      {{ category }}
    </button>
  </div>
</template>

<style scoped>
.filter {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.filter-item {
  padding: 0.6rem 1rem;
  background-color: transparent;
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius);
  color: var(--muted);
  font-family: var(--font-body);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    border-color 0.18s ease,
    color 0.18s ease,
    background-color 0.18s ease;
}

.filter-item:hover {
  border-color: var(--accent);
  color: var(--text);
}

.filter-item.active {
  background-color: var(--accent);
  border-color: var(--accent);
  color: var(--on-accent);
}

@media (prefers-reduced-motion: reduce) {
  .filter-item {
    transition: none;
  }
}
</style>
