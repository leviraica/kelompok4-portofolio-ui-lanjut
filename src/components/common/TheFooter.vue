<template>
  <footer class="footer">
    <div class="container footer-inner">
      <div class="footer-top">
        <RouterLink to="/" class="wordmark">Levi &amp; Saskia</RouterLink>
        <p class="subtitle">Portofolio Kelompok 4</p>
      </div>

      <nav class="footer-nav" aria-label="Navigasi footer">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/projects">Projects</RouterLink>
        <RouterLink to="/contact">Contact</RouterLink>
        <a href="https://github.com/leviraica" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </nav>

      <p class="copy">&copy; 2026 Levi &amp; Saskia. Dibuat dengan Vue.js.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: var(--space-xl);
  padding: var(--space-lg) 0;
  background-color: var(--surface);
  border-top: var(--border-width) solid var(--line);
}

.footer-inner {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.footer-top {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-xs);
}

.wordmark {
  font-family: var(--font-body);
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--text);
}

.subtitle {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: var(--muted);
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
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--text);
  border-bottom: 2px solid transparent;
  transition: border-color 0.18s ease;
}

.footer-nav a:hover {
  border-bottom-color: var(--accent);
}

.copy {
  font-size: 0.875rem;
  color: var(--muted);
}

@media (prefers-reduced-motion: reduce) {
  .footer-nav a {
    transition: none;
  }
}
</style>
