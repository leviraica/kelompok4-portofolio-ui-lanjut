
<script setup>
import { onMounted, reactive, ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useProjectStore } from '../stores/projectStore.js'
import { useMemberStore } from '../stores/memberStore.js'
import { useAuthStore } from '../stores/authStore.js'
import StatusMessage from '../components/common/StatusMessage.vue'

const router = useRouter()
const auth = useAuthStore()
const projectStore = useProjectStore()
const memberStore = useMemberStore()

const { projects, loading, error, categories } = storeToRefs(projectStore)
const {
  members,
  loading: membersLoading,
  error: membersError,
} = storeToRefs(memberStore)

const tab = ref('anggota')

// ---------- Umum ----------
function logout() {
  auth.logout()
  router.push({ name: 'login' })
}

function handleAuthError(e) {
  if (e.message === 'Perlu login admin') {
    auth.logout()
    router.push({ name: 'login', query: { redirect: '/admin' } })
    return true
  }
  return false
}

// ---------- Proyek ----------
const emptyProject = () => ({
  title: '',
  summary: '',
  category: '',
  tech: '',
  background: '',
  objective: '',
  features: '',
  contribution: '',
  image: '',
})

const form = reactive(emptyProject())
const editingId = ref(null)
const saving = ref(false)
const formError = ref('')
const notice = ref('')

const isEditing = computed(() => editingId.value !== null)
const categoryOptions = computed(() =>
  categories.value.filter((c) => c !== 'Semua'),
)

function resetForm() {
  Object.assign(form, emptyProject())
  editingId.value = null
  formError.value = ''
}

function startEdit(project) {
  editingId.value = project.id
  form.title = project.title
  form.summary = project.summary
  form.category = project.category
  form.tech = project.tech.join(', ')
  form.background = project.background || ''
  form.objective = project.objective || ''
  form.features = Array.isArray(project.features) ? project.features.join(', ') : ''
  form.contribution = project.contribution || ''
  form.image = project.image || ''
  formError.value = ''
  notice.value = ''
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

async function submit() {
  formError.value = ''
  notice.value = ''

  if (!form.title.trim() || !form.category.trim()) {
    formError.value = 'Judul dan kategori wajib diisi.'
    return
  }

  const payload = {
    title: form.title.trim(),
    summary: form.summary.trim(),
    category: form.category.trim(),
    tech: form.tech
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean),
    background: form.background.trim(),
    objective: form.objective.trim(),
    features: form.features
      .split(',')
      .map((f) => f.trim())
      .filter(Boolean),
    contribution: form.contribution.trim(),
    image: form.image.trim(),
  }

  saving.value = true

  try {
    if (isEditing.value) {
      await projectStore.editProject(editingId.value, payload)
      notice.value = 'Proyek berhasil diperbarui.'
    } else {
      await projectStore.addProject(payload)
      notice.value = 'Proyek berhasil ditambahkan.'
    }

    resetForm()
  } catch (e) {
    if (!handleAuthError(e)) formError.value = e.message
  } finally {
    saving.value = false
  }
}

async function remove(project) {
  if (!window.confirm(`Hapus proyek "${project.title}"?`)) return

  formError.value = ''
  notice.value = ''

  try {
    await projectStore.removeProject(project.id)
    notice.value = 'Proyek berhasil dihapus.'

    if (editingId.value === project.id) resetForm()
  } catch (e) {
    if (!handleAuthError(e)) formError.value = e.message
  }
}

// ---------- Anggota ----------
const emptyMember = () => ({
  name: '',
  role: '',
  studyProgram: '',
  university: '',
  bio: '',
  interests: [],
  skills: [],
  email: '',
  phone: '',
  linkedin: '',
  github: '',
  website: '',
  photo: '',
})

const memberForm = reactive(emptyMember())
const selectedMemberId = ref(null)
const savingMember = ref(false)
const memberFormError = ref('')
const memberNotice = ref('')

const newInterest = ref('')
const newSkill = ref('')

