<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'outline'].includes(value),
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: 'button',
  },
  to: {
    type: [String, Object],
    default: null,
  },
})
</script>

<template>
  <RouterLink
    v-if="to && !disabled"
    :to="to"
    class="base-btn"
    :class="`btn--${variant}`"
  >
    <slot />
  </RouterLink>
  <button
    v-else
    :type="type"
    :disabled="disabled"
    class="base-btn"
    :class="[`btn--${variant}`, { 'btn--disabled': disabled }]"
  >
    <slot />
  </button>
</template>

<style scoped>
.base-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.85rem 1.5rem;
  font-family: var(--font-body);
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  line-height: 1.2;
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius);
  cursor: pointer;
  transition:
    transform 0.18s ease,
    background-color 0.18s ease,
    border-color 0.18s ease;
}

.btn--primary {
  background-color: var(--accent);
  border-color: var(--accent);
  color: var(--on-accent);
}

.btn--primary:hover:not(:disabled) {
  background-color: #c51626;
  border-color: #c51626;
  transform: translateY(-2px);
}

.btn--outline {
  background-color: transparent;
  border-color: var(--line);
  color: var(--text);
}

.btn--outline:hover:not(:disabled) {
  background-color: var(--surface);
  border-color: var(--accent);
  transform: translateY(-2px);
}

.btn--disabled,
.base-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  pointer-events: none;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .base-btn {
    transition: none;
  }

  .btn--primary:hover:not(:disabled),
  .btn--outline:hover:not(:disabled) {
    transform: none;
  }
}
</style>
