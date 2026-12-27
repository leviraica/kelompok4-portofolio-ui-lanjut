import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import {
  fetchProjects,
  createProject,
  updateProject,
  deleteProject,
} from '../services/projectService.js'

export const useProjectStore = defineStore('projects', () => {
  const projects = ref([])
  const loading = ref(false)
  const error = ref('')
  const searchQuery = ref('')
  const selectedCategory = ref('Semua')

  const categories = computed(() => ['Semua', ...new Set(projects.value.map((p) => p.category))])

  const filteredProjects = computed(() => {
    const q = searchQuery.value.trim().toLowerCase()
    return projects.value.filter((p) => {
      const matchCategory =
        selectedCategory.value === 'Semua' || p.category === selectedCategory.value
      const matchText =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q))
      return matchCategory && matchText
    })
  })

  async function loadProjects() {
    loading.value = true
    error.value = ''
    try {
      projects.value = await fetchProjects()
    } catch (e) {
      error.value = e.message || 'Terjadi kesalahan'
    } finally {
      loading.value = false
    }
  }

  // Tiga fungsi di bawah dipakai halaman Admin.
  // Kalau gagal, error dilempar supaya formulir bisa menampilkan pesannya.
  async function addProject(data) {
    const created = await createProject(data)
    projects.value.push(created)
    return created
  }

  async function editProject(id, data) {
    const updated = await updateProject(id, data)
    const index = projects.value.findIndex((p) => p.id === id)
    if (index !== -1) projects.value[index] = updated
    return updated
  }

  async function removeProject(id) {
    await deleteProject(id)
    projects.value = projects.value.filter((p) => p.id !== id)
  }

  function resetFilters() {
    searchQuery.value = ''
    selectedCategory.value = 'Semua'
  }

  return {
    projects,
    loading,
    error,
    searchQuery,
    selectedCategory,
    categories,
    filteredProjects,
    loadProjects,
    addProject,
    editProject,
    removeProject,
    resetFilters,
  }
})