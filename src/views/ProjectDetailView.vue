<script setup>
import { useRoute } from 'vue-router'
import BaseButton from '../components/common/BaseButton.vue'

const route = useRoute()
</script>

<template>
  <section class="page">
    <div class="container">
      <div class="page-head">
        <p class="section-label">Detail Proyek</p>
        <h1>Proyek: <span class="accent-word">{{ route.params.id }}</span></h1>
        <p class="lead">
          Halaman ini akan memuat latar belakang, tujuan, peran, metode, teknologi, dokumentasi
          visual, dan hasil proyek yang dipilih.
        </p>
      </div>

      <div class="placeholder-box">
        <p class="placeholder-note">
          [Data lengkap untuk proyek dengan ID <strong>{{ route.params.id }}</strong> belum
          ditambahkan dan menunggu konfirmasi aset serta detail kontribusi.]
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

.accent-word {
  color: var(--accent);
}

.lead {
  max-width: 60ch;
  color: var(--muted);
}

.placeholder-note {
  color: var(--text);
  margin-bottom: var(--space-md);
}

.placeholder-note strong {
  font-weight: 700;
  border-bottom: 2px solid var(--accent);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}
</style>
