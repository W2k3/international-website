<script setup>
import PageHero from '@/components/PageHero.vue'
import SectionHead from '@/components/SectionHead.vue'
import AppIcon from '@/components/AppIcon.vue'
import StepList from '@/components/StepList.vue'
import MouStrip from '@/components/MouStrip.vue'
import EnquiryForm from '@/components/EnquiryForm.vue'
import PartnerCategories from '@/components/PartnerCategories.vue'
import { partnershipAreas, agreementSteps } from '@/data/processes'
import { findArea } from '@/data/areas'
import { office } from '@/data/site'

const signings = findArea('partnerships').images
</script>

<template>
  <PageHero
    title="Partner with Makerere"
    lede="Global partnerships. Shared knowledge. Shared impact. Makerere welcomes strategic international collaborations that advance teaching, research, innovation, capacity development and global engagement."
    image="/images/mou-uwe.webp"
    image-position="center 30%"
    :crumbs="[{ label: 'Partner with Makerere' }]"
  >
    <a href="#expression-of-interest" class="btn btn--gold">Submit an expression of interest</a>
  </PageHero>

  <section class="section">
    <div class="container">
      <SectionHead
        kicker="Partnership areas"
        title="Where we collaborate"
        lede="Partnerships can cover one area or several. Tell us what you have in mind and the Office will connect you with the right college, school or unit."
      />
      <ul class="pa">
        <li v-for="a in partnershipAreas" :key="a.t">
          <AppIcon :name="a.icon" :size="26" :stroke-width="1.25" class="pa__icon" />
          <span>{{ a.t }}</span>
        </li>
      </ul>
    </div>
  </section>

  <section class="section section--white">
    <div class="container">
      <SectionHead
        kicker="How it works"
        title="From first conversation to signed agreement"
        lede="Mak-IRO coordinates initiating units and external partners, supports negotiation and facilitates the implementation of approved agreements."
      />
      <StepList :steps="agreementSteps" columns />
    </div>
  </section>

  <section class="section section--sand">
    <div class="container">
      <SectionHead kicker="Who we work with" title="Partners in progress" />
      <PartnerCategories />
    </div>
  </section>

  <section class="section section--white">
    <div class="container">
      <SectionHead kicker="Recent signings" title="Partnerships in action" />
      <MouStrip :items="signings" />
    </div>
  </section>

  <section id="expression-of-interest" class="section">
    <div class="container eoi">
      <div class="eoi__intro">
        <p class="kicker">Expression of interest</p>
        <h2 class="h2">Interested in partnering with Makerere?</h2>
        <p class="lede eoi__lede">
          Share a few details about your organisation and the partnership you have in mind. The International Relations Office will follow
          up with next steps.
        </p>
        <p class="eoi__alt">
          Prefer email? Write to <a :href="`mailto:${office.email}`">{{ office.email }}</a>.
        </p>
      </div>
      <EnquiryForm variant="partner" />
    </div>
  </section>
</template>

<style scoped>
.pa {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr));
  gap: 1px;
  list-style: none;
  margin: 0;
  padding: 0;
  background: var(--line-strong);
  border: 1px solid var(--line-strong);
}
.pa li {
  display: flex;
  flex-direction: column;
  gap: 40px;
  min-height: 180px;
  padding: 28px;
  background: var(--paper);
  font-family: var(--serif);
  font-size: 1.375rem;
  line-height: 1.2;
}
.pa__icon {
  color: var(--maroon);
}
.eoi {
  display: grid;
  gap: 48px;
}
@media (min-width: 1000px) {
  .eoi {
    grid-template-columns: 1fr 1.4fr;
    gap: 96px;
  }
}
.eoi__lede {
  margin-top: 20px;
}
.eoi__alt {
  margin-top: 24px;
  font-size: var(--step-small);
  color: var(--ink-3);
}
.eoi__alt a {
  color: var(--maroon);
}
</style>
