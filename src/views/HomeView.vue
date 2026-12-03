<script setup>
import { ExternalLink } from 'lucide-vue-next'
import SectionHead from '@/components/SectionHead.vue'
import LinkArrow from '@/components/LinkArrow.vue'
import AreaGrid from '@/components/AreaGrid.vue'
import OpportunityCards from '@/components/OpportunityCards.vue'
import OpportunityFeature from '@/components/OpportunityFeature.vue'
import NewsCard from '@/components/NewsCard.vue'
import CtaBand from '@/components/CtaBand.vue'
import { findArea } from '@/data/areas'
import { news } from '@/data/news'
import { admissionsUrl } from '@/data/site'

// Homepage follows the corrected blueprint: hero, statistics, about, six areas, international
// students, opportunities, news, partner call to action, footer.
// Held back until the Office supplies verified data: world map (WorldMap.vue), partner logos,
// Events, Global Stories, "Life at Makerere" (now on the International Students page).
const students = findArea('international-students')
const featured = news.filter((n) => n.featured)
</script>

<template>
  <!-- HERO -->
  <section class="hero">
    <img src="/images/hero-main-building.webp" alt="" class="hero__img" fetchpriority="high" />
    <div class="container hero__inner">
      <p class="hero__office">
        <span>Office of the Vice Chancellor</span>
        <span>International Relations Office</span>
      </p>
      <h1 class="hero__title">
        <span class="hero__line"><span>Connecting Makerere</span></span>
        <span class="hero__line"><span>to the World.</span></span>
      </h1>
      <p class="hero__lede">
        The Makerere University International Relations Office (Mak-IRO) coordinates international engagement, global partnerships,
        academic mobility and cross-border cooperation to advance Makerere University’s global presence and impact.
      </p>
      <div class="hero__btns">
        <RouterLink to="/opportunities" class="btn btn--primary">Explore opportunities</RouterLink>
        <RouterLink to="/partner" class="btn btn--ghost-light">Partner with Makerere</RouterLink>
      </div>
    </div>
    <div class="hero__strip">
      <ul class="container">
        <li>International engagement</li>
        <li>Academic mobility</li>
        <li>Global partnerships</li>
        <li>Cultural exchange</li>
      </ul>
    </div>
  </section>

  <!-- STATISTICS: only facts the source supports. Add office-verified figures here later. -->
  <section class="section--white figures">
    <div class="container">
      <h2 class="sr-only">Mak-IRO at a glance</h2>
      <dl class="stats">
        <div>
          <dt>Established by the University Council</dt>
          <dd>2005</dd>
        </div>
        <div>
          <dt>Years of international engagement</dt>
          <dd>20+</dd>
        </div>
        <div>
          <dt>Core areas of international engagement</dt>
          <dd>6</dd>
        </div>
      </dl>
    </div>
  </section>

  <!-- ABOUT -->
  <section class="section">
    <div class="container">
      <div class="split">
        <figure class="about__fig">
          <div class="photo about__photo"><img src="/images/about-orientation-senate.webp" alt="" loading="lazy" /></div>
          <figcaption class="caption">New international students welcomed by the International Office at the Senate Building.</figcaption>
        </figure>
        <div>
          <p class="kicker">Who we are</p>
          <h2 class="h2">About Mak-IRO</h2>
          <div class="prose about__prose">
            <p>
              Makerere University International Relations Office (Mak-IRO) is a strategic unit operating under the Office of the Vice
              Chancellor. It is the central coordinating hub for the University’s international engagement, global partnerships and
              cross-border academic cooperation.
            </p>
            <p>
              Established in 2005 by the University Council, Mak-IRO provides strategic direction and operational support to colleges,
              schools and administrative units in advancing Makerere University’s internationalisation agenda, ensuring that all global
              engagements are aligned with institutional priorities, national interests and international best practices.
            </p>
          </div>
          <LinkArrow to="/about" class="about__link">Learn more about Mak-IRO</LinkArrow>
        </div>
      </div>
    </div>
  </section>

  <!-- SIX AREAS -->
  <section class="section section--sand">
    <div class="container">
      <SectionHead
        kicker="What we do"
        title="Our areas of global engagement"
        lede="Six areas of responsibility, set out in the Office’s mandate, shape how Makerere works with the world."
      >
        <LinkArrow to="/global-engagement">All areas of engagement</LinkArrow>
      </SectionHead>
      <AreaGrid />
    </div>
  </section>

  <!-- INTERNATIONAL STUDENTS -->
  <section class="isb">
    <img :src="students.images[0].src" alt="" class="isb__img" loading="lazy" />
    <div class="container isb__inner">
      <div class="isb__card">
        <p class="kicker">International students</p>
        <h2 class="h2">Welcome to Makerere</h2>
        <p class="isb__sub">{{ students.heading }}</p>
        <p class="isb__text">
          Mak-IRO works with diplomatic missions, education promotion bodies and partner institutions to attract qualified international
          students, and supports them through orientation, immigration guidance and institutional integration.
        </p>
        <div class="isb__btns">
          <a :href="admissionsUrl" class="btn btn--primary" target="_blank" rel="noopener">
            Study at Makerere <ExternalLink :size="16" :stroke-width="1.75" aria-hidden="true" />
          </a>
          <RouterLink to="/international-students" class="btn btn--ghost">International student support</RouterLink>
        </div>
      </div>
      <p class="isb__cap">{{ students.images[0].caption }}</p>
    </div>
  </section>

  <!-- OPPORTUNITIES -->
  <section class="section">
    <div class="container">
      <SectionHead kicker="Opportunities" title="Explore opportunities">
        <LinkArrow to="/opportunities">All opportunities</LinkArrow>
      </SectionHead>
      <OpportunityCards />
      <OpportunityFeature />
    </div>
  </section>

  <!-- NEWS -->
  <section class="section section--white">
    <div class="container">
      <SectionHead kicker="News & global stories" title="Global news & updates">
        <LinkArrow to="/news">All news</LinkArrow>
      </SectionHead>
      <div class="nw">
        <NewsCard :story="featured[0]" large class="nw__lead" />
        <div class="nw__rest">
          <NewsCard v-for="s in featured.slice(1)" :key="s.slug" :story="s" />
        </div>
      </div>
    </div>
  </section>

  <!-- PARTNER WITH MAKERERE -->
  <CtaBand />
