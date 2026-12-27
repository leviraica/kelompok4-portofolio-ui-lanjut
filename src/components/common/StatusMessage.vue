<script setup>
defineProps({
  type: { type: String, default: 'empty' }, // 'loading' | 'error' | 'empty'
})
</script>

<template>
  <div class="status" :class="type" role="status" aria-live="polite">
    <span v-if="type === 'loading'" class="spinner" aria-hidden="true"></span>
    <p><slot /></p>
    <slot name="action" />
  </div>
</template>

<style scoped>
.status {
  text-align: center;
  padding: 3.5rem 1.5rem;
  background-color: var(--surface);
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius);
  color: var(--muted);
}

.status.error {
  color: var(--text);
  border-color: var(--accent);
}

.status p {
  margin-bottom: 1rem;
}

.spinner {
  display: inline-block;
  width: 32px;
  height: 32px;
  margin-bottom: 1rem;
  border: 2px solid var(--line);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .spinner {
    animation: none;
  }
}
</style>
