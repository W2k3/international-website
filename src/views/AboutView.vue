<script setup>
import PageHero from '@/components/PageHero.vue'
import SectionHead from '@/components/SectionHead.vue'
import AreaGrid from '@/components/AreaGrid.vue'
import LinkArrow from '@/components/LinkArrow.vue'
import StaffCard from '@/components/StaffCard.vue'
import CtaBand from '@/components/CtaBand.vue'
import { staff } from '@/data/staff'

const role = [
  {
    t: 'Strategic direction',
    d: 'Providing strategic direction to colleges, schools and administrative units in advancing Makerere’s internationalisation agenda.',
  },
  {
    t: 'Operational support',
    d: 'Supporting units day to day as they host visitors, run exchanges and build partnerships.',
  },
  {
    t: 'Alignment',
    d: 'Making sure international engagements fit institutional priorities, national interests and international best practice.',
  },
  {
    t: 'Coordination',
    d: 'Acting as the central coordinating hub between Makerere and universities, research institutes, international organisations, diplomatic missions and global networks.',
  },
]
</script>

<template>
  <PageHero
    title="About Mak-IRO"
    lede="The Makerere University International Relations Office is the University’s central coordinating hub for international engagement, global partnerships and cross-border academic cooperation."
    image="/images/about-orientation-senate.webp"
    image-position="center 35%"
    :crumbs="[{ label: 'About' }]"
  />

  <section class="section">
    <div class="container split intro">
      <div>
        <p class="kicker">Who we are</p>
        <h2 class="h2">A strategic unit under the Office of the Vice Chancellor</h2>
      </div>
      <div class="prose">
        <p>
          Established in 2005 by the University Council, Mak-IRO provides strategic direction and operational support to colleges, schools
          and administrative units in advancing Makerere University’s internationalisation agenda.
        </p>
        <p>
          The Office works to ensure that international engagements are aligned with institutional priorities, national interests and
          international best practice, and serves as the point where Makerere’s relationships with the wider world are brought together.
        </p>
      </div>
    </div>
  </section>

  <section id="mandate" class="section section--sand">
    <div class="container">
      <SectionHead
        kicker="Mandate & strategic focus"
        title="Six areas of responsibility"
        lede="The Office’s mandate is organised around six core areas of international engagement."
      />
      <AreaGrid />
    </div>
  </section>

  <section class="section section--white">
    <div class="container">
      <SectionHead kicker="Our role" title="Our role in Makerere’s internationalisation" />
      <ul class="role">
        <li v-for="r in role" :key="r.t">
          <h3 class="h3">{{ r.t }}</h3>
          <p>{{ r.d }}</p>
        </li>
      </ul>
    </div>
  </section>

  <section id="history" class="section section--dark">
    <div class="container">
      <SectionHead kicker="History & milestones" title="Since 2005" />
      <div class="since">
        <span class="since__year">2005</span>
        <div>
          <h3 class="since__t">International Relations Office established</h3>
          <p>The Office was established by the Makerere University Council as a strategic unit under the Office of the Vice Chancellor.</p>
          <p class="since__more">Further milestones will be added from the Office’s records.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <SectionHead kicker="Leadership & staff" title="The people behind Mak-IRO">
        <LinkArrow to="/leadership">Meet the team</LinkArrow>
      </SectionHead>
      <div class="team">
        <StaffCard v-for="p in staff" :key="p.email" :person="p" compact />
      </div>
    </div>
  </section>

  <CtaBand />
</template>

<style scoped>
.intro {
  align-items: start;
}
.role {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 40px 32px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.role li {
  padding-top: 24px;
  border-top: 2px solid var(--maroon);
}
.role p {
  margin-top: 12px;
  color: var(--ink-2);
  font-size: var(--step-small);
}


.team {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: 32px;
}

.since {
  display: grid;
  gap: 20px;
  align-items: start;
  max-width: 760px;
  padding-top: 8px;
}
@media (min-width: 700px) {
  .since {
    grid-template-columns: auto 1fr;
    gap: 40px;
  }
}
.since__year {
  font-family: var(--serif);
  font-size: clamp(4rem, 3rem + 4vw, 7rem);
  line-height: 0.9;
  letter-spacing: -0.04em;
  color: var(--gold-300);
}
.since__t {
  margin: 0 0 12px;
  font-family: var(--serif);
  font-size: var(--step-h3);
  font-weight: 400;
  color: #fff;
}
.since p {
  margin: 0 0 12px;
  max-width: 54ch;
  color: rgba(255, 255, 255, 0.82);
}
.since .since__more {
  font-size: var(--step-small);
  color: rgba(255, 255, 255, 0.62);
}
</style>
