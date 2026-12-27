<script setup>
import { onMounted, reactive } from 'vue'
import { storeToRefs } from 'pinia'
import { useMemberStore } from '../stores/memberStore.js'
import StatusMessage from '../components/common/StatusMessage.vue'
import BaseButton from '../components/common/BaseButton.vue'

const store = useMemberStore()
const { members, loading, error } = storeToRefs(store)
const brokenPhotos = reactive({})

onMounted(() => {
  if (store.members.length === 0) store.loadMembers()
})

function initial(name) {
  return name ? name.charAt(0).toUpperCase() : '?'
}

function photoSrc(raw) {
  const cleaned = String(raw || '')
    .trim()
    .replace(/\\/g, '/')
  if (!cleaned) return ''
  if (/^https?:\/\//i.test(cleaned) || cleaned.startsWith('/')) return cleaned
  return `/${cleaned}`
}

function contacts(member) {
  return [
    {
      label: 'EMAIL',
      value: member.email,
      href: member.email ? `mailto:${member.email}` : '',
    },
    {
      label: 'LINKEDIN',
      value: member.linkedin,
      href: member.linkedin,
    },
    {
      label: 'GITHUB',
      value: member.github,
      href: member.github,
    },
  ].filter((item) => item.value)
}
</script>

<template>
  <section class="page">
    <div class="container">
      <header class="page-head">
        <div class="head-meta">
          <p class="section-label">Kontak</p>
          <span class="head-code">KELOMPOK 04 / KONTAK</span>
        </div>

        <h1>Hubungi <span class="accent-word">Levi &amp; Saskia</span></h1>
        <p class="lead">
          Tautan kontak anggota yang sudah tersedia. Informasi lain akan diperbarui setelah
          terkonfirmasi.
        </p>
      </header>

      <StatusMessage v-if="loading" type="loading">
        Memuat informasi kontak...
      </StatusMessage>

      <StatusMessage v-else-if="error" type="error">
        {{ error }}
        <template #action>
          <BaseButton variant="outline" @click="store.loadMembers()">
            Coba lagi
          </BaseButton>
        </template>
      </StatusMessage>

      <StatusMessage v-else-if="members.length === 0" type="empty">
        Belum ada data kontak anggota yang tersedia.
      </StatusMessage>

      <div v-else class="contact-grid">
        <article v-for="member in members" :key="member.id" class="editorial-card contact-card">
          <div class="member-head">
            <div
              class="avatar-box"
              :aria-hidden="!photoSrc(member.photo) || brokenPhotos[member.id]"
            >
              <img
                v-if="photoSrc(member.photo) && !brokenPhotos[member.id]"
                :src="photoSrc(member.photo)"
                :alt="`Foto ${member.name}`"
                class="avatar-img"
                @error="brokenPhotos[member.id] = true"
              />
              <span v-else class="monogram">{{ initial(member.name) }}</span>
            </div>
            <div>
              <h2>{{ member.name }}</h2>
              <p class="role">{{ member.role || '[Peran belum diisi]' }}</p>
            </div>
          </div>

          <dl v-if="contacts(member).length" class="contact-list">
            <div v-for="item in contacts(member)" :key="item.label" class="contact-item">
              <dt>{{ item.label }}</dt>
              <dd>
                <a
                  :href="item.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="contact-link"
                >
                  {{ item.value }} ↗
                </a>
              </dd>
            </div>
          </dl>

          <p v-else class="placeholder-text">
            [Tautan email, LinkedIn, atau GitHub untuk anggota ini belum ditambahkan.]
          </p>
        </article>
      </div>

      <div class="actions">
        <BaseButton to="/projects" variant="primary">Lihat Proyek</BaseButton>
        <BaseButton to="/" variant="outline">Kembali ke Home</BaseButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.page {
  padding: var(--space-xl) 0 var(--space-lg);
}

.page-head {
  padding-bottom: var(--space-lg);
  margin-bottom: var(--space-lg);
  border-bottom: var(--border-width) solid var(--line);
}

.head-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-sm);
}

.head-code {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--muted);
}

h1 {
  font-size: clamp(2.4rem, 6vw, 4.5rem);
  margin: var(--space-xs) 0 var(--space-sm);
}

.accent-word {
  color: var(--accent);
}

.lead {
  max-width: 60ch;
  color: var(--muted);
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--space-md);
  margin-bottom: var(--space-lg);
}

.contact-card {
  padding: var(--space-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.contact-card:hover {
  transform: none;
}

.member-head {
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm);
}

.avatar-box {
  flex-shrink: 0;
  width: 54px;
  height: 54px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background-color: var(--bg);
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius);
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.monogram {
  font-family: var(--font-heading);
  font-size: 1.65rem;
  color: var(--accent);
  line-height: 1;
}

h2 {
  font-size: 1.5rem;
}

.role {
  font-size: 0.875rem;
  color: var(--muted);
  margin-top: 0.2rem;
}

.contact-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.contact-item {
  padding-top: var(--space-xs);
  border-top: var(--border-width) solid var(--line);
}

.contact-item dt {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--muted);
  margin-bottom: 0.2rem;
}

.contact-link {
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text);
  border-bottom: 2px solid var(--accent);
  overflow-wrap: anywhere;
}

.placeholder-text {
  color: var(--muted);
  font-size: 0.95rem;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}
</style>
