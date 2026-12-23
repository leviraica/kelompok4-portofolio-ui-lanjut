
<script setup>
const areas = [
  {
    no: '01',
    title: 'Desain UI/UX',
    desc: 'Menyusun alur pengguna, wireframe, dan prototipe antarmuka yang intuitif, menarik, serta mudah dipahami.',
    tag: 'DESIGN & EXPERIENCE',
  },
  {
    no: '02',
    title: 'Pengembangan Web',
    desc: 'Membangun tampilan website yang responsif dan fungsional menggunakan Vue.js, HTML, serta CSS.',
    tag: 'WEB DEVELOPMENT',
  },
  {
    no: '03',
    title: 'Analisis Sistem',
    desc: 'Mengidentifikasi kebutuhan pengguna dan merancang alur proses sebagai dasar pengembangan sistem.',
    tag: 'SYSTEM ANALYSIS',
  },
]
</script>

<template>
  <section id="layanan" class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="section-label">Fokus Kerja</p>
          <h2>Bidang yang kami pelajari</h2>
        </div>

        <p class="section-description">
          Mengeksplorasi ide, mengembangkan kemampuan, dan menerapkannya
          melalui berbagai proses kreatif dan teknis.
        </p>
      </div>

      <div class="grid">
        <article
          v-for="item in areas"
          :key="item.no"
          class="editorial-card card"
        >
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
  padding: clamp(4rem, 8vw, 7rem) 0;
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
  line-height: 1.12;
  margin-top: 0.7rem;
}

.section-description {
  max-width: 38ch;
  color: var(--muted);
  font-size: 0.9rem;
  line-height: 1.8;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.15rem;
}

.card {
  position: relative;
  min-height: 300px;
  padding: 1.6rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2.5rem;
  overflow: hidden;
  background: #222226;
  border: 1px solid #37373d;
  transition:
    transform 0.25s ease,
    background 0.25s ease,
    border-color 0.25s ease;
}

.card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 3px;
  background: var(--accent);
  transition: width 0.3s ease;
}

.card:hover {
  transform: translateY(-6px);
  background: #29282d;
  border-color: #514047;
}

.card:hover::before {
  width: 100%;
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.no {
  font-family: var(--font-heading);
  font-size: 3.5rem;
  line-height: 1;
  color: #77727a;
  transition: color 0.25s ease;
}

.card:hover .no {
  color: #e87580;
}

.arrow {
  font-size: 1.5rem;
  color: #77727a;
  transition:
    color 0.25s ease,
    transform 0.25s ease;
}

.card:hover .arrow {
  color: var(--accent);
  transform: translate(3px, -3px);
}

.card-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.8rem;
}

.tag {
  color: #d56b75;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.15em;
}

h3 {
  font-size: clamp(1.25rem, 2vw, 1.6rem);
  line-height: 1.25;
  color: var(--text);
}

.card-content p {
  color: var(--muted);
  font-size: 0.88rem;
  line-height: 1.8;
}

.card-bottom {
  display: flex;
  align-items: center;
}

.bottom-line {
  width: 38px;
  height: 2px;
  background: #514047;
  transition:
    width 0.25s ease,
    background 0.25s ease;
}

.card:hover .bottom-line {
  width: 65px;
  background: var(--accent);
}

@media (max-width: 850px) {
  .section-head {
    align-items: flex-start;
    flex-direction: column;
    gap: 1rem;
  }

  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 580px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .card {
    min-height: 260px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .card,
  .card::before,
  .no,
  .arrow,
  .bottom-line {
    transition: none;
  }

  .card:hover {
    transform: none;
  }
}
</style>
