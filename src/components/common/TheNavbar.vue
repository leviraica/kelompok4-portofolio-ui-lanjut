<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isMenuOpen = ref(false)

const navItems = [
  { label: 'Home', to: '/', exact: true },
  { label: 'About', to: '/about', exact: false },
  { label: 'Projects', to: '/projects', exact: false },
  { label: 'Contact', to: '/contact', exact: false },
]

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}

watch(
  () => route.fullPath,
  () => {
    isMenuOpen.value = false
  },
)
</script>

<template>
  <header class="navbar">
    <div class="container bar">
      <RouterLink to="/" class="wordmark" @click="closeMenu">
        Levi <span class="amp">&amp;</span> Saskia
      </RouterLink>

      <button
        type="button"
        class="menu-toggle"
        :class="{ 'is-open': isMenuOpen }"
        :aria-expanded="isMenuOpen"
        aria-controls="primary-navigation"
        :aria-label="isMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'"
        @click="toggleMenu"
      >
        <span class="bar-line"></span>
        <span class="bar-line"></span>
        <span class="bar-line"></span>
      </button>

      <nav
        id="primary-navigation"
        class="nav-links"
        :class="{ 'is-open': isMenuOpen }"
        aria-label="Navigasi utama"
      >
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          :active-class="item.exact ? 'router-link-active' : 'active'"
          exact-active-class="active"
          @click="closeMenu"
        >
          {{ item.label }}
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  width: 100%;
  z-index: 20;
  background-color: var(--bg);
  border-bottom: var(--border-width) solid var(--line);
}

.bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: var(--nav-height);
  gap: var(--space-sm);
}

.wordmark {
  font-family: var(--font-body);
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--text);
}

.wordmark .amp {
  display: inline-block;
  border-bottom: 2px solid var(--accent);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-links a {
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--muted);
  padding: 0.4rem 0;
  border-bottom: 2px solid transparent;
  transition:
    color 0.18s ease,
    border-color 0.18s ease;
}

.nav-links a:hover {
  color: var(--text);
  border-bottom-color: var(--line);
}

.nav-links a.active {
  color: var(--text);
  border-bottom-color: var(--accent);
}

.menu-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 42px;
  height: 42px;
  padding: 9px;
  background-color: var(--surface);
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius);
  cursor: pointer;
}

.bar-line {
  display: block;
  width: 100%;
  height: 2px;
  background-color: var(--text);
  transition:
    transform 0.2s ease,
    opacity 0.2s ease;
}

.menu-toggle.is-open .bar-line:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}

.menu-toggle.is-open .bar-line:nth-child(2) {
  opacity: 0;
}

.menu-toggle.is-open .bar-line:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

@media (max-width: 768px) {
  .menu-toggle {
    display: flex;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: flex-start;
    gap: 0;
    padding: 0.5rem 1.5rem 1.25rem;
    background-color: var(--bg);
    border-bottom: var(--border-width) solid var(--line);
  }

  .nav-links.is-open {
    display: flex;
  }

  .nav-links a {
    width: 100%;
    padding: 0.85rem 0;
    border-bottom: var(--border-width) solid var(--line);
  }

  .nav-links a:last-child {
    border-bottom-color: transparent;
  }

  .nav-links a.active {
    border-bottom: 2px solid var(--accent);
  }
}

@media (prefers-reduced-motion: reduce) {
  .nav-links a,
  .bar-line {
    transition: none;
  }
}
</style>
