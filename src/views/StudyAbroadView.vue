<script setup>
import PageHero from '@/components/PageHero.vue'
import SectionHead from '@/components/SectionHead.vue'
import StepList from '@/components/StepList.vue'
import MouStrip from '@/components/MouStrip.vue'
import CtaBand from '@/components/CtaBand.vue'
import { studyAbroadSteps } from '@/data/processes'
import { office } from '@/data/site'

const moments = [
  {
    src: '/images/youth-conference-turkey.webp',
    caption: 'Makerere students at the inaugural For Youth, By Youth Conference in Türkiye.',
  },
  {
    src: '/images/fulbright-fellows.webp',
    caption: 'Three Mak staff flagged off to the US for the Fulbright Research Fellowship.',
  },
  {
    src: '/images/exchange-norway-field.webp',
    caption: 'Exchange students from Norway on field-based learning in Uganda.',
  },
]
</script>

<template>
  <PageHero
    title="Study abroad"
    lede="Take Makerere beyond borders. Mak-IRO guides Makerere students seeking study-abroad opportunities, with information on partner universities, exchange and mobility programmes, and credit equivalency and transfer."
    image="/images/youth-conference-turkey.webp"
    :crumbs="[{ label: 'Opportunities', to: '/opportunities' }, { label: 'Study abroad' }]"
  >
    <a href="#steps" class="btn btn--primary">See how it works</a>
  </PageHero>

  <section id="steps" class="section">
    <div class="container">
      <SectionHead
        kicker="For Makerere students"
        title="How study abroad works"
        lede="Mak-IRO provides information and guidance, from finding a partner institution to having your credits recognised. Steps marked to be confirmed will be published once the Office supplies the process."
      />
      <StepList :steps="studyAbroadSteps" columns />
      <p class="note-flag sa__note">The full process is being confirmed with Mak-IRO. Until then, email the Office for guidance.</p>
    </div>
  </section>

  <section class="section section--white">
    <div class="container">
      <SectionHead kicker="Makerere abroad" title="Students and staff on the move" />
      <MouStrip :items="moments" />
    </div>
  </section>

  <section class="section section--sand">
    <div class="container split">
      <div>
        <p class="kicker">Questions?</p>
        <h2 class="h2">Talk to the International Relations Office</h2>
      </div>
      <div class="prose">
        <p>
          Ask about partner universities, exchange and mobility programmes and credit equivalency. Email
          <a :href="`mailto:${office.email}`">{{ office.email }}</a> or call <a :href="office.phoneHref">{{ office.phone }}</a>.
        </p>
        <RouterLink to="/contact" class="btn btn--primary sa__btn">Contact Mak-IRO</RouterLink>
      </div>
    </div>
  </section>

  <CtaBand />
</template>

<style scoped>
.sa__note {
  margin-top: 48px;
}
.sa__btn {
  margin-top: 24px;
}
</style>
