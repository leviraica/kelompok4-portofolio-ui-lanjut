
<script setup>
import BaseButton from '../common/BaseButton.vue'
</script>

<template>
  <section class="hero">
    <div class="container hero-wrap">
      <div class="hero-top">
        <p class="section-label">Portofolio Kelompok 4</p>

        <h1 class="hero-title">
          <span class="hero-title-main">LEVI</span>
          <span class="hero-title-accent">&amp; SASKIA</span>
        </h1>
      </div>

      <div class="hero-grid">
        <div class="hero-copy">
          <p class="tagline">
            Halaman ini merangkum profil anggota serta proyek yang pernah kami kerjakan.
          </p>

          <div class="hero-actions">
            <BaseButton to="/projects" variant="primary">
              Lihat Proyek
            </BaseButton>

            <BaseButton to="/about" variant="outline">
              Tentang Tim
            </BaseButton>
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
              <p class="slot-note">Foto anggota menyusul</p>
            </div>
          </div>

          <div class="editorial-card slot-card slot-card--offset">
            <div class="initial-frame initial-frame--accent" aria-hidden="true">
              S
            </div>

            <div class="slot-meta">
              <p class="slot-name">Saskia Khoirudzaki</p>
              <p class="slot-note">Foto anggota menyusul</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding: clamp(3rem, 6vw, 5rem) 0 clamp(4rem, 7vw, 6rem);
  border-bottom: var(--border-width) solid var(--line);
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: -180px;
  right: -100px;
  width: 480px;
  height: 480px;
  background: radial-gradient(
    circle,
    rgba(237, 28, 36, 0.12),
    transparent 70%
  );
  pointer-events: none;
}

.hero-wrap {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: clamp(2.5rem, 5vw, 4rem);
}

.hero-top {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.hero-title {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  column-gap: 0.2em;
  font-family: var(--font-heading);
  font-size: clamp(3.2rem, 10vw, 8rem);
  line-height: 0.92;
  letter-spacing: 0.015em;
  overflow-wrap: break-word;
}

.hero-title-main {
  color: #ffffff;
}

.hero-title-accent {
  color: #ed1c24;
  text-shadow: 0 0 24px rgba(237, 28, 36, 0.12);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: clamp(2rem, 5vw, 5rem);
  align-items: center;
}

.hero-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.8rem;
}

.tagline {
  max-width: 43ch;
  color: #ffffff;
  opacity: 0.8;
  font-size: clamp(1rem, 1.5vw, 1.15rem);
  line-height: 1.8;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
}

.scroll-hint {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: 0.8rem;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: #ffffff;
  transition: color 0.18s ease;
}

.scroll-hint:hover {
  color: #ed1c24;
}

.scroll-line {
  width: 36px;
  height: 2px;
  background-color: #ed1c24;
}

.photo-slots {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.slot-card {
  padding: 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background: #252529;
  border: 1px solid #39393f;
  transition:
    transform 0.25s ease,
    border-color 0.25s ease,
    background 0.25s ease;
}

.slot-card:hover {
  transform: translateY(-6px);
  border-color: #ed1c24;
  background: #2a292e;
}

.slot-card--offset {
  margin-top: 2.5rem;
}

.initial-frame {
  aspect-ratio: 4 / 5;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(145deg, #343238, #222126);
  border: 1px solid #45434a;
  font-family: var(--font-heading);
  font-size: clamp(3.5rem, 6vw, 5rem);
  color: #ffffff;
  line-height: 1;
}

.initial-frame--accent {
  background: linear-gradient(145deg, #501519, #281719);
  border-color: #ed1c24;
  color: #ff3038;
  text-shadow: 0 0 20px rgba(237, 28, 36, 0.35);
}

.slot-meta {
  padding: 0.15rem 0.2rem 0.3rem;
}

.slot-name {
  font-size: 0.9rem;
  font-weight: 700;
  color: #ffffff;
}

.slot-note {
  font-size: 0.75rem;
  color: #c2c2c2;
  margin-top: 0.35rem;
}

@media (max-width: 860px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }

  .hero-copy {
    gap: 1.4rem;
  }

  .photo-slots {
    max-width: 520px;
  }

  .slot-card--offset {
    margin-top: 1.5rem;
  }
}

@media (max-width: 480px) {
  .hero {
    padding: 2.5rem 0 3.5rem;
  }

  .hero-title {
    font-size: clamp(3rem, 12vw, 4rem);
  }

  .photo-slots {
    gap: 0.7rem;
  }

  .slot-card {
    padding: 0.6rem;
  }

  .slot-name {
    font-size: 0.8rem;
  }

  .slot-note {
    font-size: 0.7rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .scroll-hint,
  .slot-card {
    transition: none;
  }

  .slot-card:hover {
    transform: none;
  }
}
</style>
