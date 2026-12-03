<script setup>
import PageHero from '@/components/PageHero.vue'
import SectionHead from '@/components/SectionHead.vue'
import StaffCard from '@/components/StaffCard.vue'
import LinkArrow from '@/components/LinkArrow.vue'
import CtaBand from '@/components/CtaBand.vue'
import { viceChancellor as vc, staff } from '@/data/staff'
</script>

<template>
  <PageHero
    title="Leadership & staff"
    lede="Mak-IRO operates under the Office of the Vice Chancellor and works closely with academic units and other University offices."
    :crumbs="[{ label: 'About', to: '/about' }, { label: 'Leadership & staff' }]"
  />

  <section class="section">
    <div class="container vc">
      <div class="vc__photo photo"><img :src="vc.image" :alt="`Portrait of ${vc.name}`" /></div>
      <div>
        <p class="kicker">Office of the Vice Chancellor</p>
        <h2 class="h2">{{ vc.name }}</h2>
        <p class="vc__role">{{ vc.role }}</p>
        <LinkArrow :to="vc.profile" external class="vc__link">Full profile on mak.ac.ug</LinkArrow>
      </div>
    </div>
  </section>

  <section class="section section--white">
    <div class="container">
      <SectionHead
        kicker="International Relations Office"
        title="The Mak-IRO team"
        lede="The Office is the University’s central coordinating hub for international engagement, working with colleges, schools and administrative units."
      />
      <div class="team">
        <StaffCard v-for="p in staff" :key="p.email" :person="p" />
      </div>
    </div>
  </section>

  <CtaBand />
</template>

<style scoped>
.vc {
  display: grid;
  gap: 40px;
  align-items: center;
}
@media (min-width: 860px) {
  .vc {
    grid-template-columns: minmax(260px, 380px) 1fr;
    gap: 72px;
  }
}
.vc__photo {
  aspect-ratio: 1;
}
.vc__photo img {
  object-position: center 20%;
}
.vc__role {
  margin-top: 10px;
  font-weight: 600;
  color: var(--maroon);
}
.vc__bio {
  margin-top: 20px;
}
.vc__link {
  margin-top: 28px;
}
.team {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr));
  gap: 48px 32px;
}
</style>
