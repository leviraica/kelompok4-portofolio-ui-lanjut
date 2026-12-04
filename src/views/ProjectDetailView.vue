<script setup>
import { useRoute } from 'vue-router'
import BaseButton from '../components/common/BaseButton.vue'

const route = useRoute()
</script>

<template>
  <section class="page">
    <div class="container">
      <p class="section-label">Detail Proyek</p>
      <h1>Proyek: {{ route.params.id }}</h1>
      <p class="lead">
        Halaman ini akan memuat latar belakang, tujuan, fitur, teknologi, dokumentasi visual, dan
        kontribusi anggota untuk proyek yang dipilih.
      </p>
      <div class="placeholder-card">
        <p class="placeholder-note">
          Data lengkap untuk proyek dengan ID <strong>{{ route.params.id }}</strong> akan
          ditambahkan pada tahap berikutnya.
        </p>
        <div class="actions">
          <BaseButton to="/projects" variant="primary">Kembali ke Proyek</BaseButton>
          <BaseButton to="/" variant="outline">Ke Halaman Utama</BaseButton>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.page {
  min-height: 75vh;
  padding: calc(var(--nav-height) + var(--space-xl)) 0 var(--space-xl);
}

h1 {
  font-size: clamp(2rem, 4vw, 3rem);
  margin: var(--space-xs) 0 var(--space-sm);
}

.lead {
  max-width: 600px;
  color: var(--muted);
  margin-bottom: var(--space-lg);
}

.placeholder-card {
  padding: var(--space-lg);
  background: var(--bg-soft);
  border: 1px solid var(--line);
}

.placeholder-note {
  color: var(--muted);
  margin-bottom: var(--space-md);
}

.placeholder-note strong {
  color: var(--gold);
  font-weight: 500;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}
</style>