</template>

<style scoped>
/* ---------- hero ---------- */
.hero {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: max(640px, 100svh);
  color: var(--white);
  overflow: hidden;
  background: var(--maroon-950);
}
.hero__img {
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 60% 30%;
  animation: heroZoom 2.4s var(--ease-out) both;
}
.hero::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(to top, rgba(30, 7, 11, 0.94) 0%, rgba(30, 7, 11, 0.6) 38%, rgba(30, 7, 11, 0.1) 70%),
    linear-gradient(to right, rgba(30, 7, 11, 0.7) 0%, rgba(30, 7, 11, 0) 65%);
}
@keyframes heroZoom {
  from {
    transform: scale(1.06);
  }
}
.hero__inner {
  padding-top: calc(var(--header-h) + 64px);
  padding-bottom: clamp(48px, 7vw, 88px);
}
.hero__office {
  display: grid;
  gap: 4px;
  margin-bottom: 28px;
  font-size: var(--step-small);
  animation: rise 0.8s var(--ease-out) 0.1s both;
}
.hero__office span:first-child {
  font-weight: 600;
}
.hero__office span:last-child {
  color: var(--gold-300);
}
.hero__title {
  font-size: var(--step-display);
  font-weight: 420;
  line-height: 0.98;
  letter-spacing: -0.035em;
}
.hero__line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.08em;
}
.hero__line > span {
  display: inline-block;
  animation: lineUp 1.1s var(--ease-out) both;
}
.hero__line:nth-child(2) > span {
  animation-delay: 0.12s;
}
@keyframes lineUp {
  from {
    transform: translateY(105%);
  }
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
}
.hero__lede {
  max-width: 58ch;
  margin-top: 28px;
  font-size: var(--step-lede);
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.86);
  animation: rise 0.9s var(--ease-out) 0.45s both;
}
.hero__btns {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 36px;
  animation: rise 0.9s var(--ease-out) 0.6s both;
}
.hero__strip {
  border-top: 1px solid rgba(255, 255, 255, 0.16);
  animation: rise 0.9s var(--ease-out) 0.8s both;
}
.hero__strip ul {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  list-style: none;
  margin: 0 auto;
  font-size: var(--step-small);
  color: rgba(255, 255, 255, 0.78);
}
.hero__strip li {
  padding: 18px 0;
}
@media (min-width: 800px) {
  .hero__strip ul {
    grid-template-columns: repeat(4, 1fr);
  }
  .hero__strip li + li {
    padding-left: 24px;
    border-left: 1px solid rgba(255, 255, 255, 0.16);
  }
}


