<script setup>
defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: 'Cari proyek...' },
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="search-wrapper">
    <span class="search-label" aria-hidden="true">CARI</span>

    <input
      class="search"
      type="search"
      :value="modelValue"
      :placeholder="placeholder"
      aria-label="Cari proyek"
      @input="emit('update:modelValue', $event.target.value)"
    />
  </div>
</template>

<style scoped>
.search-wrapper {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  width: 100%;
  padding: 0.15rem 1rem;
  background-color: var(--surface);
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius);
  transition: border-color 0.2s ease;
}

.search-wrapper:focus-within {
  border-color: var(--accent);
}

.search-label {
  color: var(--muted);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.search {
  flex: 1;
  min-width: 0;
  padding: 0.85rem 0;
  background: transparent;
  border: none;
  outline: none;
  color: var(--text);
  font-family: var(--font-body);
  font-size: 0.95rem;
}

.search::placeholder {
  color: var(--muted);
}

.search::-webkit-search-cancel-button {
  cursor: pointer;
}

@media (prefers-reduced-motion: reduce) {
  .search-wrapper {
    transition: none;
  }
}
</style>
