<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  title: { type: String, required: true },
  summary: { type: String, default: '' },
  category: { type: String, default: '' },
  tech: { type: Array, default: () => [] },
  number: { type: [String, Number], default: '01' },
  image: { type: String, default: '' },
})

const emit = defineEmits(['select'])

const imageError = ref(false)
const imageSrc = computed(() => {
  const raw = String(props.image || '')
    .trim()
    .replace(/\\/g, '/')
  if (!raw) return ''
  if (/^https?:\/\//i.test(raw) || raw.startsWith('/')) return raw
  return `/${raw}`
})
watch(
  () => props.image,
  () => {
    imageError.value = false
  },
)
</script>

<template>
  <article
    class="editorial-card project-card"
    role="button"
    tabindex="0"
    @click="emit('select')"
    @keydown.enter="emit('select')"
    @keydown.space.prevent="emit('select')"
  >
    <div class="project-visual">
      <div class="visual-top">
        <span>KELOMPOK 04 / PROYEK</span>
        <span>NO. {{ String(number).padStart(2, '0') }}</span>
      </div>

      <div class="visual-center">
        <img
          v-if="imageSrc && !imageError"
          :src="imageSrc"
          :alt="`Pratinjau ${title}`"
          class="cover-image"
          @error="imageError = true"
        />
        <span v-else class="cover-placeholder">Gambar menyusul</span>
      </div>

      <div class="visual-bottom">
        <span>{{ category || 'PROYEK PILIHAN' }}</span>
        <span>DETAIL ↗</span>
      </div>
    </div>

    <div class="project-information">
      <div class="project-meta">
        <span class="project-number">{{ String(number).padStart(2, '0') }}</span>
        <span class="section-label">{{ category || 'PROYEK' }}</span>
      </div>

      <h3>{{ title }}</h3>

      <p class="summary">
        {{ summary || 'Deskripsi proyek belum tersedia.' }}
      </p>

      <ul v-if="tech.length" class="tech-list" aria-label="Teknologi">
        <li v-for="item in tech" :key="item" class="chip">{{ item }}</li>
      </ul>

      <div class="project-action">
        <span>LIHAT DETAIL PROYEK</span>
        <span class="action-arrow" aria-hidden="true">↗</span>
      </div>
    </div>

    <slot />
  </article>
</template>

<style scoped>
.project-card {
  min-width: 0;
  padding: var(--space-sm);
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  cursor: pointer;
}

.project-card:hover,
.project-card:focus-visible {
  border-color: var(--accent);
}

.project-visual {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 200px;
  padding: var(--space-sm);
  background-color: var(--bg);
  border: var(--border-width) dashed var(--line);
  border-radius: var(--radius);
  transition: border-color 0.2s ease;
}

.project-card:hover .project-visual {
  border-color: var(--accent);
}

.visual-top,
.visual-bottom {
  display: flex;
  justify-content: space-between;
  gap: var(--space-xs);
  color: var(--muted);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.visual-center {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-md) 0;
}

.cover-image {
  width: 100%;
  max-height: 160px;
  object-fit: cover;
  border-radius: var(--radius);
  border: var(--border-width) solid var(--line);
}

.cover-placeholder {
  font-size: 0.85rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--muted);
}

.project-information {
  padding: 0.35rem 0.2rem 0.2rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.project-meta {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--space-sm);
}

.project-number {
  font-family: var(--font-heading);
  font-size: clamp(2rem, 3.5vw, 2.75rem);
  line-height: 0.95;
  color: var(--accent);
}

h3 {
  margin-top: 0.65rem;
  font-size: clamp(1.4rem, 2.5vw, 1.85rem);
  overflow-wrap: anywhere;
}

.summary {
  margin: 0.65rem 0 1rem;
  color: var(--muted);
  font-size: 0.95rem;
}

.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  list-style: none;
  margin-bottom: var(--space-sm);
}

.project-action {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-sm);
  margin-top: auto;
  padding-top: 0.9rem;
  border-top: var(--border-width) solid var(--line);
  color: var(--text);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.action-arrow {
  color: var(--accent);
  font-size: 1.1rem;
  transition: transform 0.2s ease;
}

.project-card:hover .action-arrow {
  transform: translate(3px, -3px);
}

@media (prefers-reduced-motion: reduce) {
  .project-visual,
  .action-arrow {
    transition: none;
  }

  .project-card:hover .action-arrow {
    transform: none;
  }
}
</style>