function selectMember(m) {
  selectedMemberId.value = m.id

  Object.assign(memberForm, {
    name: m.name || '',
    role: m.role || '',
    studyProgram: m.studyProgram || '',
    university: m.university || '',
    bio: m.bio || '',
    interests: Array.isArray(m.interests) ? [...m.interests] : [],
    skills: Array.isArray(m.skills) ? [...m.skills] : [],
    email: m.email || '',
    phone: m.phone || '',
    linkedin: m.linkedin || '',
    github: m.github || '',
    website: m.website || '',
    photo: m.photo || '',
  })

  newInterest.value = ''
  newSkill.value = ''
  memberFormError.value = ''
  memberNotice.value = ''
}

function addInterest() {
  const value = newInterest.value.trim()
  if (!value) return

  const exists = memberForm.interests.some(
    (item) => item.toLowerCase() === value.toLowerCase(),
  )

  if (exists) {
    memberFormError.value = 'Minat tersebut sudah ditambahkan.'
    return
  }

  memberForm.interests.push(value)
  newInterest.value = ''
  memberFormError.value = ''
}

function removeInterest(index) {
  memberForm.interests.splice(index, 1)
}

function addSkill() {
  const value = newSkill.value.trim()
  if (!value) return

  const exists = memberForm.skills.some(
    (item) => item.toLowerCase() === value.toLowerCase(),
  )

  if (exists) {
    memberFormError.value = 'Keahlian tersebut sudah ditambahkan.'
    return
  }

  memberForm.skills.push(value)
  newSkill.value = ''
  memberFormError.value = ''
}

function removeSkill(index) {
  memberForm.skills.splice(index, 1)
}

async function submitMember() {
  memberFormError.value = ''
  memberNotice.value = ''

  if (!memberForm.name.trim()) {
    memberFormError.value = 'Nama wajib diisi.'
    return
  }

  const payload = {
    name: memberForm.name.trim(),
    role: memberForm.role.trim(),
    studyProgram: memberForm.studyProgram.trim(),
    university: memberForm.university.trim(),
    bio: memberForm.bio.trim(),
    interests: [...memberForm.interests],
    skills: [...memberForm.skills],
    email: memberForm.email.trim(),
    phone: memberForm.phone.trim(),
    linkedin: memberForm.linkedin.trim(),
    github: memberForm.github.trim(),
    website: memberForm.website.trim(),
    photo: memberForm.photo.trim(),
  }

  savingMember.value = true

  try {
    await memberStore.saveMember(selectedMemberId.value, payload)
    memberNotice.value = `Data ${payload.name} berhasil disimpan.`
  } catch (e) {
    if (!handleAuthError(e)) memberFormError.value = e.message
  } finally {
    savingMember.value = false
  }
}

onMounted(async () => {
  projectStore.loadProjects()
  await memberStore.loadMembers()

  if (members.value.length > 0) {
    selectMember(members.value[0])
  }
})
</script>

