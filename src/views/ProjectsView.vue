<script setup>
import BaseButton from '../components/common/BaseButton.vue'
</script>

<template>
  <section class="page">
    <div class="container">
      <div class="page-head">
        <p class="section-label">Portofolio</p>
        <h1>Daftar <span class="accent-word">Proyek</span></h1>
        <p class="lead">
          Halaman ini disiapkan untuk menampilkan daftar lengkap proyek tim beserta pencarian dan
          filter kategori.
        </p>
      </div>

      <div class="placeholder-box">
        <p class="placeholder-note">
          [Daftar proyek lengkap dan fitur filter akan dilengkapi pada tahap berikutnya.]
        </p>
        <div class="actions">
          <BaseButton to="/projects/netra-dashboard" variant="primary">
            Contoh Detail Proyek
          </BaseButton>
          <BaseButton to="/" variant="outline">Kembali ke Home</BaseButton>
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

.placeholder-note {
  color: var(--text);
  margin-bottom: var(--space-md);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}
</style>
