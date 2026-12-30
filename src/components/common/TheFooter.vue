<template>
  <footer class="footer">
    <div class="container footer-inner">
      <div class="footer-top">
        <div>
          <RouterLink to="/" class="wordmark">
            Levi <span class="amp">&amp;</span> Saskia
          </RouterLink>
          <p class="subtitle">Portofolio Kelompok 4 — UI Lanjut</p>
        </div>

        <span class="footer-label">DESAIN / WEB / ANALISIS</span>
      </div>

      <nav class="footer-nav" aria-label="Navigasi footer">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/projects">Projects</RouterLink>
        <RouterLink to="/contact">Contact</RouterLink>
        <a href="https://github.com/leviraica/kelompok4-portofolio-ui-lanjut" target="_blank" rel="noopener noreferrer">
          GitHub ↗
        </a>
      </nav>

      <div class="footer-bottom">
        <p class="copy">&copy; 2026 Levi &amp; Saskia. Dibuat dengan Vue.js.</p>

        <RouterLink to="/login" class="admin-access">
          <span>ADMIN ACCESS</span>
          <span class="admin-arrow" aria-hidden="true">↗</span>
        </RouterLink>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: var(--space-xl);
  padding: var(--space-lg) 0 var(--space-md);
  background-color: var(--surface);
  border-top: var(--border-width) solid var(--line);
  color: var(--text);
}

.footer-inner {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.footer-top,
.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-sm);
}

.wordmark {
  font-family: var(--font-body);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text);
}

.wordmark .amp {
  display: inline-block;
  border-bottom: 2px solid var(--accent);
}

.subtitle {
  margin-top: 0.35rem;
  color: var(--muted);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.footer-label {
  color: var(--muted);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.16em;
}

.footer-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.75rem;
  padding: var(--space-sm) 0;
  border-top: var(--border-width) solid var(--line);
  border-bottom: var(--border-width) solid var(--line);
}

.footer-nav a {
  color: var(--text);
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  border-bottom: 2px solid transparent;
  transition: border-color 0.18s ease;
}

.footer-nav a:hover,
.footer-nav a.router-link-active {
  border-bottom-color: var(--accent);
}

.copy {
  color: var(--muted);
  font-size: 0.85rem;
}

.admin-access {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 0.9rem;
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius);
  color: var(--muted);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  transition:
    border-color 0.2s ease,
    color 0.2s ease;
}

.admin-access:hover {
  border-color: var(--accent);
  color: var(--text);
}

.admin-arrow {
  color: var(--accent);
  transition: transform 0.2s ease;
}

.admin-access:hover .admin-arrow {
  transform: translate(2px, -2px);
}

@media (max-width: 600px) {
  .footer-top,
  .footer-bottom {
    align-items: flex-start;
    flex-direction: column;
  }

  .footer-label {
    display: none;
  }

  .footer-nav {
    gap: 0.85rem 1.25rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .footer-nav a,
  .admin-access,
  .admin-arrow {
    transition: none;
  }

  .admin-access:hover .admin-arrow {
    transform: none;
  }
}
</style>
