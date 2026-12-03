<script setup>
import { Mail, Phone, MapPin } from 'lucide-vue-next'
import SiteLogo from './SiteLogo.vue'
import AppIcon from './AppIcon.vue'
import { office, socials } from '@/data/site'

const cols = [
  {
    title: 'Explore',
    links: [
      ['About Mak-IRO', '/about'],
      ['Global engagement', '/global-engagement'],
      ['International students', '/international-students'],
      ['MoUs & agreements', '/global-engagement/agreements'],
      ['Leadership & staff', '/leadership'],
    ],
  },
  {
    title: 'Opportunities',
    links: [
      ['Study abroad', '/opportunities/study-abroad'],
      ['Exchange programmes', '/opportunities#exchange'],
      ['Visiting scholars', '/opportunities#visiting'],
      ['Partner with Makerere', '/partner'],
    ],
  },
  {
    title: 'Resources',
    links: [
      ['Forms & documents', '/resources'],
      ['FAQs', '/faq'],
      ['News', '/news'],
      ['Events', '/events'],
    ],
  },
]
const year = new Date().getFullYear()
</script>

<template>
  <footer class="ftr">
    <div class="container">
      <div class="ftr__top">
        <div class="ftr__brand">
          <SiteLogo light />
          <p class="ftr__tag">{{ office.tagline }}</p>
          <p class="ftr__sum">{{ office.summary }}</p>
        </div>
        <RouterLink to="/partner" class="btn btn--gold ftr__cta">Partner with Makerere</RouterLink>
      </div>

      <div class="ftr__grid">
        <div v-for="c in cols" :key="c.title">
          <h2 class="ftr__h">{{ c.title }}</h2>
          <ul>
            <li v-for="[label, to] in c.links" :key="label">
              <RouterLink :to="to">{{ label }}</RouterLink>
            </li>
          </ul>
        </div>
        <div>
          <h2 class="ftr__h">Contact</h2>
          <ul class="ftr__contact">
            <li>
              <MapPin :size="16" :stroke-width="1.5" aria-hidden="true" />
              <span>
                <template v-for="(line, i) in office.address" :key="line">{{ line }}<br v-if="i < office.address.length - 1" /></template>
              </span>
            </li>
            <li>
              <Mail :size="16" :stroke-width="1.5" aria-hidden="true" />
              <a :href="`mailto:${office.email}`">{{ office.email }}</a>
            </li>
            <li>
              <Phone :size="16" :stroke-width="1.5" aria-hidden="true" />
              <a :href="office.phoneHref">{{ office.phone }}</a>
            </li>
          </ul>
        </div>
      </div>

      <div class="ftr__base">
        <p>© {{ year }} Makerere University International Relations Office</p>
        <ul class="ftr__legal">
          <li><RouterLink to="/privacy">Privacy policy</RouterLink></li>
          <li><RouterLink to="/accessibility">Accessibility</RouterLink></li>
          <li><RouterLink to="/terms">Terms of use</RouterLink></li>
        </ul>
        <ul class="ftr__social">
          <li v-for="s in socials" :key="s.label">
            <a :href="s.href" target="_blank" rel="noopener" :aria-label="`Mak-IRO on ${s.label}`">
              <AppIcon :name="s.icon" :size="17" />
            </a>
          </li>
        </ul>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.ftr {
  background: var(--maroon-950);
  color: var(--on-dark);
  padding-top: clamp(64px, 8vw, 104px);
  font-size: var(--step-small);
}
.ftr a {
  text-decoration: none;
  color: var(--on-dark-2);
  transition: color 0.2s ease;
}
.ftr a:hover {
  color: var(--white);
}
.ftr__top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
  padding-bottom: 56px;
  border-bottom: 1px solid var(--on-dark-line);
}
.ftr__brand {
  max-width: 560px;
}
.ftr__tag {
  margin-top: 32px;
  font-family: var(--serif);
  font-size: clamp(1.75rem, 1.3rem + 1.6vw, 2.5rem);
  line-height: 1.1;
  letter-spacing: -0.02em;
}
.ftr__sum {
  margin-top: 16px;
  color: var(--on-dark-2);
  line-height: 1.65;
}
.ftr .ftr__cta {
  color: var(--ink);
}
.ftr__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 40px 32px;
  padding-block: 56px;
}
.ftr__h {
  margin-bottom: 18px;
  font-family: var(--serif);
  font-size: 1.25rem;
  font-weight: 450;
}
.ftr ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
.ftr__grid li + li {
  margin-top: 10px;
}
.ftr__contact li {
  display: flex;
  gap: 12px;
  color: var(--on-dark-2);
  line-height: 1.5;
}
.ftr__contact svg {
  flex: none;
  margin-top: 3px;
  color: var(--gold-300);
}
.ftr__base {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px 32px;
  padding-block: 28px 36px;
  border-top: 1px solid var(--on-dark-line);
  color: var(--on-dark-2);
  font-size: var(--step-xs);
}
.ftr__legal {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
.ftr__social {
  display: flex;
  gap: 6px;
}
.ftr__social a {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 1px solid var(--on-dark-line);
  border-radius: 50%;
}
.ftr__social a:hover {
  border-color: var(--gold-300);
}
</style>
