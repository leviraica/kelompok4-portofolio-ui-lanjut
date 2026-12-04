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
    class="btn base-btn"
    :class="`btn--${variant}`"
  >
    <slot />
  </RouterLink>
  <button
    v-else
    :type="type"
    :disabled="disabled"
    class="btn base-btn"
    :class="[`btn--${variant}`, { 'btn--disabled': disabled }]"
  >
    <slot />
  </button>
</template>

<style scoped>
.base-btn {
  background: transparent;
  font-family: var(--font-body);
  cursor: pointer;
}

.btn--primary {
  background: var(--gold);
  color: var(--bg);
  font-weight: 500;
}

.btn--primary:hover:not(:disabled) {
  background: transparent;
  color: var(--gold);
}

.btn--outline {
  background: transparent;
  color: var(--gold);
}

.btn--outline:hover:not(:disabled) {
  background: var(--gold);
  color: var(--bg);
}

.btn--disabled,
.base-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  pointer-events: none;
}
</style>
