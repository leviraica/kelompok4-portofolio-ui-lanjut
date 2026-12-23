
<script setup>
defineProps({
  title: { type: String, required: true },
  summary: { type: String, default: '' },
  category: { type: String, default: '' },
  tech: { type: Array, default: () => [] },
  number: { type: [String, Number], default: '01' },
})

const emit = defineEmits(['select'])
</script>

<template>
  <article
    class="project-card"
    role="button"
    tabindex="0"
    @click="emit('select')"
    @keydown.enter="emit('select')"
    @keydown.space.prevent="emit('select')"
  >
    <div class="project-visual">
      <div class="visual-top">
        <span>LESA / PROJECT</span>
        <span>NO. {{ String(number).padStart(2, '0') }}</span>
      </div>

      <div class="visual-center">
        <span class="visual-symbol">✳</span>
        <span class="visual-word">CREATIVE<br />WORKS.</span>
      </div>

      <div class="visual-bottom">
        <span>{{ category || 'SELECTED PROJECT' }}</span>
        <span>EXPLORE ↗</span>
      </div>
    </div>

    <div class="project-information">
      <div class="project-meta">
        <span class="project-category">{{ category || 'PROJECT' }}</span>
        <span class="project-number">{{ String(number).padStart(2, '0') }}</span>
      </div>

      <h3>{{ title }}</h3>

      <p class="summary">
        {{ summary || 'Deskripsi proyek belum tersedia.' }}
      </p>

      <ul v-if="tech.length" class="tech-list">
        <li v-for="item in tech" :key="item">{{ item }}</li>
      </ul>

      <div class="project-action">
        <span>VIEW PROJECT DETAILS</span>
        <span class="action-arrow">↗</span>
      </div>
    </div>

    <slot />
  </article>
</template>

<style scoped>
.project-card {
  min-width: 0;
  padding: 1rem;
  background: #222226;
  border: 1px solid #37373d;
  cursor: pointer;
  transition: transform 0.3s ease, border-color 0.3s ease, background 0.3s ease;
}

.project-card:hover,
.project-card:focus-visible {
  transform: translateY(-5px);
  background: #29282d;
  border-color: rgba(225, 29, 46, 0.65);
  outline: none;
}

/* VISUAL */
.project-visual {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 245px;
  padding: 1.2rem;
  overflow: hidden;
  background: radial-gradient(
    ellipse at center,
    #493034 0%,
    #30272a 48%,
    #242226 85%
  );
  border: 1px solid #514047;
  transition: border-color 0.3s ease;
}

.project-card:hover .project-visual {
  border-color: #a34c58;
}

.project-visual::before,
.project-visual::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 180px;
  height: 180px;
  border: 1px solid rgba(232, 227, 220, 0.12);
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

.project-visual::after {
  width: 260px;
  height: 260px;
}

.visual-top,
.visual-bottom {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  color: #c1b5ad;
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.13em;
}

.visual-center {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.visual-symbol {
  color: #e45b69;
  font-size: 3rem;
}

.visual-word {
  color: #f1ebe4;
  font-size: clamp(1.8rem, 4vw, 3rem);
  font-weight: 900;
  line-height: 0.9;
  letter-spacing: -0.06em;
}

.visual-bottom span:last-child {
  color: #f07883;
}

/* INFORMATION */
.project-information {
  padding: 1.3rem 0.2rem 0.2rem;
}

.project-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.project-category {
  color: #e07882;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.project-number {
  color: #a29a94;
  font-size: 0.68rem;
}

h3 {
  margin-top: 0.7rem;
  color: #f1ebe4;
  font-size: clamp(1.5rem, 3vw, 2rem);
  line-height: 1.15;
  letter-spacing: -0.04em;
  overflow-wrap: anywhere;
}

.summary {
  margin: 0.8rem 0 1rem;
  color: #c1bab3;
  font-size: 0.87rem;
  line-height: 1.8;
}

/* TECH */
.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  padding: 0;
  margin: 0;
  list-style: none;
}

.tech-list li {
  padding: 0.4rem 0.65rem;
  color: #ddd5cd;
  background: #303035;
  border: 1px solid #45434a;
  font-size: 0.7rem;
}

/* ACTION */
.project-action {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-top: 1.3rem;
  padding-top: 1rem;
  border-top: 1px solid #414047;
  color: #b6ada5;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.12em;
}

.action-arrow {
  color: #e45b69;
  font-size: 1.2rem;
  transition: transform 0.25s ease;
}

.project-card:hover .action-arrow {
  transform: translate(3px, -3px);
}

@media (max-width: 520px) {
  .project-visual {
    min-height: 210px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .project-card,
  .project-visual,
  .action-arrow {
    transition: none;
  }

  .project-card:hover {
    transform: none;
  }
}
</style>
