<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  member: {
    type: Object,
    required: true,
  },
  clickable: {
    type: Boolean,
    default: false,
  },
  compact: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['select'])

const photoError = ref(false)

watch(
  () => props.member?.photo,
  () => {
    photoError.value = false
  },
)

const photoSrc = computed(() => {
  const raw = String(props.member?.photo || '')
    .trim()
    .replace(/\\/g, '/')
  if (!raw) return ''
  if (/^https?:\/\//i.test(raw) || raw.startsWith('/')) return raw
  return `/${raw}`
})

const initial = computed(() =>
  props.member?.name ? props.member.name.charAt(0).toUpperCase() : '?',
)

const education = computed(() => {
  const parts = [props.member?.studyProgram, props.member?.university].filter(Boolean)
  return parts.join(' — ')
})

const interests = computed(() =>
  Array.isArray(props.member?.interests) ? props.member.interests.filter(Boolean) : [],
)

const skills = computed(() =>
  Array.isArray(props.member?.skills) ? props.member.skills.filter(Boolean) : [],
)

function handleSelect() {
  if (props.clickable) {
    emit('select', props.member)
  }
}
</script>

<template>
  <article
    class="editorial-card profile-card"
    :class="{ 'profile-card--clickable': clickable, 'profile-card--compact': compact }"
    :role="clickable ? 'button' : undefined"
    :tabindex="clickable ? 0 : undefined"
    @click="handleSelect"
    @keydown.enter="handleSelect"
    @keydown.space.prevent="handleSelect"
  >
    <div class="profile-top">
      <div class="avatar-box" :aria-hidden="!photoSrc || photoError">
        <img
          v-if="photoSrc && !photoError"
          :src="photoSrc"
          :alt="`Foto ${member.name}`"
          class="avatar-img"
          @error="photoError = true"
        />
        <span v-else class="monogram">{{ initial }}</span>
      </div>
      <div class="profile-heading">
        <h3>{{ member.name || '[Nama belum diisi]' }}</h3>
        <p class="role">{{ member.role || '[Peran belum diisi]' }}</p>
        <p v-if="education && !compact" class="education">{{ education }}</p>
      </div>
    </div>

    <p class="bio">
      {{ member.bio || '[Biodata singkat belum ditambahkan.]' }}
    </p>

    <div v-if="interests.length && !compact" class="meta-group">
      <p class="meta-label">Minat Bidang</p>
      <ul class="chip-list" aria-label="Minat bidang">
        <li v-for="item in interests" :key="item" class="chip">
          {{ item }}
        </li>
      </ul>
    </div>

    <div v-if="skills.length" class="meta-group">
      <p v-if="!compact" class="meta-label">Keahlian</p>
      <ul class="chip-list" aria-label="Keahlian">
        <li v-for="skill in skills" :key="skill" class="chip">
          {{ skill }}
        </li>
      </ul>
    </div>

    <slot />

    <div v-if="$slots.footer" class="profile-footer" @click.stop>
      <slot name="footer" />
    </div>
  </article>
</template>

<style scoped>
.profile-card {
  padding: var(--space-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.profile-card--compact {
  gap: var(--space-sm);
}

.profile-card--clickable {
  cursor: pointer;
}

.profile-top {
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm);
}

.avatar-box {
  flex-shrink: 0;
  width: 58px;
  height: 58px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background-color: var(--bg);
  border: var(--border-width) solid var(--line);
  border-radius: var(--radius);
  transition: border-color 0.2s ease;
}

.profile-card:hover .avatar-box {
  border-color: var(--accent);
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.monogram {
  font-family: var(--font-heading);
  font-size: 1.75rem;
  color: var(--accent);
  line-height: 1;
}

.profile-heading {
  min-width: 0;
}

h3 {
  font-size: 1.5rem;
  overflow-wrap: anywhere;
}

.role {
  margin-top: 0.25rem;
  font-size: 0.875rem;
  color: var(--muted);
}

.education {
  margin-top: 0.2rem;
  font-size: 0.825rem;
  color: var(--muted);
}

.bio {
  color: var(--text);
  font-size: 0.95rem;
}

.meta-group {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.meta-label {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--muted);
}

.chip-list {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.profile-footer {
  margin-top: auto;
  padding-top: var(--space-sm);
  border-top: var(--border-width) solid var(--line);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-xs);
}

@media (prefers-reduced-motion: reduce) {
  .avatar-box {
    transition: none;
  }
}
</style>
