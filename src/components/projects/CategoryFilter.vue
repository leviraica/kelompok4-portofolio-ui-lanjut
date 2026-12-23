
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
  position: relative;
  padding: 0.65rem 1rem;
  background: transparent;
  border: 1px solid #39302d;
  color: #aaa19a;
  font: inherit;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.25s;
}

.filter-item:hover {
  border-color: #8f2935;
  color: #e8e3dc;
}

.filter-item.active {
  background: #bd2636;
  border-color: #bd2636;
  color: #fff0e9;
}

@media (max-width: 520px) {
  .filter {
    gap: 0.4rem;
  }

  .filter-item {
    padding: 0.55rem 0.75rem;
    font-size: 0.64rem;
  }
}
</style>
