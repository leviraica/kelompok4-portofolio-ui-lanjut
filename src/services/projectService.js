// Semua permintaan ke API ada di sini.
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

// Jeda buatan supaya tampilan loading terlihat saat demo. Ubah jadi 0 untuk mematikan.
const DELAY_MS = 500

const TOKEN_KEY = 'admin-token'

// ---------- Token login ----------
export function getToken() {
  try {
    return sessionStorage.getItem(TOKEN_KEY) || ''
  } catch {
    return ''
  }
}

export function saveToken(token) {
  try {
    sessionStorage.setItem(TOKEN_KEY, token)
  } catch {
    /* abaikan */
  }
}

export function clearToken() {
  try {
    sessionStorage.removeItem(TOKEN_KEY)
  } catch {
    /* abaikan */
  }
}

// ---------- Permintaan dasar ----------
async function request(path, options = {}) {
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS))

  const headers = { ...options.headers }
  const token = getToken()
  if (token && !BASE_URL.includes('mockapi.io')) {
    headers.Authorization = `Bearer ${token}`
  }

  let response
  try {
    response = await fetch(`${BASE_URL}${path}`, { ...options, headers })
  } catch {
    throw new Error('Tidak dapat terhubung ke server API. Pastikan server sudah dijalankan.')
  }

  if (!response.ok) {
    let message = `Permintaan gagal (kode ${response.status})`
    try {
      const body = await response.json()
      if (body.message) message = body.message
    } catch {
      /* abaikan, pakai pesan bawaan */
    }
    throw new Error(message)
  }

  return response.json()
}

function jsonOptions(method, data) {
  return {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }
}

// ---------- Proyek ----------
export const fetchProjects = () => request('/projects')
export const fetchProjectById = (id) => request(`/projects/${id}`)
export const createProject = (data) => request('/projects', jsonOptions('POST', data))
export const updateProject = (id, data) => request(`/projects/${id}`, jsonOptions('PUT', data))
export const deleteProject = (id) => request(`/projects/${id}`, { method: 'DELETE' })

// ---------- Anggota (biodata dan kontak) ----------
export const fetchMembers = () => request('/members')
export const updateMember = (id, data) => request(`/members/${id}`, jsonOptions('PUT', data))

// ---------- Login admin ----------
export async function loginRequest(username, password) {
  const envPassword = import.meta.env.VITE_ADMIN_PASSWORD
  const envUser = import.meta.env.VITE_ADMIN_USER || 'admin'

  // Saat memakai MockAPI (atau jika VITE_ADMIN_PASSWORD diisi di .env), validasi dilakukan di sisi client.
  if (BASE_URL.includes('mockapi.io') || envPassword) {
    await new Promise((resolve) => setTimeout(resolve, DELAY_MS))
    if (!envPassword) {
      throw new Error('Password admin belum diatur di .env (VITE_ADMIN_PASSWORD).')
    }
    if (username !== envUser || password !== envPassword) {
      throw new Error('Username atau password salah.')
    }
    return { token: 'mockapi-session' }
  }

  return request('/login', jsonOptions('POST', { username, password }))
}