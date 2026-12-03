<script setup>
import PageHero from '@/components/PageHero.vue'
import SectionHead from '@/components/SectionHead.vue'
import AppIcon from '@/components/AppIcon.vue'
import CtaBand from '@/components/CtaBand.vue'
import LifeMosaic from '@/components/LifeMosaic.vue'
import { findArea } from '@/data/areas'
import { studentJourney } from '@/data/processes'
import { experience, life } from '@/data/life'
import { office, admissionsUrl } from '@/data/site'

const area = findArea('international-students')
</script>

<template>
  <PageHero
    :title="area.heading"
    lede="Mak-IRO works with diplomatic missions, education promotion bodies and partner institutions to attract qualified international students, and supports them through orientation, immigration guidance and institutional integration."
    :image="area.images[0].src"
    :crumbs="[{ label: 'International students' }]"
  >
    <a :href="admissionsUrl" class="btn btn--gold" target="_blank" rel="noopener">Study at Makerere</a>
    <RouterLink to="#support" class="btn btn--ghost-light">International student support</RouterLink>
    <RouterLink to="/contact" class="btn btn--ghost-light">Ask a question</RouterLink>
  </PageHero>

  <section class="section">
    <div class="container split">
      <div>
        <p class="kicker">Why Makerere</p>
        <h2 class="h2">{{ area.heading }}</h2>
      </div>
      <div class="prose">
        <p v-for="p in area.body" :key="p">{{ p }}</p>
      </div>
    </div>
  </section>

  <section id="support" class="section section--sand">
    <div class="container">
      <SectionHead
        kicker="Student support"
        title="Support from before you arrive to after you leave"
        lede="The International Relations Office coordinates with academic units and relevant University units. Admission and academic records are handled by the University’s admissions and Academic Registrar offices."
      />
      <ol class="journey">
        <li v-for="stage in studentJourney" :key="stage.key" class="journey__item">
          <AppIcon :name="stage.icon" :size="26" :stroke-width="1.25" class="journey__icon" />
          <h3 class="journey__label">{{ stage.label }}</h3>
          <ul class="checklist">
            <li v-for="i in stage.items" :key="i.t">
              <a v-if="i.href" :href="i.href" target="_blank" rel="noopener">{{ i.t }}</a>
              <RouterLink v-else-if="i.to" :to="i.to">{{ i.t }}</RouterLink>
              <template v-else>{{ i.t }}</template>
            </li>
          </ul>
        </li>
      </ol>
      <p class="note-flag students__note">More practical details (accommodation, health insurance and student services) will be added once Mak-IRO confirms them.</p>
    </div>
  </section>

  <section class="section section--white">
    <div class="container">
      <SectionHead
        kicker="The international student experience"
        title="Part of the Makerere community from day one"
        lede="Through orientation, institutional integration and welfare, Mak-IRO helps international students become part of the Makerere community."
      />
      <ol class="xp">
        <li v-for="(x, i) in experience" :key="x.src" class="xp__item">
          <div class="photo xp__photo"><img :src="x.src" alt="" loading="lazy" /></div>
          <h3 class="xp__t"><span class="xp__n">{{ i + 1 }}</span>{{ x.title }}</h3>
          <p class="caption">{{ x.caption }}</p>
        </li>
      </ol>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <SectionHead
        kicker="Life at Makerere"
        title="A community built across cultures"
        lede="Beyond lecture halls, Makerere is a community where students learn, collaborate, celebrate and build friendships across cultures."
      />
      <LifeMosaic :items="life" />
    </div>
  </section>

  <section class="section section--sand">
    <div class="container split">
      <div>
        <p class="kicker">Ready to apply?</p>
        <h2 class="h2">Start your Makerere journey</h2>
      </div>
      <div class="prose">
        <p>
          Apply through the University’s <a :href="admissionsUrl" target="_blank" rel="noopener">online admissions portal</a>. For
          immigration guidance, orientation and welfare questions, reach out to the International Relations Office. Email <a :href="`mailto:${office.email}`">{{ office.email }}</a> or call
          <a :href="office.phoneHref">{{ office.phone }}</a>.
        </p>
        <RouterLink to="/contact" class="btn btn--primary students__btn">Contact Mak-IRO</RouterLink>
      </div>
    </div>
  </section>

  <CtaBand />
</template>

<style scoped>
.journey {
  display: grid;
  gap: 1px;
  list-style: none;
  margin: 0;
  padding: 0;
  background: var(--line-strong);
  border: 1px solid var(--line-strong);
}
@media (min-width: 760px) {
  .journey {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 1100px) {
  .journey {
    grid-template-columns: repeat(4, 1fr);
  }
}
.journey__item {
  padding: 28px;
  background: var(--paper);
}
.journey__icon {
  color: var(--maroon);
}
.journey__label {
  margin-top: 18px;
  font-family: var(--serif);
  font-size: 1.3125rem;
  line-height: 1.2;
}
.journey__item .checklist {
  margin-top: 18px;
}
.feature {
  margin: 0;
}
.students__btn {
  margin-top: 24px;
}
/* ---------- experience ---------- */
.xp {
  display: grid;
  gap: 40px 24px;
  list-style: none;
  margin: 0;
  padding: 0;
}
@media (min-width: 800px) {
  .xp {
    grid-template-columns: repeat(3, 1fr);
  }
  .xp__item:nth-child(2) {
    margin-top: 64px;
  }
  .xp__item:nth-child(3) {
    margin-top: 128px;
  }
}
.xp__photo {
  aspect-ratio: 4 / 5;
}
.xp__t {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-top: 18px;
  font-size: 1.5rem;
}
.xp__n {
  font-size: 1rem;
  color: var(--gold-700);
}

.students__note {
  margin-top: 28px;
}
</style>
