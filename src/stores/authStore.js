import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { loginRequest, saveToken, clearToken, getToken } from '../services/projectService.js'

export const useAuthStore = defineStore('auth', () => {
  // Token dibaca dari sessionStorage, jadi login bertahan selama tab browser masih terbuka.
  const token = ref(getToken())
  const isLoggedIn = computed(() => token.value !== '')

  // Kalau gagal, error dilempar supaya halaman login bisa menampilkan pesannya.
  async function login(username, password) {
    const result = await loginRequest(username, password)
    token.value = result.token
    saveToken(result.token)
  }

  function logout() {
    token.value = ''
    clearToken()
  }

  return { token, isLoggedIn, login, logout }
})