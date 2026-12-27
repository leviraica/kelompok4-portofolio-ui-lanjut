import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useProjectStore } from '../stores/projectStore.js'
import * as projectService from '../services/projectService.js'

vi.mock('../services/projectService.js', () => ({
  fetchProjects: vi.fn(),
  createProject: vi.fn(),
  updateProject: vi.fn(),
  deleteProject: vi.fn(),
}))

const sampleProjects = [
  {
    id: 1,
    title: 'NETRA Dashboard',
    summary: 'Dashboard pemantauan fulfillment dengan pendekatan UCD.',
    category: 'UI/UX Design',
    tech: ['Figma', 'Usability Testing'],
  },
  {
    id: 2,
    title: 'Si-Pilah',
    summary: 'Aplikasi web pengelolaan sampah berbasis status.',
    category: 'Web App',
    tech: ['Laravel', 'PHP', 'MySQL'],
  },
  {
    id: 3,
    title: 'Portofolio Tim',
    summary: 'Website portofolio kelompok dengan Vue.js dan Pinia.',
    category: 'Web App',
    tech: ['Vue.js', 'Pinia'],
  },
]

describe('useProjectStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('memiliki state awal yang benar', () => {
    const store = useProjectStore()

    expect(store.projects).toEqual([])
    expect(store.loading).toBe(false)
    expect(store.error).toBe('')
    expect(store.searchQuery).toBe('')
    expect(store.selectedCategory).toBe('Semua')
    expect(store.categories).toEqual(['Semua'])
  })

  it('loadProjects berhasil memuat daftar proyek dan menghitung kategori unik', async () => {
    projectService.fetchProjects.mockResolvedValueOnce(sampleProjects)
    const store = useProjectStore()

    await store.loadProjects()

    expect(store.loading).toBe(false)
    expect(store.error).toBe('')
    expect(store.projects).toEqual(sampleProjects)
    expect(store.categories).toEqual(['Semua', 'UI/UX Design', 'Web App'])
  })

  it('loadProjects menangani error ketika API gagal', async () => {
    projectService.fetchProjects.mockRejectedValueOnce(new Error('Server tidak merespons'))
    const store = useProjectStore()

    await store.loadProjects()

    expect(store.loading).toBe(false)
    expect(store.error).toBe('Server tidak merespons')
    expect(store.projects).toEqual([])
  })

  it('filteredProjects menyaring berdasarkan pencarian judul, ringkasan, dan teknologi', async () => {
    projectService.fetchProjects.mockResolvedValueOnce(sampleProjects)
    const store = useProjectStore()
    await store.loadProjects()

    store.searchQuery = 'vue'
    expect(store.filteredProjects).toHaveLength(1)
    expect(store.filteredProjects[0].title).toBe('Portofolio Tim')

    store.searchQuery = 'fulfillment'
    expect(store.filteredProjects).toHaveLength(1)
    expect(store.filteredProjects[0].title).toBe('NETRA Dashboard')

    store.searchQuery = 'zzz'
    expect(store.filteredProjects).toEqual([])
  })

  it('filteredProjects menyaring berdasarkan kategori yang dipilih dan resetFilters mengembalikan ke awal', async () => {
    projectService.fetchProjects.mockResolvedValueOnce(sampleProjects)
    const store = useProjectStore()
    await store.loadProjects()

    store.selectedCategory = 'Web App'
    expect(store.filteredProjects).toHaveLength(2)

    store.searchQuery = 'laravel'
    expect(store.filteredProjects).toHaveLength(1)
    expect(store.filteredProjects[0].title).toBe('Si-Pilah')

    store.resetFilters()
    expect(store.searchQuery).toBe('')
    expect(store.selectedCategory).toBe('Semua')
    expect(store.filteredProjects).toHaveLength(3)
  })

  it('addProject, editProject, dan removeProject memperbarui daftar proyek', async () => {
    projectService.fetchProjects.mockResolvedValueOnce([...sampleProjects])
    const store = useProjectStore()
    await store.loadProjects()

    const newItem = {
      id: 4,
      title: 'Proyek Baru',
      summary: 'Ringkasan baru',
      category: 'UI/UX Design',
      tech: ['Figma'],
    }
    projectService.createProject.mockResolvedValueOnce(newItem)
    await store.addProject({
      title: 'Proyek Baru',
      summary: 'Ringkasan baru',
      category: 'UI/UX Design',
      tech: ['Figma'],
    })
    expect(store.projects).toHaveLength(4)

    const updatedItem = { ...newItem, title: 'Proyek Diubah' }
    projectService.updateProject.mockResolvedValueOnce(updatedItem)
    await store.editProject(4, updatedItem)
    expect(store.projects.find((p) => p.id === 4).title).toBe('Proyek Diubah')

    projectService.deleteProject.mockResolvedValueOnce({ message: 'Proyek dihapus' })
    await store.removeProject(4)
    expect(store.projects).toHaveLength(3)
    expect(store.projects.find((p) => p.id === 4)).toBeUndefined()
  })
})
