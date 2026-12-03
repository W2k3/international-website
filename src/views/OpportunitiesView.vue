<script setup>
import PageHero from '@/components/PageHero.vue'
import SectionHead from '@/components/SectionHead.vue'
import OpportunityCards from '@/components/OpportunityCards.vue'
import OpportunityFeature from '@/components/OpportunityFeature.vue'
import CtaBand from '@/components/CtaBand.vue'
import { findArea } from '@/data/areas'
import { office } from '@/data/site'

const exchanges = findArea('exchanges')
const visiting = findArea('visiting-scholars')
</script>

<template>
  <PageHero
    title="Opportunities"
    lede="Study abroad, exchange programmes and visiting scholars. Mak-IRO coordinates ways for Makerere students, staff and international partners to move, learn and collaborate across borders."
    image="/images/fulbright-fellows.webp"
    :crumbs="[{ label: 'Opportunities' }]"
  />

  <section class="section">
    <div class="container">
      <SectionHead kicker="Ways to engage" title="Find the right opportunity" />
      <OpportunityCards />
      <OpportunityFeature />
      <p class="opp__open">
        <strong>Open calls:</strong> there are no open calls listed right now. Current calls for exchanges and visiting positions will
        appear here when the Office publishes them.
      </p>
    </div>
  </section>

  <section id="exchange" class="section section--white">
    <div class="container split">
      <div>
        <p class="kicker">Exchange programmes</p>
        <h2 class="h2">{{ exchanges.heading }}</h2>
        <div class="prose">
          <p v-for="p in exchanges.body" :key="p">{{ p }}</p>
        </div>
        <ul class="checklist">
          <li v-for="i in exchanges.lists[0].items" :key="i">{{ i }}</li>
        </ul>
        <RouterLink :to="`/global-engagement/${exchanges.slug}`" class="btn btn--primary opp__btn">Explore exchanges</RouterLink>
      </div>
      <figure>
        <div class="photo"><img :src="exchanges.images[0].src" alt="" loading="lazy" /></div>
        <figcaption class="caption">{{ exchanges.images[0].caption }}</figcaption>
      </figure>
    </div>
  </section>

  <section id="visiting" class="section section--sand">
    <div class="container split">
      <div>
        <p class="kicker">Visiting scholars</p>
        <h2 class="h2">{{ visiting.heading }}</h2>
        <div class="prose">
          <p v-for="p in visiting.body" :key="p">{{ p }}</p>
        </div>
        <ul class="checklist">
          <li v-for="i in visiting.lists[0].items" :key="i">{{ i }}</li>
        </ul>
        <RouterLink :to="`/global-engagement/${visiting.slug}`" class="btn btn--primary opp__btn">Visiting scholars</RouterLink>
      </div>
      <figure>
        <div class="photo"><img :src="visiting.images[0].src" alt="" loading="lazy" /></div>
        <figcaption class="caption">{{ visiting.images[0].caption }}</figcaption>
      </figure>
    </div>
  </section>

  <section class="section section--white">
    <div class="container prose-center">
      <p class="kicker">Questions?</p>
      <h2 class="h2">Talk to the International Relations Office</h2>
      <p class="lede">
        Email <a :href="`mailto:${office.email}`">{{ office.email }}</a> or call <a :href="office.phoneHref">{{ office.phone }}</a> to ask
        about partner universities, exchange programmes and how to take part.
      </p>
      <RouterLink to="/contact" class="btn btn--primary">Contact Mak-IRO</RouterLink>
    </div>
  </section>

  <CtaBand />
</template>

<style scoped>
.opp__btn {
  margin-top: 28px;
}
.prose-center {
  max-width: 640px;
  text-align: center;
}
.prose-center .lede {
  margin-top: 20px;
}
.prose-center .btn {
  margin-top: 28px;
}
.opp__open {
  margin: 40px 0 0;
  max-width: 62ch;
  padding: 16px 20px;
  border-left: 3px solid var(--gold);
  background: var(--sand, #f4efe6);
  font-size: var(--step-small);
  color: var(--ink-2);
}
</style>
