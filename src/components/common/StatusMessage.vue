<script setup>
defineProps({
  type: { type: String, default: 'empty' }, // 'loading' | 'error' | 'empty'
})
</script>

<template>
  <div class="status" :class="type" role="status" aria-live="polite">
    <span v-if="type === 'loading'" class="spinner"></span>
    <p><slot /></p>
    <slot name="action" />
  </div>
</template>

<style scoped>
.status {
  text-align: center;
  padding: 4rem 1rem;
  color: var(--muted, #9a9fb2);
}
.status.error {
  color: #e57373;
}
.status p {
  margin-bottom: 1rem;
}
.spinner {
  display: inline-block;
  width: 32px;
  height: 32px;
  margin-bottom: 1rem;
  border: 2px solid var(--line, rgba(201, 169, 97, 0.25));
  border-top-color: var(--gold, #c9a961);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>