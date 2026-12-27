<script setup>
import { computed, onMounted, reactive } from 'vue'
import { storeToRefs } from 'pinia'
import { useMemberStore } from '../../stores/memberStore.js'
import BaseButton from '../common/BaseButton.vue'

const store = useMemberStore()
const { members } = storeToRefs(store)
const brokenPhotos = reactive({})

onMounted(() => {
  if (store.members.length === 0) store.loadMembers()
})

const fallbackSlots = [
  { id: 'levi', name: 'Levi Raica Kamaliyah', initial: 'L', photo: '' },
  { id: 'saskia', name: 'Saskia Khoirudzaki', initial: 'S', photo: '' },
]

const memberSlots = computed(() => {
  if (members.value.length > 0) {
    return members.value.slice(0, 2).map((m, idx) => ({
      id: m.id ?? idx,
      name: m.name || `Anggota ${idx + 1}`,
      initial: m.name ? m.name.charAt(0).toUpperCase() : '?',
      photo: m.photo || '',
    }))
  }
  return fallbackSlots
})
</script>

<template>
  <section class="hero">
    <div class="container hero-wrap">
      <div class="hero-top">
        <p class="section-label">Portofolio Kelompok 4</p>

        <h1 class="hero-title">
          <span class="hero-title-main">LEVI</span>
          <span class="hero-title-accent">&amp; SASKIA</span>
        </h1>
      </div>

      <div class="hero-grid">
        <div class="hero-copy">
          <p class="tagline">
            Halaman ini merangkum profil anggota serta proyek yang pernah kami kerjakan.
          </p>

          <div class="hero-actions">
            <BaseButton to="/projects" variant="primary">
              Lihat Proyek
            </BaseButton>

            <BaseButton to="/about" variant="outline">
              Tentang Tim
            </BaseButton>
          </div>

          <a href="#tim" class="scroll-hint">
            <span class="scroll-line" aria-hidden="true"></span>
            <span>Scroll ke bawah</span>
          </a>
        </div>

        <aside class="photo-slots" aria-label="Ruang foto anggota tim">
          <div
            v-for="(slot, index) in memberSlots"
            :key="slot.id"
            class="editorial-card slot-card"
            :class="{ 'slot-card--offset': index === 1 }"
          >
            <div
              class="initial-frame"
              :class="{ 'initial-frame--accent': index === 1 }"
              :aria-hidden="!slot.photo || brokenPhotos[slot.id]"
            >
              <img
                v-if="slot.photo && !brokenPhotos[slot.id]"
                :src="slot.photo"
                :alt="`Foto ${slot.name}`"
                class="slot-photo"
                @error="brokenPhotos[slot.id] = true"
              />
              <span v-else>{{ slot.initial }}</span>
            </div>

            <div class="slot-meta">
              <p class="slot-name">{{ slot.name }}</p>
              <p v-if="!slot.photo || brokenPhotos[slot.id]" class="slot-note">
                Foto anggota menyusul
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding: clamp(3rem, 6vw, 5rem) 0 clamp(4rem, 7vw, 6rem);
  border-bottom: var(--border-width) solid var(--line);
  overflow: hidden;
}

.hero-wrap {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: clamp(2.5rem, 5vw, 4rem);
}

.hero-top {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.hero-title {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  column-gap: 0.2em;
  font-family: var(--font-heading);
  font-size: clamp(3.2rem, 10vw, 7.5rem);
  line-height: 0.92;
  letter-spacing: 0.015em;
  overflow-wrap: break-word;
}

.hero-title-main {
  color: var(--text);
}

.hero-title-accent {
  color: var(--accent);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: var(--space-lg);
  align-items: end;
}

.hero-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-md);
}

.tagline {
  max-width: 48ch;
  color: var(--muted);
  font-size: 1.05rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}

.scroll-hint {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: var(--space-xs);
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: var(--muted);
  transition: color 0.18s ease;
}

.scroll-hint:hover {
  color: var(--text);
}

.scroll-line {
  width: 32px;
  height: 1px;
  background-color: var(--accent);
}

.photo-slots {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-sm);
}

.slot-card {
  padding: var(--space-sm);
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.slot-card--offset {
  margin-top: var(--space-md);
}

.initial-frame {
  aspect-ratio: 4 / 5;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background-color: var(--bg);
  border: var(--border-width) solid var(--line);
  font-family: var(--font-heading);
  font-size: clamp(3rem, 6vw, 4.5rem);
  color: var(--text);
  line-height: 1;
}

.initial-frame--accent {
  border-color: var(--accent);
  color: var(--accent);
}

.slot-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.slot-name {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text);
}

.slot-note {
  font-size: 0.8rem;
  color: var(--muted);
  margin-top: 0.15rem;
}

@media (max-width: 860px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }

  .slot-card--offset {
    margin-top: 0;
  }
}

@media (max-width: 480px) {
  .hero {
    padding: var(--space-md) 0 var(--space-lg);
  }

  .photo-slots {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .scroll-hint {
    transition: none;
  }
}
</style>
