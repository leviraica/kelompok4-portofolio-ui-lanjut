
<template>
  <footer class="footer">
    <div class="container footer-inner">

      <div class="footer-top">
        <div>
          <RouterLink to="/" class="wordmark">
            Levi <span>&amp;</span> Saskia.
          </RouterLink>
          <p class="subtitle">Creative Portfolio — Group 04</p>
        </div>

        <span class="footer-label">DESIGN / DEVELOP / CREATE</span>
      </div>

      <nav class="footer-nav" aria-label="Navigasi footer">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/projects">Projects</RouterLink>
        <RouterLink to="/contact">Contact</RouterLink>
        <a
          href="https://github.com/leviraica"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub ↗
        </a>
      </nav>

      <div class="footer-bottom">
        <p class="copy">
          © 2026 Levi &amp; Saskia. All rights reserved.
        </p>

        <RouterLink to="/login" class="admin-access">
          <span class="lock-icon">⌑</span>
          ADMIN ACCESS
          <span class="admin-arrow">↗</span>
        </RouterLink>
      </div>

    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: var(--space-xl);
  padding: 3rem 0 1.5rem;
  background: #121110;
  border-top: 1px solid #302b29;
  color: #e8e3dc;
}

.footer-inner {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.footer-top,
.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.wordmark {
  color: #e8e3dc;
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: -0.05em;
}

.wordmark span {
  color: #bd2636;
}

.subtitle {
  margin-top: 0.45rem;
  color: #89817a;
  font-size: 0.7rem;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.footer-label {
  color: #77706a;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.15em;
}

/* NAVIGATION */
.footer-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 2rem;
  padding: 1.4rem 0;
  border-top: 1px solid #302b29;
  border-bottom: 1px solid #302b29;
}

.footer-nav a {
  color: #aaa19a;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  transition: color 0.2s;
}

.footer-nav a:hover,
.footer-nav a.router-link-active {
  color: #e8e3dc;
}

/* BOTTOM */
.copy {
  color: #77706a;
  font-size: 0.75rem;
}

.admin-access {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.65rem 0.9rem;
  border: 1px solid #39302d;
  color: #aaa19a;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  transition: all 0.25s;
}

.admin-access:hover {
  border-color: #bd2636;
  color: #e8e3dc;
}

.lock-icon,
.admin-arrow {
  color: #bd5962;
  font-size: 0.9rem;
}

.admin-arrow {
  transition: transform 0.2s;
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
    gap: 1rem 1.3rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .footer-nav a,
  .admin-access,
  .admin-arrow {
    transition: none;
  }
}
</style>
