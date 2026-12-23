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
      <form class="card" novalidate @submit.prevent="submit">
        <p class="section-label">Admin</p>
        <h1>Masuk</h1>
        <p class="intro">Halaman ini khusus Saskia dan Levi untuk mengelola isi website.</p>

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
  padding: 11rem 0 6rem;
}
.card {
  display: grid;
  gap: 1.2rem;
  max-width: 460px;
  margin: 0 auto;
  padding: 2.5rem;
  background: var(--bg-soft, #121833);
  border: 1px solid var(--line, rgba(201, 169, 97, 0.25));
}
h1 {
  font-size: clamp(2rem, 5vw, 2.75rem);
}
.intro {
  color: var(--muted, #9a9fb2);
  font-size: 0.9rem;
}
label {
  display: grid;
  gap: 0.4rem;
  font-size: 0.85rem;
  color: var(--muted, #9a9fb2);
}
input {
  padding: 0.8rem 1rem;
  background: var(--bg, #0b1020);
  border: 1px solid var(--line, rgba(201, 169, 97, 0.25));
  color: inherit;
  font: inherit;
}
input:focus {
  outline: none;
  border-color: var(--accent, var(--gold, #c9a961));
}
.msg {
  padding: 0.7rem 1rem;
  font-size: 0.9rem;
  color: #e57373;
  border: 1px solid #e57373;
}
.btn {
  padding: 0.85rem 1.6rem;
  background: var(--accent, var(--gold, #c9a961));
  border: 1px solid var(--accent, var(--gold, #c9a961));
  color: #fff;
  font: inherit;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
}
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.back {
  text-align: center;
  font-size: 0.85rem;
  color: var(--muted, #9a9fb2);
}
.back:hover {
  color: var(--accent, var(--gold, #c9a961));
}
</style>