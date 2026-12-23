
<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useProjectStore } from '../stores/projectStore.js'
import SearchBar from '../components/projects/SearchBar.vue'
import CategoryFilter from '../components/projects/CategoryFilter.vue'
import ProjectCard from '../components/projects/ProjectCard.vue'
import StatusMessage from '../components/common/StatusMessage.vue'

const router = useRouter()
const store = useProjectStore()

const {
  loading,
  error,
  searchQuery,
  selectedCategory,
  categories,
  filteredProjects,
} = storeToRefs(store)

onMounted(() => {
  if (store.projects.length === 0) store.loadProjects()
})

function openDetail(id) {
  router.push(`/projects/${id}`)
}
</script>

<template>
  <main class="projects-page">
    <div class="container">

      <header class="projects-hero">
        <div class="hero-meta">
          <span class="eyebrow">
            <span class="red-dot"></span>
            OUR CREATIVE COLLECTION
          </span>
          <span class="hero-code">LESA / 02</span>
        </div>

        <h1>
          SELECTED<br />
          <span class="outline-word">WORKS</span><span class="red-word">.</span>
        </h1>

        <div class="hero-bottom">
          <p>
            Kumpulan karya, ide, dan proses kreatif yang kami
            kembangkan menjadi pengalaman digital.
          </p>
          <span class="hero-note">IDEAS MADE VISIBLE.</span>
        </div>
      </header>

      <section class="gallery-section">
        <div class="gallery-heading">
          <div>
            <span class="eyebrow">EXPLORE OUR WORK</span>
            <h2>The <span>Gallery.</span></h2>
          </div>
          <span class="gallery-label">PROJECT ARCHIVE / 2026</span>
        </div>

        <div class="project-tools">
          <SearchBar v-model="searchQuery" />

          <CategoryFilter
            v-model="selectedCategory"
            :categories="categories"
          />
        </div>

        <div class="results-heading">
          <span>SELECTED PROJECTS</span>
          <span>
            {{ String(filteredProjects.length).padStart(2, '0') }} RESULTS
          </span>
        </div>

        <StatusMessage v-if="loading" type="loading">
          Memuat proyek...
        </StatusMessage>

        <StatusMessage v-else-if="error" type="error">
          {{ error }}
          <template #action>
            <button class="retry-button" type="button" @click="store.loadProjects()">
              Coba lagi
            </button>
          </template>
        </StatusMessage>

        <StatusMessage v-else-if="filteredProjects.length === 0" type="empty">
          Tidak ada proyek yang cocok dengan pencarianmu.
          <template #action>
            <button class="retry-button" type="button" @click="store.resetFilters()">
              Reset pencarian
            </button>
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
            :number="index + 1"
            @select="openDetail(p.id)"
          />
        </div>
      </section>

      <section class="projects-closing">
        <span class="eyebrow">MORE THAN JUST A PROJECT</span>

        <h2>
          EVERY IDEA<br />
          <span>HAS A STORY.</span>
        </h2>

        <p>
          Di balik setiap karya, selalu ada proses, eksplorasi,
          dan kolaborasi.
        </p>
      </section>

    </div>
  </main>
</template>

<style scoped>
.projects-page {
  min-height: 100vh;
  padding: clamp(4rem, 8vw, 7rem) 0 5rem;
  overflow: hidden;
  color: #e8e3dc;
}

/* HERO */
.projects-hero {
  padding-bottom: 3.5rem;
  border-bottom: 1px solid #302b29;
}

.hero-meta,
.hero-bottom,
.gallery-heading,
.results-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.eyebrow,
.hero-code,
.hero-note,
.gallery-label,
.results-heading {
  font-size: 0.67rem;
  font-weight: 700;
  letter-spacing: 0.15em;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  color: #c8bfb6;
}

.red-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #bd2636;
  box-shadow: 0 0 12px rgba(189, 38, 54, 0.5);
}

.hero-code,
.hero-note,
.gallery-label {
  color: #89817a;
}

.projects-hero h1 {
  margin: 3.5rem 0 2rem;
  color: #e8e3dc;
  font-size: clamp(4.5rem, 12vw, 9rem);
  font-weight: 900;
  line-height: 0.9;
  letter-spacing: -0.075em;
}

.outline-word {
  color: transparent;
  -webkit-text-stroke: 1px #aaa39b;
}

.red-word {
  color: #bd2636;
}

.hero-bottom {
  align-items: flex-end;
}

.hero-bottom p {
  max-width: 440px;
  color: #aaa19a;
  font-size: 0.95rem;
  line-height: 1.9;
}

.hero-note {
  text-align: right;
}

/* GALLERY */
.gallery-section {
  padding: 4rem 0 1rem;
}

.gallery-heading {
  align-items: flex-end;
  margin-bottom: 2rem;
}

.gallery-heading h2 {
  margin-top: 0.65rem;
  color: #e8e3dc;
  font-size: clamp(2.3rem, 5vw, 4rem);
  letter-spacing: -0.06em;
}

.gallery-heading h2 span {
  color: #bd2636;
}

/* TOOLS */
.project-tools {
  display: grid;
  gap: 1.3rem;
  padding: 1.5rem;
  background: #121110;
  border: 1px solid #302b29;
}

.results-heading {
  margin: 2rem 0 1rem;
  padding-bottom: 0.9rem;
  border-bottom: 1px solid #302b29;
  color: #918982;
  font-size: 0.62rem;
}

/* GRID */
.project-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.4rem;
  align-items: stretch;
}

/* BUTTON */
.retry-button {
  padding: 0.65rem 1.2rem;
  background: transparent;
  border: 1px solid #71313a;
  color: #d5a0a4;
  font: inherit;
  cursor: pointer;
  transition: 0.25s;
}

.retry-button:hover {
  background: #bd2636;
  border-color: #bd2636;
  color: #fff;
}

/* CLOSING */
.projects-closing {
  margin-top: 5rem;
  padding: 3rem 0 1rem;
  border-top: 1px solid #302b29;
}

.projects-closing h2 {
  margin: 1.5rem 0;
  color: #e8e3dc;
  font-size: clamp(3rem, 7vw, 6rem);
  line-height: 0.95;
  letter-spacing: -0.065em;
}

.projects-closing h2 span {
  color: #bd2636;
}

.projects-closing > p {
  color: #aaa19a;
  font-size: 0.9rem;
  line-height: 1.8;
}

/* RESPONSIVE */
@media (max-width: 750px) {
  .project-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .projects-page {
    padding-top: 3rem;
  }

  .projects-hero h1 {
    margin: 2.8rem 0 1.5rem;
    font-size: clamp(4rem, 17vw, 6rem);
  }

  .hero-bottom {
    align-items: flex-start;
    flex-direction: column;
  }

  .gallery-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .project-tools {
    padding: 1rem;
  }

  .results-heading {
    font-size: 0.57rem;
  }
}
</style>
