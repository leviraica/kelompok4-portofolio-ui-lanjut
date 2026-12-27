<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useMemberStore } from '../../stores/memberStore.js'
import ProfileCard from '../team/ProfileCard.vue'
import StatusMessage from '../common/StatusMessage.vue'
import BaseButton from '../common/BaseButton.vue'

const router = useRouter()
const store = useMemberStore()
const { members, loading, error } = storeToRefs(store)

onMounted(() => {
  if (store.members.length === 0) store.loadMembers()
})

function openAbout() {
  router.push('/about')
}
</script>

<template>
  <section id="tim" class="section">
    <div class="container">
      <div class="section-head">
        <p class="section-label">Tim Kami</p>
        <h2>Anggota di balik portofolio ini</h2>
        <p class="intro">
          Dua anggota yang berkolaborasi menyusun desain dan kode untuk proyek portofolio ini.
        </p>
      </div>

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

      <div v-else class="grid">
        <ProfileCard
          v-for="member in members"
          :key="member.id"
          :member="member"
          clickable
          compact
          @select="openAbout"
        >
          <template #footer>
            <span class="card-hint">Klik untuk lihat profil lengkap</span>
            <RouterLink to="/contact" class="card-link">Kontak ↗</RouterLink>
          </template>
        </ProfileCard>
      </div>

      <div class="section-action">
        <BaseButton to="/about" variant="outline">Lihat Profil Lengkap</BaseButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section {
  padding: var(--space-xl) 0;
  border-bottom: var(--border-width) solid var(--line);
}

.section-head {
  margin-bottom: var(--space-lg);
}

h2 {
  font-size: clamp(2rem, 4.5vw, 3.25rem);
  margin: var(--space-xs) 0 var(--space-xs);
}

.intro {
  max-width: 56ch;
  color: var(--muted);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: var(--space-md);
}

.card-hint {
  font-size: 0.75rem;
  color: var(--muted);
}

.card-link {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--text);
  border-bottom: 2px solid var(--accent);
}

.section-action {
  margin-top: var(--space-lg);
}
</style>
