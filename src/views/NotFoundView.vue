<script setup>
import BaseButton from '../components/common/BaseButton.vue'
</script>

<template>
  <section class="page">
    <div class="container not-found">
      <p class="section-label">404</p>
      <h1>Halaman Tidak Ditemukan</h1>
      <p class="lead">Maaf, halaman yang Anda tuju tidak tersedia atau telah dipindahkan.</p>
      <div class="actions">
        <BaseButton to="/" variant="primary">Kembali ke Home</BaseButton>
        <BaseButton to="/projects" variant="outline">Lihat Proyek</BaseButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.page {
  min-height: 75vh;
  padding: calc(var(--nav-height) + var(--space-xl)) 0 var(--space-xl);
  display: flex;
  align-items: center;
}

.not-found {
  text-align: center;
}

h1 {
  font-size: clamp(2rem, 5vw, 3.2rem);
  margin: var(--space-xs) 0 var(--space-sm);
}

.lead {
  max-width: 500px;
  margin: 0 auto var(--space-lg);
  color: var(--muted);
}

.actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: var(--space-sm);
}
</style>
