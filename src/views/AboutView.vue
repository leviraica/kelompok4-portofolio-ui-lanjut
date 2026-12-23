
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

function hasContact(m) {
  return Boolean(m.email || m.linkedin || m.github)
}
</script>

<template>
  <section class="about-page">
    <div class="container">

      <header class="intro">
        <div class="intro-top">
          <span class="eyebrow">
            <span class="red-dot"></span>
            GET TO KNOW US
          </span>
          <span class="intro-number">LESA / 2026</span>
        </div>

        <h1>
          MORE THAN<br />
          <span class="outline-word">JUST A</span>
          <span class="red-word">TEAM.</span>
        </h1>

        <div class="intro-bottom">
          <p>
            Kami adalah tim Kelompok 4 dari mata kuliah UI Lanjut.
            Mengenal lebih dekat orang-orang di balik setiap ide,
            proses kreatif, dan karya yang kami bangun.
          </p>
          <span class="scroll-note">SCROLL TO EXPLORE ↓</span>
        </div>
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
        Data anggota belum tersedia.
      </StatusMessage>

      <section v-else class="team-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">THE PEOPLE BEHIND LESA</span>
            <h2>Meet the <span>Team.</span></h2>
          </div>
          <span class="team-count">
            {{ String(members.length).padStart(2, '0') }} MEMBERS
          </span>
        </div>

        <div class="team-grid">
          <article
            v-for="(m, index) in members"
            :key="m.id"
            class="member-card"
          >
            <div class="member-top">
              <span class="member-index">MEMBER / 0{{ index + 1 }}</span>
              <span class="member-symbol">✳</span>
            </div>

            <div class="member-visual">
              <span class="visual-number">0{{ index + 1 }}</span>
              <span class="member-initial">{{ initial(m.name) }}</span>
              <span class="visual-caption">LESA CREATIVE TEAM</span>
            </div>

            <div class="member-name">
              <p class="member-role">
                {{ m.role || 'TEAM MEMBER' }}
              </p>
              <h3>{{ m.name }}</h3>
            </div>

            <div class="card-divider"></div>

            <section
              v-if="m.studyProgram || m.university"
              class="info-section"
            >
              <span class="info-label">01 / EDUCATION</span>

              <div class="education">
                <div v-if="m.studyProgram">
                  <span>PROGRAM STUDI</span>
                  <p>{{ m.studyProgram }}</p>
                </div>

                <div v-if="m.university">
                  <span>UNIVERSITAS</span>
                  <p>{{ m.university }}</p>
                </div>
              </div>
            </section>

            <section v-if="m.bio" class="info-section">
              <span class="info-label">02 / ABOUT ME</span>
              <p class="bio">{{ m.bio }}</p>
            </section>

            <section v-if="m.interests?.length" class="info-section">
              <span class="info-label">03 / AREAS OF INTEREST</span>
              <div class="tags">
                <span
                  v-for="(item, i) in m.interests"
                  :key="`${item}-${i}`"
                  class="tag"
                >
                  {{ item }}
                </span>
              </div>
            </section>

            <section v-if="m.skills?.length" class="info-section">
              <span class="info-label">04 / SKILLS & TOOLS</span>
              <div class="tags">
                <span
                  v-for="(item, i) in m.skills"
                  :key="`${item}-${i}`"
                  class="tag tag-red"
                >
                  {{ item }}
                </span>
              </div>
            </section>

            <section v-if="hasContact(m)" class="info-section contact-section">
              <span class="info-label">05 / LET'S CONNECT</span>

              <div class="contact-list">
                <a v-if="m.email" :href="`mailto:${m.email}`">
                  <span>EMAIL</span>
                  <span>{{ m.email }}</span>
                  <b>↗</b>
                </a>

                <a
                  v-if="m.linkedin"
                  :href="m.linkedin"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>LINKEDIN</span>
                  <span>{{ m.linkedin }}</span>
                  <b>↗</b>
                </a>

                <a
                  v-if="m.github"
                  :href="m.github"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>GITHUB</span>
                  <span>{{ m.github }}</span>
                  <b>↗</b>
                </a>
              </div>
            </section>

            <footer class="member-footer">
              <span>LEVI &amp; SASKIA</span>
              <span>EST. 2026</span>
            </footer>
          </article>
        </div>
      </section>

      <section class="about-bottom">
        <span class="eyebrow">WHAT'S NEXT?</span>
        <h2>
          IDEAS INTO<br />
          <span>REALITY.</span>
        </h2>

        <div class="actions">
          <BaseButton to="/projects" variant="primary">
            Explore Our Projects ↗
          </BaseButton>
          <BaseButton to="/contact" variant="outline">
            Get In Touch
          </BaseButton>
        </div>
      </section>

    </div>
  </section>