<template>
  <section class="admin-page">
    <div class="container">

      <!-- HEADER -->
      <header class="admin-header">
        <div>
          <p class="section-label">KELOMPOK 04 / ADMIN</p>
          <h1>Dashboard <span>Admin.</span></h1>
          <p class="header-description">
            Kelola informasi anggota dan proyek website Levi &amp; Saskia melalui halaman ini.
          </p>
        </div>

        <button class="logout-btn" type="button" @click="logout">
          <span>Keluar</span>
          <span aria-hidden="true">↗</span>
        </button>
      </header>

      <!-- NAVIGASI UTAMA -->
      <nav class="main-tabs" aria-label="Menu pengelolaan">
        <button
          type="button"
          class="main-tab"
          :class="{ active: tab === 'anggota' }"
          @click="tab = 'anggota'"
        >
          <span class="tab-number">01</span>
          <span>
            <strong>Kelola Profil</strong>
            <small>Informasi anggota</small>
          </span>
        </button>

        <button
          type="button"
          class="main-tab"
          :class="{ active: tab === 'proyek' }"
          @click="tab = 'proyek'"
        >
          <span class="tab-number">02</span>
          <span>
            <strong>Kelola Proyek</strong>
            <small>Portofolio tim</small>
          </span>
        </button>
      </nav>

      <!-- HALAMAN PROFIL -->
      <div v-if="tab === 'anggota'" class="dashboard-content">

        <div class="content-heading">
          <div>
            <p class="section-label">PROFILE MANAGEMENT</p>
            <h2>Kelola Profil Anggota</h2>
            <p>
              Atur informasi pribadi, pendidikan, minat, keahlian, dan kontak
              setiap anggota.
            </p>
          </div>
          <span class="content-index">01 / 02</span>
        </div>

        <StatusMessage v-if="membersLoading" type="loading">
          Memuat data anggota...
        </StatusMessage>

        <StatusMessage v-else-if="membersError" type="error">
          {{ membersError }}
          <template #action>
            <button
              class="outline-btn"
              type="button"
              @click="memberStore.loadMembers()"
            >
              Coba lagi
            </button>
          </template>
        </StatusMessage>

        <template v-else>

          <!-- PILIH ANGGOTA -->
          <section class="member-selector">
            <div class="selector-heading">
              <div>
                <span class="step-label">LANGKAH 01</span>
                <h3>Pilih Anggota</h3>
                <p>Pilih profil yang ingin kamu kelola.</p>
              </div>
              <span class="selector-count">{{ members.length }} Anggota</span>
            </div>

            <div class="member-options">
              <button
                v-for="(m, index) in members"
                :key="m.id"
                type="button"
                class="member-option"
                :class="{ selected: m.id === selectedMemberId }"
                @click="selectMember(m)"
              >
                <span class="member-avatar">
                  {{ m.name ? m.name.charAt(0).toUpperCase() : '?' }}
                </span>
                <span class="member-option-info">
                  <strong>{{ m.name }}</strong>
                  <small>{{ m.role || 'Peran belum diisi' }}</small>
                </span>
                <span class="member-option-number">
                  0{{ index + 1 }}
                </span>
              </button>
            </div>
          </section>

          <!-- FORM PROFIL -->
          <form
            v-if="selectedMemberId !== null"
            class="profile-form"
            novalidate
            @submit.prevent="submitMember"
          >
            <div class="form-heading">
              <div>
                <span class="step-label">PROFILE DETAILS</span>
                <h3>Informasi Profil</h3>
                <p>
                  Lengkapi informasi berikut secara berurutan.
                  Perubahan akan ditampilkan pada halaman Tentang Tim.
                </p>
              </div>
              <span class="editing-label">MODE EDIT</span>
            </div>

            <!-- 02 IDENTITAS -->
            <section class="form-section">
              <div class="section-number">02</div>
              <div class="section-content">
                <div class="section-title">
                  <h4>Identitas</h4>
                  <p>Informasi dasar anggota tim.</p>
                </div>

                <div class="field-grid">
                  <label>
                    Nama Lengkap <span>*</span>
                    <input
                      v-model="memberForm.name"
                      type="text"
                      placeholder="Masukkan nama lengkap"
                    />
                  </label>

                  <label>
                    Peran di Tim
                    <input
                      v-model="memberForm.role"
                      type="text"
                      placeholder="Contoh: UI/UX Designer"
                    />
                  </label>

                  <label class="full-field">
                    URL / Path Foto Profil
                    <input
                      v-model="memberForm.photo"
                      type="text"
                      placeholder="/img/levi.png atau https://..."
                    />
                    <small>Taruh file foto di folder public/img/ lalu isi /img/nama-file.png</small>
                  </label>
                </div>
              </div>
            </section>

            <!-- 03 PENDIDIKAN -->
            <section class="form-section">
              <div class="section-number">03</div>
              <div class="section-content">
                <div class="section-title">
                  <h4>Pendidikan</h4>
                  <p>Informasi program studi dan institusi pendidikan.</p>
                </div>

                <div class="field-grid">
                  <label>
                    Program Studi
                    <input
                      v-model="memberForm.studyProgram"
                      type="text"
                      placeholder="Contoh: Sistem Informasi"
                    />
                  </label>

                  <label>
                    Kampus
                    <input
                      v-model="memberForm.university"
                      type="text"
                      placeholder="Nama universitas"
                    />
                  </label>
                </div>
              </div>
            </section>

            <!-- 04 TENTANG DIRI -->
            <section class="form-section">
              <div class="section-number">04</div>
              <div class="section-content">
                <div class="section-title">
                  <h4>Tentang Diri</h4>
                  <p>Tuliskan deskripsi singkat mengenai anggota.</p>
                </div>

                <label>
                  Biodata Singkat
                  <textarea
                    v-model="memberForm.bio"
                    rows="5"
                    placeholder="Ceritakan sedikit tentang diri dan ketertarikanmu..."
                  ></textarea>
                </label>
              </div>
            </section>

            <!-- 05 MINAT -->
            <section class="form-section">
              <div class="section-number">05</div>
              <div class="section-content">
                <div class="section-title">
                  <h4>Minat Bidang</h4>
                  <p>Tambahkan bidang yang menjadi minat anggota.</p>
                </div>

                <div class="add-item">
                  <input
                    v-model="newInterest"
                    type="text"
                    placeholder="Contoh: UI/UX Design"
                    @keydown.enter.prevent="addInterest"
                  />
                  <button class="add-btn" type="button" @click="addInterest">
                    + Tambah
                  </button>
                </div>

                <div v-if="memberForm.interests.length" class="item-list">
                  <div
                    v-for="(interest, index) in memberForm.interests"
                    :key="`${interest}-${index}`"
                    class="item-chip"
                  >
                    <span>{{ interest }}</span>
                    <button
                      type="button"
                      aria-label="Hapus minat"
                      @click="removeInterest(index)"
                    >
                      ×
                    </button>
                  </div>
                </div>

                <p v-else class="empty-items">
                  Belum ada minat bidang yang ditambahkan.
                </p>
              </div>
            </section>

            <!-- 06 KEAHLIAN -->
            <section class="form-section">
              <div class="section-number">06</div>
              <div class="section-content">
                <div class="section-title">
                  <h4>Keahlian &amp; Alat</h4>
                  <p>Tambahkan kemampuan, bahasa pemrograman, atau tools.</p>
                </div>

                <div class="add-item">
                  <input
                    v-model="newSkill"
                    type="text"
                    placeholder="Contoh: Laravel"
                    @keydown.enter.prevent="addSkill"
                  />
                  <button class="add-btn" type="button" @click="addSkill">
                    + Tambah
                  </button>
                </div>

                <div v-if="memberForm.skills.length" class="item-list">
                  <div
                    v-for="(skill, index) in memberForm.skills"
                    :key="`${skill}-${index}`"
                    class="item-chip"
                  >
                    <span>{{ skill }}</span>
                    <button
                      type="button"
                      aria-label="Hapus keahlian"
                      @click="removeSkill(index)"
                    >
                      ×
                    </button>
                  </div>
                </div>

                <p v-else class="empty-items">
                  Belum ada keahlian atau alat yang ditambahkan.
                </p>
              </div>
            </section>

            <!-- 07 CONTACT INFORMATION -->
            <section class="form-section">
              <div class="section-number">07</div>
              <div class="section-content">
                <div class="section-title">
                  <h4>Contact Information</h4>
                  <p>
                    Informasi profesional yang dapat digunakan pengunjung
                    untuk menghubungi anggota.
                  </p>
                </div>

                <div class="contact-fields">
                  <label>
                    Email
                    <input
                      v-model="memberForm.email"
                      type="email"
                      placeholder="nama@email.com"
                    />
                  </label>

                  <label>
                    Phone / WhatsApp
                    <input
                      v-model="memberForm.phone"
                      type="tel"
                      placeholder="+62 812 xxxx xxxx"
                    />
                  </label>

                  <label>
                    LinkedIn
                    <input
                      v-model="memberForm.linkedin"
                      type="url"
                      placeholder="https://www.linkedin.com/in/..."
                    />
                  </label>

                  <label>
                    GitHub
                    <input
                      v-model="memberForm.github"
                      type="url"
                      placeholder="https://github.com/username"
                    />
                  </label>

                  <label>
                    Personal Website
                    <span class="optional-label">Optional</span>
                    <input
                      v-model="memberForm.website"
                      type="url"
                      placeholder="https://yourwebsite.com"
                    />
                  </label>
                </div>
              </div>
            </section>

            <!-- PESAN -->
            <div class="form-feedback">
              <p v-if="memberFormError" class="msg error" role="alert">
                {{ memberFormError }}
              </p>
              <p v-if="memberNotice" class="msg ok" role="status">
                {{ memberNotice }}
              </p>
            </div>

            <!-- SIMPAN -->
            <div class="save-area">
              <div>
                <strong>Simpan perubahan profil</strong>
                <p>Pastikan informasi sudah benar sebelum disimpan.</p>
              </div>

              <button
                class="save-btn"
                type="submit"
                :disabled="savingMember"
              >
                {{ savingMember ? 'Menyimpan...' : 'Simpan Profil →' }}
              </button>
            </div>
          </form>

          <StatusMessage v-else type="empty">
            Belum ada anggota yang dapat diedit.
          </StatusMessage>
        </template>
      </div>

      <!-- HALAMAN PROYEK -->
      <div v-else class="dashboard-content">

        <div class="content-heading">
          <div>
            <p class="section-label">PROJECT MANAGEMENT</p>
            <h2>Kelola Proyek</h2>
            <p>
              Tambahkan proyek baru atau perbarui informasi portofolio tim.
            </p>
          </div>
          <span class="content-index">02 / 02</span>
        </div>

        <!-- FORM PROYEK -->
        <form class="project-form" novalidate @submit.prevent="submit">
          <div class="form-heading">
            <div>
              <span class="step-label">PROJECT DETAILS</span>
              <h3>{{ isEditing ? 'Ubah Proyek' : 'Tambah Proyek Baru' }}</h3>
              <p>Lengkapi informasi proyek yang ingin ditampilkan.</p>
            </div>
            <span class="editing-label">
              {{ isEditing ? 'MODE EDIT' : 'PROYEK BARU' }}
            </span>
          </div>

          <div class="project-fields">
            <label>
              Judul Proyek <span>*</span>
              <input
                v-model="form.title"
                type="text"
                placeholder="Nama proyek"
              />
            </label>

            <label>
              Kategori <span>*</span>
              <input
                v-model="form.category"
                type="text"
                list="daftar-kategori"
                placeholder="Contoh: Web App"
              />
              <datalist id="daftar-kategori">
                <option v-for="c in categoryOptions" :key="c" :value="c" />
              </datalist>
            </label>

            <label class="full-field">
              Ringkasan Proyek
              <textarea
                v-model="form.summary"
                rows="4"
                placeholder="Jelaskan secara singkat proyek ini..."
              ></textarea>
            </label>

            <label class="full-field">
              Teknologi
              <input
                v-model="form.tech"
                type="text"
                placeholder="Vue.js, Pinia, CSS"
              />
              <small>Pisahkan setiap teknologi menggunakan tanda koma.</small>
            </label>

            <label class="full-field">
              Latar Belakang
              <textarea
                v-model="form.background"
                rows="3"
                placeholder="Masalah atau konteks mengapa proyek ini dibuat..."
              ></textarea>
            </label>

            <label class="full-field">
              Tujuan Proyek
              <textarea
                v-model="form.objective"
                rows="3"
                placeholder="Tujuan utama yang ingin dicapai..."
              ></textarea>
            </label>

            <label class="full-field">
              Fitur Utama
              <input
                v-model="form.features"
                type="text"
                placeholder="Pencarian proyek, Filter kategori, Halaman admin"
              />
              <small>Pisahkan setiap fitur menggunakan tanda koma.</small>
            </label>

            <label class="full-field">
              Kontribusi Anggota
              <textarea
                v-model="form.contribution"
                rows="3"
                placeholder="Contoh: Levi (UI/UX & Frontend), Saskia (API & State Management)..."
              ></textarea>
            </label>

            <label class="full-field">
              URL Gambar / Dokumentasi Visual
              <input
                v-model="form.image"
                type="text"
                placeholder="https://... atau /images/proyek.png"
              />
            </label>
          </div>

          <p v-if="formError" class="msg error" role="alert">
            {{ formError }}
          </p>
          <p v-if="notice" class="msg ok" role="status">
            {{ notice }}
          </p>

          <div class="project-actions">
            <button class="save-btn" type="submit" :disabled="saving">
              {{
                saving
                  ? 'Menyimpan...'
                  : isEditing
                    ? 'Simpan Perubahan →'
                    : 'Tambah Proyek →'
              }}
            </button>

            <button
              v-if="isEditing"
              class="outline-btn"
              type="button"
              @click="resetForm"
            >
              Batal
            </button>
          </div>
        </form>

        <!-- DAFTAR PROYEK -->
        <section class="project-list-section">
          <div class="list-heading">
            <div>
              <span class="step-label">PORTFOLIO COLLECTION</span>
              <h3>Daftar Proyek</h3>
            </div>
            <span class="project-count">
              {{ projects.length }} Proyek
            </span>
          </div>

          <StatusMessage v-if="loading" type="loading">
            Memuat data proyek...
          </StatusMessage>

          <StatusMessage v-else-if="error" type="error">
            {{ error }}
            <template #action>
              <button
                class="outline-btn"
                type="button"
                @click="projectStore.loadProjects()"
              >
                Coba lagi
              </button>
            </template>
          </StatusMessage>

          <StatusMessage v-else-if="projects.length === 0" type="empty">
            Belum ada proyek. Tambahkan melalui formulir di atas.
          </StatusMessage>

          <div v-else class="project-list">
            <article
              v-for="(p, index) in projects"
              :key="p.id"
              class="project-item"
            >
              <div class="project-index">
                {{ String(index + 1).padStart(2, '0') }}
              </div>

              <div class="project-info">
                <strong>{{ p.title }}</strong>
                <span>{{ p.category }}</span>
              </div>

              <div class="project-item-actions">
                <button
                  class="outline-btn"
                  type="button"
                  @click="startEdit(p)"
                >
                  Ubah
                </button>
                <button
                  class="delete-btn"
                  type="button"
                  @click="remove(p)"
                >
                  Hapus
                </button>
              </div>
            </article>
          </div>
        </section>
      </div>

      <footer class="admin-footer">
        <span>PANEL ADMIN KELOMPOK 04</span>
        <span>Content Management System</span>
      </footer>
    </div>
  </section>
