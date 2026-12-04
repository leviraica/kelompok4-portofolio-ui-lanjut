<script setup>
import BaseButton from '../common/BaseButton.vue'
</script>

<template>
  <section class="hero">
    <div class="container hero-wrap">
      <div class="hero-top">
        <p class="section-label">Portofolio Kelompok 4</p>
        <h1 class="hero-title">LEVI &amp; SASKIA</h1>
      </div>

      <div class="hero-grid">
        <div class="hero-copy">
          <p class="tagline">
            Halaman ini merangkum profil anggota serta proyek yang pernah kami kerjakan.
            (nanti ditambahin)
          </p>

          <div class="hero-actions">
            <BaseButton to="/projects" variant="primary">Lihat Proyek</BaseButton>
            <BaseButton to="/about" variant="outline">Tentang Tim</BaseButton>
          </div>

          <a href="#tim" class="scroll-hint">
            <span class="scroll-line" aria-hidden="true"></span>
            <span>Scroll ke bawah</span>
          </a>
        </div>

        <aside class="photo-slots" aria-label="Ruang foto anggota tim">
          <div class="editorial-card slot-card">
            <div class="initial-frame" aria-hidden="true">L</div>
            <div class="slot-meta">
              <p class="slot-name">Levi Raica Kamaliyah</p>
              <p class="slot-note">[Foto anggota menyusul]</p>
            </div>
          </div>

          <div class="editorial-card slot-card slot-card--offset">
            <div class="initial-frame initial-frame--accent" aria-hidden="true">S</div>
            <div class="slot-meta">
              <p class="slot-name">Saskia Khoirudzaki</p>
              <p class="slot-note">[Foto anggota menyusul]</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: var(--space-lg) 0 var(--space-xl);
  border-bottom: var(--border-width) solid var(--line);
}

.hero-wrap {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.hero-top {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.hero-title {
  font-family: var(--font-heading);
  font-size: clamp(3rem, 9.5vw, 7rem);
  line-height: 0.94;
  letter-spacing: 0.015em;
  color: var(--accent);
  overflow-wrap: break-word;
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: var(--space-lg);
  align-items: end;
}

.hero-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-md);
}

.tagline {
  max-width: 48ch;
  color: var(--muted);
  font-size: 1.05rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}

.scroll-hint {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: var(--space-xs);
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: var(--muted);
  transition: color 0.18s ease;
}

.scroll-hint:hover {
  color: var(--text);
}

.scroll-line {
  width: 32px;
  height: 1px;
  background-color: var(--accent);
}

.photo-slots {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-sm);
}

.slot-card {
  padding: var(--space-sm);
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.slot-card--offset {
  margin-top: var(--space-md);
}

.initial-frame {
  aspect-ratio: 4 / 5;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--bg);
  border: var(--border-width) solid var(--line);
  font-family: var(--font-heading);
  font-size: clamp(3rem, 6vw, 4.5rem);
  color: var(--text);
  line-height: 1;
}

.initial-frame--accent {
  border-color: var(--accent);
  color: var(--accent);
}

.slot-name {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text);
}

.slot-note {
  font-size: 0.8rem;
  color: var(--muted);
  margin-top: 0.15rem;
}

@media (max-width: 860px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }

  .slot-card--offset {
    margin-top: 0;
  }
}

@media (max-width: 480px) {
  .hero {
    padding: var(--space-md) 0 var(--space-lg);
  }

  .photo-slots {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .scroll-hint {
    transition: none;
  }
}
</style>
