<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { fetchProjectById } from '../services/projectService.js'
import StatusMessage from '../components/common/StatusMessage.vue'
import BaseButton from '../components/common/BaseButton.vue'

const route = useRoute()
const project = ref(null)
const loading = ref(false)
const error = ref('')
const imageError = ref(false)

const imageSrc = computed(() => {
  const raw = String(project.value?.image || '')
    .trim()
    .replace(/\\/g, '/')
  if (!raw) return ''
  if (/^https?:\/\//i.test(raw) || raw.startsWith('/')) return raw
  return `/${raw}`
})

async function loadProject(id) {
  loading.value = true
  error.value = ''
  project.value = null
  imageError.value = false
  try {
    project.value = await fetchProjectById(id)
  } catch (e) {
    error.value = e.message || 'Gagal memuat detail proyek.'
  } finally {
    loading.value = false
  }
}

watch(
  () => route.params.id,
  (newId) => {
    if (newId) loadProject(newId)
  },
  { immediate: true },
)
</script>

<template>
  <section class="page">
    <div class="container">
      <StatusMessage v-if="loading" type="loading">
        Memuat detail proyek...
      </StatusMessage>

      <StatusMessage v-else-if="error" type="error">
        {{ error }}
        <template #action>
          <div class="error-actions">
            <BaseButton variant="outline" @click="loadProject(route.params.id)">
              Coba lagi
            </BaseButton>
            <BaseButton to="/projects" variant="primary">Kembali ke Proyek</BaseButton>
          </div>
        </template>
      </StatusMessage>

      <template v-else-if="project">
        <header class="page-head">
          <p class="section-label">{{ project.category || 'Detail Proyek' }}</p>
          <h1>{{ project.title }}</h1>
          <p class="lead">{{ project.summary || 'Ringkasan proyek belum tersedia.' }}</p>
        </header>

        <div class="detail-grid">
          <div class="editorial-card cover-card">
            <img
              v-if="imageSrc && !imageError"
              :src="imageSrc"
              :alt="`Dokumentasi visual ${project.title}`"
              class="cover-image"
              @error="imageError = true"
            />
            <span v-else class="cover-text">Gambar menyusul</span>
          </div>

          <div class="editorial-card info-card">
            <div class="info-block">
              <h2>Latar Belakang</h2>
              <p v-if="project.background" class="detail-text">{{ project.background }}</p>
              <p v-else class="muted-note">[Latar belakang proyek belum ditambahkan.]</p>
            </div>

            <div class="info-block">
              <h2>Tujuan</h2>
              <p v-if="project.objective" class="detail-text">{{ project.objective }}</p>
              <p v-else class="muted-note">[Tujuan proyek belum ditambahkan.]</p>
            </div>

            <div class="info-block">
              <h2>Fitur Utama</h2>
              <ul v-if="project.features?.length" class="feature-list">
                <li v-for="feat in project.features" :key="feat">{{ feat }}</li>
              </ul>
              <p v-else class="muted-note">[Daftar fitur belum ditambahkan.]</p>
            </div>

            <div class="info-block">
              <h2>Teknologi &amp; Alat</h2>
              <ul v-if="project.tech?.length" class="chip-list">
                <li v-for="item in project.tech" :key="item" class="chip">{{ item }}</li>
              </ul>
              <p v-else class="muted-note">[Belum ada daftar teknologi.]</p>
            </div>

            <div class="info-block">
              <h2>Kontribusi Anggota</h2>
              <p v-if="project.contribution" class="detail-text">{{ project.contribution }}</p>
              <p v-else class="muted-note">[Rincian kontribusi anggota belum ditambahkan.]</p>
            </div>
          </div>
        </div>

        <div class="actions">
          <BaseButton to="/projects" variant="primary">Kembali ke Proyek</BaseButton>
          <BaseButton to="/" variant="outline">Ke Halaman Utama</BaseButton>
        </div>
      </template>
    </div>
  </section>
</template>

<style scoped>
.page {
  padding: var(--space-xl) 0 var(--space-lg);
}

.page-head {
  padding-bottom: var(--space-lg);
  margin-bottom: var(--space-lg);
  border-bottom: var(--border-width) solid var(--line);
}

h1 {
  font-size: clamp(2.2rem, 5.5vw, 4rem);
  margin: var(--space-xs) 0 var(--space-sm);
  overflow-wrap: break-word;
}

.lead {
  max-width: 60ch;
  color: var(--muted);
}

.detail-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  gap: var(--space-md);
  margin-bottom: var(--space-lg);
  align-items: start;
}

.cover-card {
  min-height: 260px;
  padding: var(--space-md);
  display: flex;
  align-items: center;
  justify-content: center;
  border-style: dashed;
}

.cover-card:hover,
.info-card:hover {
  transform: none;
}

.cover-image {
  width: 100%;
  height: auto;
  border-radius: var(--radius);
  border: var(--border-width) solid var(--line);
}

.cover-text {
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--muted);
}

.info-card {
  padding: var(--space-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.info-block h2 {
  font-family: var(--font-body);
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: var(--muted);
  margin-bottom: 0.5rem;
}

.detail-text {
  color: var(--text);
  font-size: 0.95rem;
  white-space: pre-line;
}

.feature-list {
  padding-left: 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  color: var(--text);
  font-size: 0.95rem;
}

.chip-list {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.muted-note {
  color: var(--muted);
  font-size: 0.95rem;
}

.actions,
.error-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-sm);
}

.actions {
  justify-content: flex-start;
}

@media (max-width: 780px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }
}
</style>
