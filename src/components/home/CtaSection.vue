<script setup>
import BaseButton from '../common/BaseButton.vue'
</script>

<template>
  <section id="kontak" class="cta">
    <div class="container">
      <div class="editorial-card cta-box">
        <p class="section-label">Kontak</p>
        <h2>Ingin berdiskusi atau berkolaborasi?</h2>
        <p class="desc">
          Tautan kontak tim yang sudah tersedia dapat dilihat langsung di halaman kontak.
        </p>
        <BaseButton to="/contact" variant="primary">Buka Halaman Kontak</BaseButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta {
  padding: var(--space-xl) 0 0;
}

.cta-box {
  padding: var(--space-lg);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-sm);
}

.cta-box:hover {
  transform: none;
}

h2 {
  font-size: clamp(2rem, 5vw, 3.75rem);
  max-width: 18ch;
  margin-top: var(--space-xs);
}

.desc {
  max-width: 52ch;
  color: var(--muted);
  margin-bottom: var(--space-xs);
}
</style>
