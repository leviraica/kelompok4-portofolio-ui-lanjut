<script setup>
const areas = [
  {
    no: '01',
    title: 'Desain UI/UX',
    desc: 'Menyusun alur pengguna, wireframe, dan prototipe antarmuka yang mudah dipahami.',
  },
  {
    no: '02',
    title: 'Pengembangan Web',
    desc: 'Membangun tampilan web responsif memakai Vue.js serta HTML dan CSS yang rapi.',
  },
  {
    no: '03',
    title: 'Analisis Sistem',
    desc: 'Merapikan kebutuhan pengguna dan alur proses sebelum mulai menulis kode.',
  },
]
</script>

<template>
  <section id="layanan" class="section">
    <div class="container">
      <div class="section-head">
        <p class="section-label">Fokus Kerja</p>
        <h2>Bidang yang kami pelajari</h2>
      </div>
      <div class="grid">
        <article v-for="item in areas" :key="item.no" class="editorial-card card">
          <span class="no">{{ item.no }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
        </article>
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

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--space-md);
}

.card {
  padding: var(--space-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.no {
  font-family: var(--font-heading);
  font-size: 2.25rem;
  line-height: 1;
  color: var(--muted);
  transition: color 0.2s ease;
}

.card:hover .no {
  color: var(--accent);
}

h3 {
  font-size: 1.5rem;
  margin-top: var(--space-xs);
}

p {
  color: var(--muted);
  font-size: 0.95rem;
}

@media (prefers-reduced-motion: reduce) {
  .no {
    transition: none;
  }
}
</style>