</template>

<style scoped>
.about-page {
  padding: 3.5rem 0 5rem;
  overflow: hidden;
  color: #e8e3dc;
}

/* INTRO */
.intro {
  padding: 0 0 4rem;
  border-bottom: 1px solid #302b29;
}

.intro-top,
.intro-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.eyebrow,
.intro-number,
.scroll-note,
.member-index,
.visual-caption,
.info-label,
.member-footer,
.team-count {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.16em;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  color: #c9c0b7;
}

.red-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #bd2636;
  box-shadow: 0 0 12px rgba(189, 38, 54, 0.5);
}

.intro-number,
.scroll-note,
.team-count {
  color: #918982;
}

.intro h1 {
  margin: 3.5rem 0 2rem;
  font-size: clamp(3.5rem, 9vw, 7.5rem);
  line-height: 0.98;
  letter-spacing: -0.055em;
  font-weight: 900;
  color: #e8e3dc;
}

.outline-word {
  color: transparent;
  -webkit-text-stroke: 1px #aaa39b;
}

.red-word {
  display: inline-block;
  color: #bd2636;
  margin-left: 0.12em;
}

.intro-bottom {
  align-items: flex-end;
}

.intro-bottom p {
  max-width: 460px;
  color: #aaa19a;
  line-height: 1.9;
  font-size: 0.95rem;
}

.scroll-note {
  white-space: nowrap;
}

/* TEAM */
.team-section {
  padding: 4rem 0 2rem;
}

.section-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 2rem;
}

.section-heading h2 {
  margin-top: 0.7rem;
  color: #e8e3dc;
  font-size: clamp(2.3rem, 5vw, 4rem);
  letter-spacing: -0.055em;
}

.section-heading h2 span {
  color: #bd2636;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.4rem;
  align-items: start;
}

/* MEMBER CARD */
.member-card {
  position: relative;
  min-width: 0;
  padding: 1.5rem;
  background: #121110;
  border: 1px solid #302b29;
  color: #e8e3dc;
  transition: border-color 0.3s, transform 0.3s;
}

.member-card:hover {
  border-color: #8f2935;
  transform: translateY(-4px);
}

.member-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.member-index {
  color: #918982;
}

.member-symbol {
  color: #bd2636;
  font-size: 1.4rem;
}

/* VISUAL */
.member-visual {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 210px;
  margin: 1.3rem 0 1.5rem;
  overflow: hidden;
  background: radial-gradient(
    ellipse at center,
    #30201f 0%,
    #1b1716 48%,
    #121110 80%
  );
  border: 1px solid #39302d;
}

.member-visual::before,
.member-visual::after {
  content: '';
  position: absolute;
  width: 180px;
  height: 180px;
  border: 1px solid rgba(232, 227, 220, 0.09);
  border-radius: 50%;
}

.member-visual::after {
  width: 240px;
  height: 240px;
}

.member-initial {
  position: relative;
  z-index: 1;
  color: #bd2636;
  font-size: clamp(7rem, 13vw, 11rem);
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.1em;
  text-shadow: 0 0 45px rgba(189, 38, 54, 0.18);
}

