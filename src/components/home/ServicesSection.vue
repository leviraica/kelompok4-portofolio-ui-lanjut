<script setup>
const areas = [
  {
    no: '01',
    tag: 'DESIGN & EXPERIENCE',
    title: 'Desain UI/UX',
    desc: 'Menyusun alur pengguna, wireframe, dan prototipe antarmuka yang mudah dipahami.',
  },
  {
    no: '02',
    tag: 'WEB DEVELOPMENT',
    title: 'Pengembangan Web',
    desc: 'Membangun tampilan web responsif memakai Vue.js serta HTML dan CSS yang rapi.',
  },
  {
    no: '03',
    tag: 'SYSTEM ANALYSIS',
    title: 'Analisis Sistem',
    desc: 'Merapikan kebutuhan pengguna dan alur proses sebelum mulai menulis kode.',
  },
]
</script>

<template>
  <section id="layanan" class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="section-label">Fokus Kerja</p>
          <h2>Bidang yang kami pelajari<span>.</span></h2>
        </div>

        <p class="section-description">
          Pembagian fokus tim dalam merancang antarmuka, menganalisis kebutuhan, dan membangun
          aplikasi web.
        </p>
      </div>

      <div class="grid">
        <article v-for="item in areas" :key="item.no" class="editorial-card card">
          <div class="card-top">
            <span class="no">{{ item.no }}</span>
            <span class="arrow" aria-hidden="true">↗</span>
          </div>

          <div class="card-content">
            <span class="tag">{{ item.tag }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </div>

          <div class="card-bottom">
            <span class="bottom-line"></span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section {
  padding: clamp(4rem, 8vw, 6.5rem) 0;
  border-bottom: var(--border-width) solid var(--line);
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 2rem;
  margin-bottom: clamp(2rem, 4vw, 3.5rem);
}

h2 {
  max-width: 15ch;
  font-size: clamp(2rem, 4.5vw, 3.25rem);
  line-height: 1.08;
  margin-top: 0.7rem;
}

h2 span {
  color: var(--accent);
}

.section-description {
  max-width: 38ch;
  color: var(--muted);
  font-size: 0.95rem;
  line-height: 1.75;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.card {
  min-height: 280px;
  padding: var(--space-md);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.75rem;
}

.card:hover {
  border-color: var(--accent);
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.no {
  font-family: var(--font-heading);
  font-size: 2.5rem;
  line-height: 1;
  color: var(--muted);
  transition: color 0.2s ease;
}

.card:hover .no {
  color: var(--accent);
}

.arrow {
  font-size: 1.15rem;
  color: var(--muted);
  transition:
    color 0.2s ease,
    transform 0.2s ease;
}

.card:hover .arrow {
  color: var(--accent);
  transform: translate(3px, -3px);
}

.card-content {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.tag {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--muted);
}

h3 {
  font-size: 1.5rem;
}

p {
  color: var(--muted);
  font-size: 0.95rem;
}

.card-bottom {
  padding-top: 0.5rem;
}

.bottom-line {
  display: block;
  width: 36px;
  height: 2px;
  background-color: var(--line);
  transition:
    width 0.25s ease,
    background-color 0.25s ease;
}

.card:hover .bottom-line {
  width: 100%;
  background-color: var(--accent);
}

@media (max-width: 860px) {
  .section-head {
    flex-direction: column;
    align-items: flex-start;
  }

  .grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .no,
  .arrow,
  .bottom-line {
    transition: none;
  }

  .card:hover .arrow {
    transform: none;
  }
}
</style>