</template>

<style scoped>
.admin-page {
  min-height: 100vh;
  padding: 10rem 0 5rem;
}

.admin-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
  padding-bottom: 2.5rem;
  border-bottom: 1px solid var(--line, rgba(201, 169, 97, 0.25));
}

.admin-header h1 {
  margin: 0.6rem 0;
  font-size: clamp(2.2rem, 5vw, 3.8rem);
  line-height: 1.1;
}

.admin-header h1 span {
  color: var(--accent, #c9a961);
}

.section-label,
.step-label {
  color: var(--accent, #c9a961);
  font-size: 0.7rem;
  letter-spacing: 0.18em;
  font-weight: 600;
}

.header-description,
.content-heading p,
.selector-heading p,
.form-heading p {
  color: var(--muted, #9a9fb2);
  font-size: 0.9rem;
  line-height: 1.7;
}

.logout-btn,
.outline-btn,
.delete-btn {
  padding: 0.7rem 1.2rem;
  background: transparent;
  border: 1px solid var(--line, rgba(201, 169, 97, 0.25));
  color: var(--text, #fff);
  font: inherit;
  font-size: 0.82rem;
  cursor: pointer;
  transition: 0.25s;
}

.logout-btn:hover,
.outline-btn:hover {
  border-color: var(--accent, #c9a961);
  color: var(--accent, #c9a961);
}

.logout-btn {
  display: flex;
  align-items: center;
  gap: 1rem;
  border-color: var(--accent, #c9a961);
  color: var(--accent, #c9a961);
}

/* Navigasi utama */
.main-tabs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  margin: 2rem 0 3.5rem;
}

.main-tab {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.3rem 1.5rem;
  text-align: left;
  background: var(--bg-soft, #121833);
  border: 1px solid var(--line, rgba(201, 169, 97, 0.25));
  color: var(--text, #fff);
  cursor: pointer;
  transition: 0.25s;
}

.main-tab:hover,
.main-tab.active {
  border-color: var(--accent, #c9a961);
  background: rgba(201, 169, 97, 0.06);
}

.tab-number {
  color: var(--accent, #c9a961);
  font-size: 1.2rem;
  font-weight: 600;
}

.main-tab strong,
.main-tab small {
  display: block;
}

.main-tab strong {
  font-size: 0.95rem;
  margin-bottom: 0.3rem;
}

.main-tab small {
  color: var(--muted, #9a9fb2);
  font-size: 0.78rem;
}

/* Konten dashboard */
.dashboard-content {
  animation: appear 0.3s ease;
}

@keyframes appear {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.content-heading {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 2rem;
}

.content-heading h2 {
  margin: 0.6rem 0;
  font-size: clamp(1.6rem, 4vw, 2.3rem);
}

.content-heading p {
  max-width: 620px;
  margin: 0;
}

.content-index {
  color: var(--muted, #9a9fb2);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  white-space: nowrap;
}

/* Pilih anggota */
.member-selector,
.profile-form,
.project-form,
.project-list-section {
  background: var(--bg-soft, #121833);
  border: 1px solid var(--line, rgba(201, 169, 97, 0.25));
}

.member-selector {
  padding: 1.7rem;
  margin-bottom: 1.5rem;
}

.selector-heading,
.list-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.3rem;
}

.selector-heading h3,
.list-heading h3 {
  margin: 0.5rem 0;
  font-size: 1.2rem;
}

.selector-heading p {
  margin: 0;
}

.selector-count,
.project-count {
  color: var(--accent, #c9a961);
  font-size: 0.75rem;
  white-space: nowrap;
}

.member-options {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.8rem;
}

.member-option {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 1rem;
  background: var(--bg, #0b1020);
  border: 1px solid var(--line, rgba(201, 169, 97, 0.25));
  color: var(--text, #fff);
  text-align: left;
  cursor: pointer;
  transition: 0.25s;
  min-width: 0;
}

.member-option:hover,
.member-option.selected {
  border-color: var(--accent, #c9a961);
  background: rgba(201, 169, 97, 0.06);
}

.member-avatar {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 42px;
  height: 42px;
  border: 1px solid var(--accent, #c9a961);
  color: var(--accent, #c9a961);
  font-size: 1.1rem;
}

.member-option-info {
  display: grid;
  gap: 0.3rem;
  min-width: 0;
}

.member-option-info strong {
  font-size: 0.9rem;
}

.member-option-info small {
  color: var(--muted, #9a9fb2);
  font-size: 0.75rem;
}

.member-option-number {
  margin-left: auto;
  color: var(--muted, #9a9fb2);
  font-size: 0.7rem;
}

/* Formulir */
.profile-form,
.project-form {
  padding: 2rem;
}

.form-heading {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  padding-bottom: 1.7rem;
  border-bottom: 1px solid var(--line, rgba(201, 169, 97, 0.25));
}

.form-heading h3 {
  margin: 0.6rem 0;
  font-size: 1.45rem;
}

.form-heading p {
  margin: 0;
  max-width: 600px;
}

.editing-label {
  padding: 0.4rem 0.7rem;
  border: 1px solid var(--line, rgba(201, 169, 97, 0.25));
  color: var(--accent, #c9a961);
  font-size: 0.65rem;
  letter-spacing: 0.1em;
  white-space: nowrap;
}

/* Setiap bagian form */
.form-section {
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr);
  gap: 1rem;
  padding: 1.8rem 0;
  border-bottom: 1px solid var(--line, rgba(201, 169, 97, 0.2));
}

.section-number {
  color: var(--accent, #c9a961);
  font-size: 1rem;
  font-weight: 600;
}

.section-content {
  display: grid;
  gap: 1.2rem;
  min-width: 0;
}

.section-title h4 {
  margin: 0 0 0.4rem;
  font-size: 1.05rem;
}

.section-title p {
  margin: 0;
  color: var(--muted, #9a9fb2);
  font-size: 0.82rem;
  line-height: 1.6;
}

.field-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.contact-fields {
  display: grid;
  gap: 1rem;
}

label {
  display: grid;
  gap: 0.55rem;
  color: var(--muted, #9a9fb2);
  font-size: 0.82rem;
}

label > span {
  display: inline;
  color: #e57373;
}

.optional-label {
  color: var(--muted, #9a9fb2);
  font-size: 0.68rem;
  font-weight: 400;
  letter-spacing: 0.08em;
}

input,
textarea {
  width: 100%;
  min-width: 0;
  padding: 0.85rem 1rem;
  background: var(--bg, #0b1020);
  border: 1px solid var(--line, rgba(201, 169, 97, 0.25));
  border-radius: 2px;
  color: var(--text, #fff);
  font: inherit;
  font-size: 0.88rem;
}

input:focus,
textarea:focus {
  outline: none;
  border-color: var(--accent, #c9a961);
}

textarea {
  resize: vertical;
  line-height: 1.7;
}

.add-item {
  display: flex;
  gap: 0.7rem;
}

.add-item input {
  flex: 1;
}

.add-btn {
  padding: 0.7rem 1.1rem;
  background: transparent;
  border: 1px solid var(--accent, #c9a961);
  color: var(--accent, #c9a961);
  font: inherit;
  font-size: 0.8rem;
  cursor: pointer;
  white-space: nowrap;
  transition: 0.25s;
}

.add-btn:hover {
  background: var(--accent, #c9a961);
  color: #fff;
}

.item-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.item-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.5rem 0.8rem;
  background: var(--bg, #0b1020);
  border: 1px solid var(--line, rgba(201, 169, 97, 0.25));
  color: var(--text, #fff);
  font-size: 0.8rem;
}

.item-chip button {
  border: none;
  background: transparent;
  color: #e57373;
  font-size: 1.1rem;
  cursor: pointer;
}

.empty-items {
  color: var(--muted, #9a9fb2);
  font-size: 0.82rem;
  font-style: italic;
}

/* Simpan dan pesan */
.form-feedback:empty {
  display: none;
}

.msg {
  padding: 0.8rem 1rem;
  font-size: 0.85rem;
  line-height: 1.5;
}

.msg.error {
  color: #e57373;
  border: 1px solid #e57373;
}

.msg.ok {
  color: #81c784;
  border: 1px solid #81c784;
}

.save-area {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1.5rem;
  padding-top: 1.5rem;
}

.save-area strong {
  font-size: 0.9rem;
}

.save-area p {
  margin: 0.4rem 0 0;
  color: var(--muted, #9a9fb2);
  font-size: 0.78rem;
}

.save-btn {
  padding: 0.85rem 1.5rem;
  background: var(--accent, #c9a961);
  border: 1px solid var(--accent, #c9a961);
  color: #fff;
  font: inherit;
  font-size: 0.82rem;
  cursor: pointer;
  transition: 0.25s;
}

.save-btn:hover {
  filter: brightness(1.1);
}

.save-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Proyek */
.project-form {
  margin-bottom: 2.5rem;
}

.project-fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.2rem;
  padding: 1.8rem 0;
}

.full-field {
  grid-column: 1 / -1;
}

.project-fields small {
  color: var(--muted, #9a9fb2);
  font-size: 0.72rem;
}

.project-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
  margin-top: 1rem;
}

.project-list-section {
  padding: 1.7rem;
}

.project-list {
  display: grid;
  gap: 0.7rem;
}

.project-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid var(--line, rgba(201, 169, 97, 0.25));
}

.project-index {
  color: var(--accent, #c9a961);
  font-size: 0.85rem;
}

.project-info {
  display: grid;
  gap: 0.35rem;
  min-width: 0;
}

.project-info strong {
  font-size: 0.9rem;
}

.project-info span {
  color: var(--muted, #9a9fb2);
  font-size: 0.75rem;
}

.project-item-actions {
  display: flex;
  gap: 0.5rem;
  margin-left: auto;
}

.delete-btn {
  border-color: #e57373;
  color: #e57373;
}

.delete-btn:hover {
  background: #e57373;
  color: #fff;
}

.admin-footer {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 4rem;
  padding-top: 1.2rem;
  border-top: 1px solid var(--line, rgba(201, 169, 97, 0.25));
  color: var(--muted, #9a9fb2);
  font-size: 0.68rem;
  letter-spacing: 0.12em;
}

/* Responsif */
@media (max-width: 700px) {
  .admin-page {
    padding-top: 8rem;
  }

  .admin-header {
    align-items: flex-start;
  }

  .main-tabs,
  .member-options,
  .field-grid,
  .project-fields {
    grid-template-columns: 1fr;
  }

  .profile-form,
  .project-form {
    padding: 1.2rem;
  }

  .member-selector,
  .project-list-section {
    padding: 1.2rem;
  }

  .form-section {
    grid-template-columns: 32px minmax(0, 1fr);
    gap: 0.6rem;
  }

  .content-heading {
    flex-direction: column;
  }

  .form-heading {
    flex-direction: column;
  }

  .project-item {
    flex-wrap: wrap;
  }

  .project-item-actions {
    width: 100%;
    margin-left: 0;
  }

  .project-item-actions button {
    flex: 1;
  }

  .save-area {
    align-items: stretch;
    flex-direction: column;
  }

  .save-btn {
    width: 100%;
  }

  .admin-footer {
    flex-direction: column;
  }
}

@media (max-width: 420px) {
  .add-item {
    flex-direction: column;
  }

  .add-btn {
    width: 100%;
  }

  .logout-btn {
    padding: 0.6rem 0.8rem;
  }
}
</style>
