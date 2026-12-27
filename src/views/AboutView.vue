<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useMemberStore } from '../stores/memberStore.js'
import ProfileCard from '../components/team/ProfileCard.vue'
import StatusMessage from '../components/common/StatusMessage.vue'
import BaseButton from '../components/common/BaseButton.vue'

const store = useMemberStore()
const { members, loading, error } = storeToRefs(store)

onMounted(() => {
  if (store.members.length === 0) store.loadMembers()
})

function hasContact(m) {
  return Boolean(m.email || m.linkedin || m.github)
}
</script>

<template>
  <section class="page">
    <div class="container">
      <header class="page-head">
        <div class="head-meta">
          <p class="section-label">Tentang Tim</p>
          <span class="head-code">KELOMPOK 04 / 2026</span>
        </div>

        <h1>Profil <span class="accent-word">Levi &amp; Saskia</span></h1>
        <p class="lead">
          Kami tim Kelompok 4 pada mata kuliah UI Lanjut. Berikut profil, peran, serta keahlian
          masing-masing anggota.
        </p>
      </header>

      <StatusMessage v-if="loading" type="loading">
        Memuat profil anggota...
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
        Belum ada profil anggota yang ditampilkan.
      </StatusMessage>

      <div v-else class="profile-grid">
        <ProfileCard v-for="member in members" :key="member.id" :member="member">
          <template #footer>
            <div v-if="hasContact(member)" class="member-links">
              <a v-if="member.email" :href="`mailto:${member.email}`" class="link-item">
                Email ↗
              </a>
              <a
                v-if="member.github"
                :href="member.github"
                target="_blank"
                rel="noopener noreferrer"
                class="link-item"
              >
                GitHub ↗
              </a>
              <a
                v-if="member.linkedin"
                :href="member.linkedin"
                target="_blank"
                rel="noopener noreferrer"
                class="link-item"
              >
                LinkedIn ↗
              </a>
            </div>
            <span v-else class="no-contact">[Tautan kontak belum ditambahkan]</span>
          </template>
        </ProfileCard>
      </div>

      <div class="actions">
        <BaseButton to="/projects" variant="primary">Lihat Proyek</BaseButton>
        <BaseButton to="/contact" variant="outline">Halaman Kontak</BaseButton>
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

.profile-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--space-md);
  margin-bottom: var(--space-lg);
}

.member-links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}

.link-item {
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--text);
  border-bottom: 2px solid var(--accent);
}

.no-contact {
  font-size: 0.85rem;
  color: var(--muted);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}
</style>
