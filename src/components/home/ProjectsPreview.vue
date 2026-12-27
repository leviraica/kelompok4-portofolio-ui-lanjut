
<script setup>
import { onMounted, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useProjectStore } from '../../stores/projectStore.js'
import ProjectCard from '../projects/ProjectCard.vue'
import StatusMessage from '../common/StatusMessage.vue'
import BaseButton from '../common/BaseButton.vue'

const router = useRouter()
const store = useProjectStore()
const { projects, loading, error } = storeToRefs(store)

// Home hanya menampilkan 3 proyek pertama
const featured = computed(() => projects.value.slice(0, 3))

onMounted(() => {
  if (store.projects.length === 0) store.loadProjects()
})

function openDetail(id) {
  router.push(`/projects/${id}`)
}
</script>

<template>
  <section id="proyek" class="section">
    <div class="container">
      <div class="section-head">
        <div class="heading-content">
          <p class="section-label">Proyek Pilihan</p>
          <h2>Karya &amp; proyek kami<span>.</span></h2>
        </div>

        <p class="section-description">
          Beberapa karya dan proyek yang menjadi bagian dari proses
          pembelajaran, eksplorasi, serta pengembangan kemampuan kami.
        </p>
      </div>

      <StatusMessage v-if="loading" type="loading">
        Memuat proyek...
      </StatusMessage>

      <StatusMessage v-else-if="error" type="error">
        {{ error }}
        <template #action>
          <BaseButton
            variant="outline"
            @click="store.loadProjects()"
          >
            Coba lagi
          </BaseButton>
        </template>
      </StatusMessage>

      <StatusMessage v-else-if="featured.length === 0" type="empty">
        Belum ada proyek yang ditampilkan.
      </StatusMessage>

      <div v-else class="grid">
        <ProjectCard
          v-for="(p, index) in featured"
          :key="p.id"
          :title="p.title"
          :summary="p.summary"
          :category="p.category"
          :tech="p.tech"
          :image="p.image"
          :number="String(index + 1).padStart(2, '0')"
          @select="openDetail(p.id)"
        />
      </div>

      <div class="section-footer">
        <p class="footer-note">
          Ingin melihat lebih banyak karya kami?
        </p>

        <BaseButton to="/projects" variant="primary">
          Lihat Semua Proyek
        </BaseButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section {
  padding: clamp(4rem, 8vw, 7rem) 0;
  border-bottom: var(--border-width) solid var(--line);
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 2rem;
  margin-bottom: clamp(2rem, 4vw, 3.5rem);
}

.heading-content {
  max-width: 600px;
}

h2 {
  font-size: clamp(2rem, 4.5vw, 3.5rem);
  line-height: 1.1;
  margin-top: 0.7rem;
}

h2 span {
  color: var(--accent);
}

.section-description {
  max-width: 38ch;
  color: var(--muted);
  font-size: 0.9rem;
  line-height: 1.8;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.section-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-top: 3rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--line);
}

.footer-note {
  color: var(--muted);
  font-size: 0.85rem;
}

@media (max-width: 900px) {
  .section-head {
    flex-direction: column;
    align-items: flex-start;
  }

  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .section-footer {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