/* ---------- about ---------- */
.about__photo {
  aspect-ratio: 16 / 11;
}
.about__prose {
  margin-top: 24px;
}
.about__link {
  margin-top: 32px;
}
.stats {
  display: grid;
  gap: 32px;
  margin: clamp(64px, 8vw, 104px) 0 0;
  padding-top: 40px;
  border-top: 1px solid var(--line-strong);
}
@media (min-width: 800px) {
  .stats {
    grid-template-columns: repeat(3, 1fr);
  }
}
.stats div {
  display: flex;
  flex-direction: column-reverse;
  gap: 10px;
}
.stats dt {
  font-size: var(--step-small);
  color: var(--ink-3);
}
.stats dd {
  margin: 0;
  font-family: var(--serif);
  font-size: clamp(3.5rem, 2.5rem + 3vw, 5rem);
  font-weight: 400;
  line-height: 0.95;
  letter-spacing: -0.04em;
  color: var(--maroon);
}
.stats__text.stats__text {
  font-size: clamp(1.75rem, 1.4rem + 1.2vw, 2.375rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
  max-width: 12ch;
}

.block-link {
  margin-top: 40px;
}


/* ---------- statistics ---------- */
.figures {
  padding-block: clamp(48px, 6vw, 80px);
}
.figures .stats {
  margin: 0;
  padding-top: 0;
  border-top: 0;
}

/* ---------- international students band ---------- */
.isb {
  position: relative;
  isolation: isolate;
  min-height: 720px;
  display: flex;
  align-items: flex-end;
  padding-block: 96px 40px;
}
.isb__img {
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
}
.isb::after {
  content: '';
  position: absolute;
  inset: auto 0 0 0;
  height: 40%;
  z-index: -1;
  background: linear-gradient(to top, rgba(30, 7, 11, 0.7), rgba(30, 7, 11, 0));
}
.isb__inner {
  display: grid;
  gap: 24px;
}
.isb__card {
  max-width: 560px;
  padding: clamp(28px, 4vw, 48px);
  background: var(--paper);
}
.isb__sub {
  margin-top: 10px;
  font-family: var(--serif);
  font-size: 1.375rem;
  line-height: 1.3;
  color: var(--maroon);
}
.isb__text {
  margin-top: 16px;
  color: var(--ink-2);
}
.isb__btns {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}
.isb__cap {
  font-size: var(--step-xs);
  color: rgba(255, 255, 255, 0.85);
  max-width: 60ch;
}


/* ---------- news ---------- */
.nw {
  display: grid;
  gap: 48px;
}
@media (min-width: 1000px) {
  .nw {
    grid-template-columns: 1.25fr 1fr;
    gap: 56px;
  }
}
.nw__rest {
  display: grid;
  gap: 32px;
}
.nw__rest :deep(.nc) {
  display: grid;
  grid-template-columns: 38% 1fr;
  gap: 20px;
  align-items: start;
}
.nw__rest :deep(.nc__body) {
  padding-top: 0;
}
.nw__rest :deep(.nc__title) {
  font-size: 1.1875rem;
}

</style>
