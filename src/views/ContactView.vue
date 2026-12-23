
<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useMemberStore } from '../stores/memberStore.js'
import StatusMessage from '../components/common/StatusMessage.vue'
import BaseButton from '../components/common/BaseButton.vue'

const store = useMemberStore()
const { members, loading, error } = storeToRefs(store)

onMounted(() => {
  store.loadMembers()
})

function initial(name) {
  return name ? name.charAt(0).toUpperCase() : '?'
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

function hasContact(member) {
  return contacts(member).length > 0
}
</script>

<template>
  <main class="contact-page">
    <div class="container">

      <!-- HERO -->
      <header class="contact-hero">
        <div class="hero-meta">
          <span class="eyebrow">
            <span class="red-dot"></span>
            CONTACT & CONNECTION
          </span>
          <span class="hero-code">LESA / 03</span>
        </div>

        <h1>
          LET'S<br />
          <span class="outline-word">TALK</span><span class="red-word">.</span>
        </h1>

        <div class="hero-bottom">
          <p>
            Punya ide, pertanyaan, atau ingin berkolaborasi?
            Kami terbuka untuk terhubung dan bertukar perspektif.
          </p>

          <span class="hero-note">GOOD THINGS START WITH A CONVERSATION.</span>
        </div>
      </header>

      <!-- CONTACT CONTENT -->
      <section class="contact-content">

        <div class="section-heading">
          <div>
            <span class="eyebrow">FIND YOUR CONNECTION</span>
            <h2>Connect with <span>us.</span></h2>
          </div>

          <span class="section-count">
            {{ String(members.length).padStart(2, '0') }} PEOPLE
          </span>
        </div>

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
          Informasi anggota belum tersedia.
        </StatusMessage>

        <div v-else class="contact-grid">

          <article
            v-for="(member, index) in members"
            :key="member.id"
            class="contact-card"
          >
            <div class="card-top">
              <span class="card-index">PERSON / 0{{ index + 1 }}</span>
              <span class="card-symbol">↗</span>
            </div>

            <div class="person-heading">
              <div class="person-avatar">
                {{ initial(member.name) }}
              </div>

              <div class="person-identity">
                <span class="person-role">
                  {{ member.role || 'TEAM MEMBER' }}
                </span>
                <h3>{{ member.name }}</h3>
              </div>
            </div>

            <div class="card-description">
              <p>
                {{ member.bio || 'Connect with me through the contact information below.' }}
              </p>
            </div>

            <div class="contact-links">
              <template v-if="hasContact(member)">
                <a
                  v-for="item in contacts(member)"
                  :key="item.label"
                  :href="item.href"
                  :target="item.label === 'EMAIL' ? undefined : '_blank'"
                  :rel="item.label === 'EMAIL' ? undefined : 'noopener noreferrer'"
                  class="contact-link"
                >
                  <span class="link-label">{{ item.label }}</span>
                  <span class="link-value">{{ item.value }}</span>
                  <span class="link-arrow">↗</span>
                </a>
              </template>

              <div v-else class="no-contact">
                <span class="no-contact-mark">—</span>
                <p>Contact information will be available soon.</p>
              </div>
            </div>

            <footer class="card-footer">
              <span>LESA CREATIVE TEAM</span>
              <span>2026</span>
            </footer>
          </article>

        </div>
      </section>

      <!-- CLOSING -->
      <section class="contact-closing">
        <div class="closing-decoration">✳</div>

        <span class="eyebrow">HAVE SOMETHING IN MIND?</span>

        <h2>
          LET'S CREATE<br />
          <span>SOMETHING GREAT.</span>
        </h2>

        <p>
          Explore our work and get to know what we create together.
        </p>

        <div class="actions">
          <BaseButton to="/projects" variant="primary">
            Explore Projects ↗
          </BaseButton>

          <BaseButton to="/about" variant="outline">
            Meet The Team
          </BaseButton>
        </div>
      </section>

    </div>
  </main>
</template>

<style scoped>
.contact-page {
  min-height: 100vh;
  padding: clamp(4rem, 8vw, 7rem) 0 5rem;
  overflow: hidden;
  color: #e8e3dc;
}

/* HERO */
.contact-hero {
  padding-bottom: 3.5rem;
  border-bottom: 1px solid #302b29;
}

.hero-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.eyebrow,
.hero-code,
.hero-note,
.section-count,
.card-index,
.link-label,
.card-footer {
  font-size: 0.67rem;
  font-weight: 700;
  letter-spacing: 0.15em;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  color: #c8bfb6;
}

.red-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #bd2636;
  box-shadow: 0 0 12px rgba(189, 38, 54, 0.5);
}

.hero-code,
.hero-note,
.section-count {
  color: #89817a;
}

.contact-hero h1 {
  margin: 3.5rem 0 2rem;
  color: #e8e3dc;
  font-size: clamp(5rem, 13vw, 10rem);
  font-weight: 900;
  line-height: 0.88;
  letter-spacing: -0.075em;
}

.outline-word {
  color: transparent;
  -webkit-text-stroke: 1px #aaa39b;
}

.red-word {
  color: #bd2636;
}

.hero-bottom {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 2rem;
}

