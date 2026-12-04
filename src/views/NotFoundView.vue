<script setup>
import BaseButton from '../components/common/BaseButton.vue'
</script>

<template>
  <section class="page">
    <div class="container">
      <div class="editorial-card not-found">
        <p class="error-code">404</p>
        <p class="section-label">Halaman Tidak Tersedia</p>
        <h1>Halaman Tidak Ditemukan</h1>
        <p class="lead">Alamat yang Anda buka tidak tersedia atau sudah dipindahkan.</p>
        <div class="actions">
          <BaseButton to="/" variant="primary">Kembali ke Home</BaseButton>
          <BaseButton to="/projects" variant="outline">Lihat Proyek</BaseButton>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.page {
  padding: var(--space-xl) 0 var(--space-lg);
}

.not-found {
  padding: var(--space-xl) var(--space-lg);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-xs);
}

.not-found:hover {
  transform: none;
}

.error-code {
  font-family: var(--font-heading);
  font-size: clamp(4rem, 12vw, 7rem);
  line-height: 0.95;
  color: var(--accent);
}

h1 {
  font-size: clamp(2rem, 5vw, 3.25rem);
  margin-top: var(--space-xs);
}

.lead {
  max-width: 48ch;
  margin: var(--space-xs) 0 var(--space-md);
  color: var(--muted);
}

.actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: var(--space-sm);
}
</style>