.visual-number {
  position: absolute;
  top: 1rem;
  left: 1rem;
  color: rgba(232, 227, 220, 0.35);
  font-size: 0.8rem;
  letter-spacing: 0.15em;
}

.visual-caption {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
  color: #918982;
  font-size: 0.55rem;
}

/* NAME */
.member-role {
  margin-bottom: 0.5rem;
  color: #bd2636;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.member-name h3 {
  color: #e8e3dc;
  font-size: clamp(1.7rem, 3vw, 2.7rem);
  line-height: 1.05;
  letter-spacing: -0.045em;
  overflow-wrap: anywhere;
}

.card-divider {
  height: 1px;
  margin: 1.5rem 0;
  background: linear-gradient(90deg, #bd2636, #39302d 65%, transparent);
}

/* INFORMATION */
.info-section {
  margin-top: 1.6rem;
}

.info-label {
  display: block;
  margin-bottom: 0.9rem;
  color: #bd5962;
  font-size: 0.63rem;
}

.education {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.education span {
  color: #918982;
  font-size: 0.65rem;
  letter-spacing: 0.1em;
}

.education p {
  margin-top: 0.35rem;
  color: #e0d9d1;
  font-size: 0.9rem;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.bio {
  color: #c4bbb2;
  font-size: 0.9rem;
  line-height: 1.9;
  white-space: pre-line;
}

/* TAGS */
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  padding: 0.5rem 0.75rem;
  color: #d5cdc5;
  background: #191716;
  border: 1px solid #393330;
  font-size: 0.76rem;
  transition: all 0.25s;
}

.tag:hover {
  border-color: #bd2636;
  color: #f0e9e1;
}

.tag-red {
  border-color: rgba(189, 38, 54, 0.4);
  color: #d9a0a3;
}

/* CONTACT */
.contact-list {
  display: grid;
}

.contact-list a {
  display: grid;
  grid-template-columns: 75px minmax(0, 1fr) 15px;
  gap: 0.5rem;
  align-items: center;
  padding: 0.8rem 0;
  border-bottom: 1px solid #302b29;
  color: #e0d9d1;
  text-decoration: none;
  font-size: 0.78rem;
  transition: color 0.2s;
}

.contact-list a:hover {
  color: #bd5962;
}

.contact-list a span:first-child {
  color: #918982;
  font-size: 0.65rem;
  letter-spacing: 0.08em;
}

.contact-list a span:nth-child(2) {
  overflow-wrap: anywhere;
}

.contact-list b {
  color: #bd2636;
  text-align: right;
}

/* FOOTER */
.member-footer {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px solid #302b29;
  color: #918982;
  font-size: 0.58rem;
}

/* BOTTOM */
.about-bottom {
  margin-top: 5rem;
  padding: 3rem 0 1rem;
  border-top: 1px solid #302b29;
}

.about-bottom h2 {
  margin: 1.5rem 0 2rem;
  color: #e8e3dc;
  font-size: clamp(3rem, 8vw, 6.5rem);
  line-height: 0.95;
  letter-spacing: -0.06em;
}

.about-bottom h2 span {
  color: #bd2636;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

/* RESPONSIVE */
@media (max-width: 800px) {
  .team-grid {
    grid-template-columns: 1fr;
  }

  .member-visual {
    height: 230px;
  }
}

@media (max-width: 520px) {
  .about-page {
    padding-top: 2rem;
  }

  .intro {
    padding-bottom: 2.5rem;
  }

  .intro h1 {
    margin: 2.5rem 0 1.5rem;
    font-size: clamp(3rem, 13vw, 5rem);
    line-height: 1;
  }

  .intro-bottom {
    align-items: flex-start;
    flex-direction: column;
  }

  .section-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .member-card {
    padding: 1rem;
  }

  .member-visual {
    height: 190px;
  }

  .education {
    grid-template-columns: 1fr;
  }

  .contact-list a {
    grid-template-columns: 65px minmax(0, 1fr) 12px;
  }

  .actions {
    flex-direction: column;
  }
}
</style>
