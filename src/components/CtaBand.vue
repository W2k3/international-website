<script setup>
import { office } from '@/data/site'
import { Mail, Phone } from 'lucide-vue-next'
</script>

<template>
  <section class="cta">
    <div class="container cta__grid">
      <div class="cta__main">
        <h2 class="h2">Interested in partnering with Makerere?</h2>
        <p class="lede">
          Tell us about your institution and the collaboration you have in mind. The Office will connect you with the right college, school or unit.
        </p>
        <div class="cta__btns">
          <RouterLink to="/partner#expression-of-interest" class="btn btn--gold">Submit an expression of interest</RouterLink>
          <RouterLink to="/partner" class="btn btn--ghost-light">How partnerships work</RouterLink>
        </div>
      </div>
      <div class="cta__contact">
        <h3 class="cta__h">Or talk to the Office</h3>
        <p>Prospective students, exchange applicants, scholars, diplomatic representatives and partners are all welcome to get in touch.</p>
        <ul>
          <li><Mail :size="18" :stroke-width="1.5" aria-hidden="true" /><a :href="`mailto:${office.email}`">{{ office.email }}</a></li>
          <li><Phone :size="18" :stroke-width="1.5" aria-hidden="true" /><a :href="office.phoneHref">{{ office.phone }}</a></li>
        </ul>
        <RouterLink to="/contact" class="link-arrow">Contact Mak-IRO</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta {
  background: var(--maroon);
  color: var(--on-dark);
  padding-block: clamp(72px, 9vw, 128px);
}
.cta .lede {
  color: var(--on-dark-2);
  margin-top: 20px;
}
.cta__grid {
  display: grid;
  gap: 56px;
}
@media (min-width: 960px) {
  .cta__grid {
    grid-template-columns: 1.4fr 1fr;
    gap: 96px;
    align-items: end;
  }
}
.cta__btns {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 36px;
}
.cta__contact {
  padding-top: 32px;
  border-top: 1px solid var(--on-dark-line);
}
@media (min-width: 960px) {
  .cta__contact {
    padding: 0 0 0 40px;
    border-top: 0;
    border-left: 1px solid var(--on-dark-line);
  }
}
.cta__h {
  font-size: 1.5rem;
}
.cta__contact p {
  margin-top: 10px;
  color: var(--on-dark-2);
  font-size: var(--step-small);
}
.cta__contact ul {
  list-style: none;
  margin: 20px 0 24px;
  padding: 0;
  display: grid;
  gap: 10px;
}
.cta__contact li {
  display: flex;
  align-items: center;
  gap: 12px;
}
.cta__contact li svg {
  color: var(--gold-300);
}
.cta__contact a:not(.link-arrow) {
  text-decoration: none;
}
.cta__contact a:not(.link-arrow):hover {
  text-decoration: underline;
}
.cta .link-arrow {
  color: var(--on-dark);
}
</style>
