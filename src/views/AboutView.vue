<script setup>
import BaseButton from '../components/common/BaseButton.vue'

const leviTools = [
  'Figma',
  'Laravel',
  'PHP',
  'Blade',
  'Tailwind CSS',
  'MySQL',
  'Selenium IDE',
  'Vue.js',
]
</script>

<template>
  <section class="page">
    <div class="container">
      <div class="page-head">
        <p class="section-label">Tentang Tim</p>
        <h1>Profil <span class="accent-word">Levi &amp; Saskia</span></h1>
        <p class="lead">
          Tim Kelompok 4 untuk mata kuliah UI Lanjut. Berikut ringkasan profil masing-masing anggota
          berdasarkan data yang sudah tersedia.
        </p>
      </div>

      <div class="profile-grid">
        <article class="editorial-card profile-card">
          <div class="profile-header">
            <span class="badge-initial badge-initial--accent" aria-hidden="true">L</span>
            <div>
              <h2>Levi Raica Kamaliyah</h2>
              <p class="meta">S1 Sistem Informasi — Telkom University, Kampus Jakarta</p>
              <p class="meta">Fakultas Rekayasa Industri (FRI)</p>
            </div>
          </div>

          <p class="bio">
            Mahasiswa Sistem Informasi yang tertarik merancang pengalaman digital, memahami
            kebutuhan pengguna serta bisnis, lalu menerjemahkannya ke dalam solusi sistem
            informasi yang terstruktur.
          </p>

          <div class="block">
            <h3>Minat Bidang</h3>
            <ul class="bullet-list">
              <li>UI/UX Design</li>
              <li>User Research dan Usability</li>
              <li>Business Analysis</li>
              <li>Analisis dan Perancangan Sistem Informasi</li>
            </ul>
          </div>

          <div class="block">
            <h3>Alat yang Pernah Dipakai di Proyek</h3>
            <ul class="tag-list">
              <li v-for="tool in leviTools" :key="tool" class="chip">{{ tool }}</li>
            </ul>
          </div>
        </article>

        <article class="placeholder-box profile-card">
          <div class="profile-header">
            <span class="badge-initial" aria-hidden="true">S</span>
            <div>
              <h2>Saskia</h2>
              <p class="meta">[Program studi dan afiliasi belum diisi]</p>
            </div>
          </div>

          <p class="bio">
            [Biodata singkat, peran di tim, dan minat bidang Saskia.]
          </p>

          <div class="block">
            <h3>Keahlian &amp; Alat</h3>
            <p class="meta">[Daftar keahlian dan alat Saskia belum tersedia.]</p>
          </div>
        </article>
      </div>

      <div class="actions">
        <BaseButton to="/projects" variant="primary">Lihat Proyek</BaseButton>
        <BaseButton to="/" variant="outline">Kembali ke Home</BaseButton>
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

.profile-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--space-md);
  margin-bottom: var(--space-lg);
}

.profile-card {
  padding: var(--space-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.profile-header {
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm);
}

.badge-initial {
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
  color: var(--text);
  line-height: 1;
}

.badge-initial--accent {
  border-color: var(--accent);
  color: var(--accent);
}

h2 {
  font-size: 1.65rem;
}

h3 {
  font-family: var(--font-body);
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--muted);
  margin-bottom: 0.5rem;
}

.meta {
  font-size: 0.9rem;
  color: var(--muted);
  margin-top: 0.2rem;
}

.bio {
  font-size: 0.95rem;
  color: var(--text);
}

.bullet-list {
  padding-left: 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.95rem;
  color: var(--text);
}

.tag-list {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}
</style>
