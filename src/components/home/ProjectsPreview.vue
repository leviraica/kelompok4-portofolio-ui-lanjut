<script setup>
import BaseButton from '../common/BaseButton.vue'

const projects = [
  {
    no: '01',
    id: 'netra-dashboard',
    title: 'NETRA Dashboard',
    tag: 'UI/UX Design',
    summary:
      'Perancangan antarmuka dashboard informasi fulfillment dengan pendekatan User-Centered Design.',
    techs: ['Figma', 'User-Centered Design', 'Wireframing', 'Usability Testing'],
    featured: true,
  },
  {
    no: '02',
    id: 'si-pilah',
    title: 'Si-Pilah',
    tag: 'Proyek Kelompok',
    summary:
      'Aplikasi web pengelolaan sampah dengan alur status Pending, Proses, dan Selesai.',
    techs: ['Laravel', 'PHP', 'Blade', 'Tailwind CSS', 'MySQL'],
    featured: false,
  },
  {
    no: '03',
    id: 'livin-mandiri',
    title: "Livin' by Mandiri (Akademik)",
    tag: 'Proyek Kelompok',
    summary:
      'Project Tugas Besar Mata Kuliah Perancangan Interaksi. Detail tugasnya blm ditambah.',
    techs: ['Figma (menunggu konfirmasi)'],
    featured: false,
  },
]
</script>

<template>
  <section id="proyek" class="section">
    <div class="container">
      <div class="section-head">
        <p class="section-label">Proyek</p>
        <h2>Proyek pilihan</h2>
      </div>

      <div class="bento-grid">
        <article
          v-for="project in projects"
          :key="project.id"
          class="editorial-card project-card"
          :class="{ 'project-card--featured': project.featured }"
        >
          <RouterLink :to="`/projects/${project.id}`" class="cover-link">
            <div class="cover-placeholder">
              <span class="cover-text">Gambar menyusul</span>
            </div>
          </RouterLink>

          <div class="project-content">
            <div class="project-meta">
              <span class="project-no">{{ project.no }}</span>
              <span class="section-label">{{ project.tag }}</span>
            </div>

            <h3>
              <RouterLink :to="`/projects/${project.id}`">{{ project.title }}</RouterLink>
            </h3>

            <p class="summary">{{ project.summary }}</p>

            <ul class="tech-list" aria-label="Teknologi dan alat">
              <li v-for="tech in project.techs" :key="tech" class="chip">
                {{ tech }}
              </li>
            </ul>
          </div>
        </article>
      </div>

      <div class="section-action">
        <BaseButton to="/projects" variant="primary">Lihat Semua Proyek</BaseButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section {
  padding: var(--space-xl) 0;
  border-bottom: var(--border-width) solid var(--line);
}

.section-head {
  margin-bottom: var(--space-lg);
}

h2 {
  font-size: clamp(2rem, 4.5vw, 3.25rem);
  margin-top: var(--space-xs);
}

.bento-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-md);
}

.project-card {
  padding: var(--space-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.project-card--featured {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  align-items: center;
  gap: var(--space-lg);
}

.cover-link {
  display: block;
}

.cover-placeholder {
  aspect-ratio: 16 / 10;
  padding: var(--space-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  background-color: var(--bg);
  border: var(--border-width) dashed var(--line);
  border-radius: var(--radius);
  transition: border-color 0.2s ease;
}

.project-card:hover .cover-placeholder {
  border-color: var(--accent);
}

.cover-text {
  font-size: 0.875rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--muted);
}

.project-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
}

.project-meta {
  width: 100%;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-sm);
}

.project-no {
  font-family: var(--font-heading);
  font-size: clamp(2.5rem, 4.5vw, 3.75rem);
  line-height: 0.95;
  color: var(--accent);
}

h3 {
  font-size: clamp(1.45rem, 2.5vw, 2rem);
}

h3 a {
  border-bottom: 2px solid transparent;
  transition: border-color 0.18s ease;
}

h3 a:hover {
  border-bottom-color: var(--accent);
}

.summary {
  font-size: 0.95rem;
  color: var(--muted);
}

.tech-list {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.section-action {
  margin-top: var(--space-lg);
}

@media (max-width: 820px) {
  .bento-grid,
  .project-card--featured {
    grid-template-columns: 1fr;
  }

  .project-card--featured {
    grid-column: auto;
    gap: var(--space-md);
  }
}

@media (prefers-reduced-motion: reduce) {
  .cover-placeholder,
  h3 a {
    transition: none;
  }
}
</style>
