<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useProjectStore } from '../stores/projectStore.js'
import SearchBar from '../components/projects/SearchBar.vue'
import CategoryFilter from '../components/projects/CategoryFilter.vue'
import ProjectCard from '../components/projects/ProjectCard.vue'
import StatusMessage from '../components/common/StatusMessage.vue'
import BaseButton from '../components/common/BaseButton.vue'

const router = useRouter()
const store = useProjectStore()

const { loading, error, searchQuery, selectedCategory, categories, filteredProjects } =
  storeToRefs(store)

onMounted(() => {
  if (store.projects.length === 0) store.loadProjects()
})

function openDetail(id) {
  router.push(`/projects/${id}`)
}
</script>

<template>
  <section class="page">
    <div class="container">
      <header class="page-head">
        <div class="head-meta">
          <p class="section-label">Portofolio Proyek</p>
          <span class="head-code">KELOMPOK 04 / PROYEK</span>
        </div>

        <h1>Daftar <span class="accent-word">Proyek</span></h1>

        <p class="lead">
          Kumpulan proyek yang pernah kami kerjakan. Gunakan kolom pencarian atau filter kategori
          untuk melihat proyek tertentu.
        </p>
      </header>

      <div class="project-tools">
        <SearchBar v-model="searchQuery" />
        <CategoryFilter v-model="selectedCategory" :categories="categories" />
      </div>

      <div class="results-heading">
        <span>PROYEK DITAMPILKAN</span>
        <span>{{ String(filteredProjects.length).padStart(2, '0') }} HASIL</span>
      </div>

      <StatusMessage v-if="loading" type="loading">
        Memuat proyek...
      </StatusMessage>

      <StatusMessage v-else-if="error" type="error">
        {{ error }}
        <template #action>
          <BaseButton variant="outline" @click="store.loadProjects()">
            Coba lagi
          </BaseButton>
        </template>
      </StatusMessage>

      <StatusMessage v-else-if="filteredProjects.length === 0" type="empty">
        Tidak ada proyek yang cocok dengan pencarianmu.
        <template #action>
          <BaseButton variant="outline" @click="store.resetFilters()">
            Reset pencarian
          </BaseButton>
        </template>
      </StatusMessage>

      <div v-else class="project-grid">
        <ProjectCard
          v-for="(p, index) in filteredProjects"
          :key="p.id"
          :title="p.title"
          :summary="p.summary"
          :category="p.category"
          :tech="p.tech"
          :image="p.image"
          :number="index + 1"
          @select="openDetail(p.id)"
        />
      </div>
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

.head-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-sm);
}

.head-code {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--muted);
}

h1 {
  font-size: clamp(2.4rem, 6vw, 4.5rem);
  margin: var(--space-xs) 0 var(--space-sm);
}

.accent-word {
  color: var(--accent);
}

.lead {
  max-width: 60ch;
  color: var(--muted);
}

.project-tools {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  margin-bottom: var(--space-md);
}

.results-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-sm);
  padding-bottom: var(--space-xs);
  margin-bottom: var(--space-md);
  border-bottom: var(--border-width) solid var(--line);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--muted);
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--space-md);
}
</style>
