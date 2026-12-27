<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore.js'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const username = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

async function submit() {
  error.value = ''

  if (!username.value.trim() || !password.value) {
    error.value = 'Username dan password wajib diisi.'
    return
  }

  loading.value = true
  try {
    await auth.login(username.value.trim(), password.value)
    router.push(route.query.redirect || '/admin')
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="page">
    <div class="container">
      <form class="editorial-card card" novalidate @submit.prevent="submit">
        <p class="section-label">Admin</p>
        <h1>Masuk</h1>
        <p class="intro">Halaman ini khusus Levi dan Saskia untuk mengelola isi website.</p>

        <label>
          Username
          <input v-model="username" type="text" autocomplete="username" />
        </label>

        <label>
          Password
          <input v-model="password" type="password" autocomplete="current-password" />
        </label>

        <p v-if="error" class="msg" role="alert">{{ error }}</p>

        <button class="btn" type="submit" :disabled="loading">
          {{ loading ? 'Memeriksa...' : 'Masuk' }}
        </button>

        <RouterLink to="/" class="back">Kembali ke website</RouterLink>
      </form>
    </div>
  </section>
</template>

<style scoped>
.page {
  padding: var(--space-xl) 0 var(--space-lg);
}

.card {
  display: grid;
  gap: 1.2rem;
  max-width: 460px;
  margin: 0 auto;
  padding: var(--space-lg);
}

.card:hover {
  transform: none;
}

h1 {
  font-size: clamp(2rem, 5vw, 2.75rem);
}

.intro {
  color: var(--muted);
  font-size: 0.95rem;
}

label {
  display: grid;
  gap: 0.45rem;
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--muted);
}

input {
  padding: 0.8rem 1rem;
  background-color: var(--bg);
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius);
  color: var(--text);
  font: inherit;
}

input:focus {
  outline: none;
  border-color: var(--accent);
}

.msg {
  padding: 0.75rem 1rem;
  font-size: 0.9rem;
  color: var(--text);
  background-color: var(--bg);
  border: var(--border-width) solid var(--accent);
  border-radius: var(--radius);
}

.btn {
  padding: 0.85rem 1.5rem;
  background-color: var(--accent);
  border: var(--border-width) solid var(--accent);
  border-radius: var(--radius);
  color: var(--on-accent);
  font-family: var(--font-body);
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
}

.btn:hover:not(:disabled) {
  background-color: #c51626;
  border-color: #c51626;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.back {
  text-align: center;
  font-size: 0.85rem;
  color: var(--muted);
}

.back:hover {
  color: var(--text);
}
</style>