.hero-bottom p {
  max-width: 440px;
  color: #aaa19a;
  font-size: 0.95rem;
  line-height: 1.9;
}

.hero-note {
  text-align: right;
  line-height: 1.7;
}

/* CONTENT */
.contact-content {
  padding: 4rem 0 1rem;
}

.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1rem;
  margin-bottom: 2rem;
}

.section-heading h2 {
  margin-top: 0.65rem;
  color: #e8e3dc;
  font-size: clamp(2.3rem, 5vw, 4rem);
  letter-spacing: -0.06em;
}

.section-heading h2 span {
  color: #bd2636;
}

/* CONTACT GRID */
.contact-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.4rem;
  align-items: stretch;
}

/* CARD */
.contact-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 1.6rem;
  background: #121110;
  border: 1px solid #302b29;
  transition: border-color 0.3s, transform 0.3s;
}

.contact-card:hover {
  border-color: #8f2935;
  transform: translateY(-4px);
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-index {
  color: #918982;
}

.card-symbol {
  color: #bd2636;
  font-size: 1.4rem;
}

/* PERSON */
.person-heading {
  display: flex;
  align-items: center;
  gap: 1.1rem;
  margin: 2rem 0 1.5rem;
}

.person-avatar {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 76px;
  height: 76px;
  background: radial-gradient(circle, #382222, #1a1514);
  border: 1px solid #71313a;
  color: #bd5962;
  font-size: 2.5rem;
  font-weight: 900;
}

.person-identity {
  min-width: 0;
}

.person-role {
  display: block;
  margin-bottom: 0.4rem;
  color: #bd5962;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.person-identity h3 {
  color: #e8e3dc;
  font-size: clamp(1.7rem, 3vw, 2.5rem);
  line-height: 1.1;
  letter-spacing: -0.05em;
  overflow-wrap: anywhere;
}

/* DESCRIPTION */
.card-description {
  min-height: 75px;
  padding: 1.2rem 0;
  border-top: 1px solid #302b29;
  border-bottom: 1px solid #302b29;
}

.card-description p {
  color: #aaa19a;
  font-size: 0.87rem;
  line-height: 1.8;
  white-space: pre-line;
}

/* LINKS */
.contact-links {
  display: grid;
  margin-top: 0.7rem;
}

.contact-link {
  display: grid;
  grid-template-columns: 75px minmax(0, 1fr) 16px;
  align-items: center;
  gap: 0.7rem;
  padding: 1.1rem 0;
  border-bottom: 1px solid #302b29;
  color: #e8e3dc;
  text-decoration: none;
  transition: color 0.25s;
  min-width: 0;
}

.contact-link:hover {
  color: #d35a65;
}

.link-label {
  color: #918982;
  font-size: 0.62rem;
}

.link-value {
  min-width: 0;
  overflow-wrap: anywhere;
  font-size: 0.82rem;
}

.link-arrow {
  color: #bd2636;
  text-align: right;
  font-size: 1rem;
}

/* EMPTY CONTACT */
.no-contact {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 1.5rem 0;
  color: #918982;
}

.no-contact-mark {
  color: #bd2636;
  font-size: 1.3rem;
}

.no-contact p {
  font-size: 0.83rem;
  line-height: 1.6;
}

/* FOOTER */
.card-footer {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: auto;
  padding-top: 1.2rem;
  border-top: 1px solid #302b29;
  color: #77706a;
  font-size: 0.58rem;
}

/* CLOSING */
.contact-closing {
  position: relative;
  margin-top: 5rem;
  padding: 3.5rem 0 1rem;
  border-top: 1px solid #302b29;
  overflow: hidden;
}

.closing-decoration {
  position: absolute;
  top: 1rem;
  right: 2rem;
  color: rgba(189, 38, 54, 0.13);
  font-size: clamp(7rem, 15vw, 13rem);
  line-height: 1;
}

.contact-closing h2 {
  position: relative;
  margin: 1.5rem 0;
  color: #e8e3dc;
  font-size: clamp(2.8rem, 7vw, 6rem);
  line-height: 0.98;
  letter-spacing: -0.065em;
}

.contact-closing h2 span {
  color: #bd2636;
}

.contact-closing > p {
  margin-bottom: 1.7rem;
  color: #aaa19a;
  font-size: 0.9rem;
  line-height: 1.8;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

/* RESPONSIVE */
@media (max-width: 800px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }

  .contact-card {
    padding: 1.4rem;
  }
}

@media (max-width: 520px) {
  .contact-page {
    padding-top: 3rem;
  }

  .contact-hero {
    padding-bottom: 2.5rem;
  }

  .contact-hero h1 {
    margin: 2.8rem 0 1.5rem;
    font-size: clamp(4.5rem, 18vw, 6rem);
  }

  .hero-bottom {
    align-items: flex-start;
    flex-direction: column;
    gap: 1rem;
  }

  .hero-note {
    text-align: left;
  }

  .section-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .contact-card {
    padding: 1.1rem;
  }

  .person-avatar {
    width: 62px;
    height: 62px;
    font-size: 2rem;
  }

  .contact-link {
    grid-template-columns: 65px minmax(0, 1fr) 14px;
    gap: 0.45rem;
  }

  .actions {
    flex-direction: column;
  }
}
</style>
