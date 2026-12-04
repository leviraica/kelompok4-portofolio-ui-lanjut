<script setup>
import BaseButton from '../components/common/BaseButton.vue'
</script>

<template>
  <section class="page">
    <div class="container">
      <p class="section-label">Portofolio</p>
      <h1>Daftar Proyek</h1>
      <p class="lead">
        Halaman ini akan menampilkan daftar proyek tim beserta fitur pencarian, filter kategori,
        dan tautan ke halaman detail masing-masing proyek.
      </p>
      <div class="placeholder-card">
        <p class="placeholder-note">Daftar proyek akan ditambahkan pada tahap berikutnya.</p>
        <div class="actions">
          <BaseButton to="/projects/contoh" variant="primary">Contoh Detail Proyek</BaseButton>
          <BaseButton to="/" variant="outline">Kembali ke Home</BaseButton>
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

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}
</style>
