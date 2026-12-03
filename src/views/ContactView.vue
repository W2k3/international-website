<script setup>
import { Mail, Phone, MapPin } from 'lucide-vue-next'
import PageHero from '@/components/PageHero.vue'
import EnquiryForm from '@/components/EnquiryForm.vue'
import { office, socials } from '@/data/site'
import { staff } from '@/data/staff'
</script>

<template>
  <PageHero
    title="Contact Mak-IRO"
    lede="Prospective international students, Makerere students seeking an exchange opportunity, international scholars, researchers, diplomatic representatives and prospective institutional partners are all welcome to get in touch."
    image="/images/about-orientation-senate.webp"
    :crumbs="[{ label: 'Contact' }]"
  />

  <section class="section">
    <div class="container contact">
      <div class="contact__details">
        <p class="kicker">Get in touch</p>
        <h2 class="h2">The International Relations Office</h2>
        <p class="lede contact__lede">{{ office.summary }}</p>

        <ul class="contact__list">
          <li>
            <MapPin :size="18" :stroke-width="1.5" aria-hidden="true" />
            <span><template v-for="(line, i) in office.address" :key="line">{{ line }}<br v-if="i < office.address.length - 1" /></template></span>
          </li>
          <li>
            <Mail :size="18" :stroke-width="1.5" aria-hidden="true" />
            <a :href="`mailto:${office.email}`">{{ office.email }}</a>
          </li>
          <li>
            <Phone :size="18" :stroke-width="1.5" aria-hidden="true" />
            <a :href="office.phoneHref">{{ office.phone }}</a>
          </li>
        </ul>

        <h3 class="contact__sub">The Mak-IRO team</h3>
        <ul class="contact__team">
          <li v-for="p in staff" :key="p.email">
            <strong>{{ p.name }}</strong>
            <span>{{ p.role }}</span>
            <a :href="`mailto:${p.email}`">{{ p.email }}</a>
            <a v-if="p.phone" :href="p.phoneHref">{{ p.phone }}</a>
          </li>
        </ul>

        <ul class="contact__socials">
          <li v-for="s in socials" :key="s.label">
            <a :href="s.href" target="_blank" rel="noopener">{{ s.label }}</a>
          </li>
        </ul>
      </div>

      <div class="contact__form">
        <EnquiryForm variant="contact" />
      </div>
    </div>
  </section>

  <section id="expression-of-interest" class="section section--sand">
    <div class="container contact">
      <div class="contact__details">
        <p class="kicker">Partnerships</p>
        <h2 class="h2">Interested in partnering with Makerere?</h2>
        <p class="lede contact__lede">
          Share a few details about your organisation and the partnership you have in mind. The International Relations Office will follow up.
        </p>
      </div>
      <div class="contact__form">
        <EnquiryForm variant="partner" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  display: grid;
  gap: 48px;
}
@media (min-width: 1000px) {
  .contact {
    grid-template-columns: 1fr 1.4fr;
    gap: 96px;
  }
}
.contact__lede {
  margin-top: 20px;
}
.contact__list {
  display: grid;
  gap: 16px;
  margin: 32px 0 0;
  padding: 24px 0 0;
  border-top: 1px solid var(--line);
  list-style: none;
}
.contact__list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}
.contact__list svg {
  flex-shrink: 0;
  margin-top: 2px;
  color: var(--maroon);
}
.contact__list a {
  color: var(--ink);
}
.contact__socials {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
  margin: 28px 0 0;
  padding: 0;
  list-style: none;
  font-size: var(--step-small);
  font-weight: 600;
}
.contact__socials a {
  color: var(--maroon);
}
.contact__sub {
  margin: 32px 0 12px;
  font-size: var(--step-small);
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--ink-3);
}
.contact__team {
  display: grid;
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.contact__team li {
  display: grid;
  gap: 2px;
}
.contact__team span {
  color: var(--ink-3);
  font-size: var(--step-small);
}
</style>
