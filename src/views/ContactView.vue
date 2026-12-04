<script setup>
import BaseButton from '../components/common/BaseButton.vue'
</script>

<template>
  <section class="page">
    <div class="container">
      <div class="page-head">
        <p class="section-label">Kontak</p>
        <h1>Hubungi <span class="accent-word">Levi &amp; Saskia</span></h1>
        <p class="lead">
          Berikut tautan kontak yang sudah tersedia. Informasi lain akan diperbarui setelah
          terkonfirmasi.
        </p>
      </div>

      <div class="editorial-card contact-card">
        <dl class="contact-list">
          <div class="contact-item">
            <dt>GitHub (Levi)</dt>
            <dd>
              <a
                href="https://github.com/leviraica"
                target="_blank"
                rel="noopener noreferrer"
                class="contact-link"
              >
                https://github.com/leviraica
              </a>
            </dd>
          </div>
          <div class="contact-item">
            <dt>Email</dt>
            <dd class="placeholder-text">
              [Alamat email belum tersedia — akan diisi setelah dikonfirmasi]
            </dd>
          </div>
          <div class="contact-item">
            <dt>LinkedIn</dt>
            <dd class="placeholder-text">
              [Tautan LinkedIn belum tersedia — akan diisi setelah dikonfirmasi]
            </dd>
          </div>
          <div class="contact-item">
            <dt>Kontak Saskia</dt>
            <dd class="placeholder-text">[Tautan GitHub dan kontak Saskia belum tersedia]</dd>
          </div>
        </dl>

        <div class="actions">
          <BaseButton to="/projects" variant="primary">Lihat Proyek</BaseButton>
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

.contact-card {
  padding: var(--space-lg);
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.contact-card:hover {
  transform: none;
}

.contact-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.contact-item {
  padding-bottom: var(--space-sm);
  border-bottom: var(--border-width) solid var(--line);
}

.contact-item:last-child {
  padding-bottom: 0;
  border-bottom: none;
}

.contact-item dt {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: var(--muted);
  margin-bottom: 0.35rem;
}

.contact-link {
  font-weight: 600;
  color: var(--text);
  border-bottom: 2px solid var(--accent);
  overflow-wrap: anywhere;
}

.contact-link:hover {
  background-color: var(--bg);
}

.placeholder-text {
  color: var(--muted);
  font-size: 0.95rem;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}
</style>
