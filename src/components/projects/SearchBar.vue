
<script setup>
defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: 'Cari proyek...' },
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="search-wrapper">
    <span class="search-icon" aria-hidden="true">⌕</span>

    <input
      class="search"
      type="search"
      :value="modelValue"
      :placeholder="placeholder"
      aria-label="Cari proyek"
      @input="emit('update:modelValue', $event.target.value)"
    />

    <span class="search-label">SEARCH</span>
  </div>
</template>

<style scoped>
.search-wrapper {
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
  padding: 0.2rem 1rem;
  background: #0e0d0c;
  border: 1px solid #39302d;
  transition: border-color 0.25s;
}

.search-wrapper:focus-within {
  border-color: #bd2636;
}

.search-icon {
  color: #bd5962;
  font-size: 1.8rem;
  line-height: 1;
}

.search {
  flex: 1;
  min-width: 0;
  padding: 0.9rem 0;
  background: transparent;
  border: none;
  outline: none;
  color: #e8e3dc;
  font: inherit;
  font-size: 0.9rem;
}

.search::placeholder {
  color: #77706a;
}

.search-label {
  color: #77706a;
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.15em;
}

.search::-webkit-search-cancel-button {
  cursor: pointer;
  filter: grayscale(1);
}

@media (max-width: 520px) {
  .search-label {
    display: none;
  }
}
</style>
