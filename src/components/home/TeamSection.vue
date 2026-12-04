<script setup>
import BaseButton from '../common/BaseButton.vue'

const members = [
  {
    initial: 'L',
    name: 'Levi Raica Kamaliyah',
    affiliation: 'S1 Sistem Informasi — Telkom University Kampus Jakarta',
    summary:
      'Tertarik pada desain UI/UX, riset pengguna, analisis bisnis, dan perancangan sistem informasi.',
    skills: ['UI/UX Design', 'User Research', 'Business Analysis', 'Figma', 'Vue.js'],
  },
  {
    initial: 'S',
    name: 'Saskia Khoirudzaki',
    affiliation: '[Data program studi belum diisi]',
    summary: '[Profil singkat, peran, dan bidang fokus Saskia.]',
    skills: ['[Keahlian belum diisi]'],
  },
]
</script>

<template>
  <section id="tim" class="section">
    <div class="container">
      <div class="section-head">
        <p class="section-label">Tim Kami</p>
        <h2>Anggota di balik portofolio ini</h2>
        <p class="intro">
           anggota yang berkolaborasi menyusun proyek portofolio ini.
        </p>
      </div>

      <div class="grid">
        <article v-for="member in members" :key="member.name" class="editorial-card member">
          <div class="member-top">
            <span class="monogram" aria-hidden="true">{{ member.initial }}</span>
            <div>
              <h3>{{ member.name }}</h3>
              <p class="affiliation">{{ member.affiliation }}</p>
            </div>
          </div>

          <p class="summary">{{ member.summary }}</p>

          <ul class="chip-list" aria-label="Keahlian dan bidang fokus">
            <li v-for="skill in member.skills" :key="skill" class="chip">
              {{ skill }}
            </li>
          </ul>
        </article>
      </div>

      <div class="section-action">
        <BaseButton to="/about" variant="outline">Lihat Profil Lengkap</BaseButton>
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
  margin: var(--space-xs) 0 var(--space-xs);
}

.intro {
  max-width: 56ch;
  color: var(--muted);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: var(--space-md);
}

.member {
  padding: var(--space-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.member-top {
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm);
}

.monogram {
  flex-shrink: 0;
  width: 54px;
  height: 54px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: var(--bg);
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius);
  font-family: var(--font-heading);
  font-size: 1.75rem;
  color: var(--accent);
  line-height: 1;
  transition: border-color 0.2s ease;
}

.member:hover .monogram {
  border-color: var(--accent);
}

h3 {
  font-size: 1.5rem;
}

.affiliation {
  margin-top: 0.25rem;
  font-size: 0.875rem;
  color: var(--muted);
}

.summary {
  color: var(--text);
  font-size: 0.95rem;
}

.chip-list {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: auto;
}

.section-action {
  margin-top: var(--space-lg);
}

@media (prefers-reduced-motion: reduce) {
  .monogram {
    transition: none;
  }
}
</style>
