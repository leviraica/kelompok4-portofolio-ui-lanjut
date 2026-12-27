import { ref } from 'vue'
import { defineStore } from 'pinia'
import { fetchMembers, updateMember } from '../services/projectService.js'

export const useMemberStore = defineStore('members', () => {
  const members = ref([])
  const loading = ref(false)
  const error = ref('')

  async function loadMembers() {
    loading.value = true
    error.value = ''
    try {
      members.value = await fetchMembers()
    } catch (e) {
      error.value = e.message || 'Terjadi kesalahan'
    } finally {
      loading.value = false
    }
  }

  // Dipakai halaman Admin. Kalau gagal, error dilempar supaya formulir bisa menampilkan pesannya.
  async function saveMember(id, data) {
    const updated = await updateMember(id, data)
    const index = members.value.findIndex((m) => m.id === id)
    if (index !== -1) members.value[index] = updated
    return updated
  }

  return { members, loading, error, loadMembers, saveMember }
})