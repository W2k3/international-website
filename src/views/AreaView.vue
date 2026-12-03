<script setup>
import { computed, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'
import PageHero from '@/components/PageHero.vue'
import SectionHead from '@/components/SectionHead.vue'
import MouStrip from '@/components/MouStrip.vue'
import ScholarsShowcase from '@/components/ScholarsShowcase.vue'
import StepList from '@/components/StepList.vue'
import NewsCard from '@/components/NewsCard.vue'
import AppIcon from '@/components/AppIcon.vue'
import CtaBand from '@/components/CtaBand.vue'
import { areas, areaLink, findArea } from '@/data/areas'
import { news } from '@/data/news'
import { agreementSteps } from '@/data/processes'

const props = defineProps({ slug: { type: String, required: true } })
const router = useRouter()

const area = computed(() => findArea(props.slug))
const idx = computed(() => areas.findIndex((a) => a.slug === props.slug))
const prev = computed(() => areas[(idx.value - 1 + areas.length) % areas.length])
const next = computed(() => areas[(idx.value + 1) % areas.length])

watchEffect(() => {
  if (!area.value) return router.replace('/global-engagement')
  if (area.value.route) return router.replace(area.value.route)
  document.title = `${area.value.title} | Mak-IRO, Makerere University`
})

const related = computed(() => {
  const want = {
    exchanges: ['Exchange', 'Global stories'],
    partnerships: ['Partnerships'],
    'visiting-scholars': ['Research', 'Global stories'],
    agreements: ['Partnerships'],
    'cultural-exchanges': ['Global stories', 'International students', 'Events'],
  }[props.slug] ?? []
  return news.filter((n) => want.includes(n.category)).slice(0, 3)
})
</script>

<template>
  <template v-if="area && !area.route">
    <PageHero
      :key="area.slug"
      :title="area.title"
      :lede="area.heading"
      :image="area.images[0].src"
      :crumbs="[{ label: 'Global engagement', to: '/global-engagement' }, { label: area.title }]"
    />

    <section class="section">
      <div class="container body">
        <div class="body__main">
          <span class="body__icon"><AppIcon :name="area.icon" :size="28" :stroke-width="1.25" /></span>
          <div class="prose body__prose">
            <p v-for="p in area.body" :key="p">{{ p }}</p>
          </div>
        </div>
        <aside class="body__lists">
          <div v-for="l in area.lists" :key="l.title" class="body__list">
            <h2 class="body__h">{{ l.title }}</h2>
            <ul class="checklist">
              <li v-for="it in l.items" :key="it">{{ it }}</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>

    <section v-if="slug === 'agreements'" class="section section--white">
      <div class="container">
        <SectionHead
          kicker="The process"
          title="From proposal to implementation"
          lede="The Directorate of Legal Affairs retains primary responsibility for legal review, approval and custodianship of University agreements."
        />
        <StepList :steps="agreementSteps" columns />
      </div>
    </section>

    <section v-if="slug === 'visiting-scholars'" class="section section--white">
      <div class="container">
        <ScholarsShowcase />
      </div>
    </section>

    <section v-if="area.images.length > 1" class="section" :class="slug === 'agreements' ? '' : 'section--white'">
      <div class="container">
        <SectionHead kicker="In pictures" :title="slug === 'partnerships' || slug === 'agreements' ? 'Recent signings' : 'Recent moments'" />
        <MouStrip :items="area.images" />
      </div>
    </section>

    <section v-if="related.length" class="section section--sand">
      <div class="container">
        <SectionHead kicker="Related news" title="Latest from this area" />
        <div class="rel">
          <NewsCard v-for="s in related" :key="s.slug" :story="s" />
        </div>
      </div>
    </section>

    <nav class="pn" aria-label="Other areas of engagement">
      <div class="container pn__row">
        <RouterLink :to="areaLink(prev)" class="pn__link">
          <ArrowLeft :size="18" :stroke-width="1.5" aria-hidden="true" />
          <span><small>Previous area</small>{{ prev.title }}</span>
        </RouterLink>
        <RouterLink :to="areaLink(next)" class="pn__link pn__link--next">
          <span><small>Next area</small>{{ next.title }}</span>
          <ArrowRight :size="18" :stroke-width="1.5" aria-hidden="true" />
        </RouterLink>
      </div>
    </nav>

    <CtaBand />
  </template>
</template>

<style scoped>
.body {
  display: grid;
  gap: 56px;
}
@media (min-width: 960px) {
  .body {
    grid-template-columns: 1.4fr 1fr;
    gap: 96px;
  }
}
.body__icon {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border: 1px solid var(--maroon);
  border-radius: 50%;
  color: var(--maroon);
}
.body__prose {
  margin-top: 28px;
}
.body__prose p:first-child {
  font-family: var(--serif);
  font-size: clamp(1.375rem, 1.2rem + 0.6vw, 1.75rem);
  line-height: 1.4;
  letter-spacing: -0.01em;
  color: var(--ink);
}
.body__lists {
  display: grid;
  gap: 40px;
  align-content: start;
}
.body__list {
  padding-top: 24px;
  border-top: 1px solid var(--line-strong);
}
.body__h {
  margin-bottom: 16px;
  font-size: 1.3125rem;
}
.rel {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: 40px 32px;
}
.pn {
  border-top: 1px solid var(--line);
  background: var(--white);
}
.pn__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.pn__link {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 32px 0;
  text-decoration: none;
  font-family: var(--serif);
  font-size: clamp(1.0625rem, 0.95rem + 0.5vw, 1.375rem);
  line-height: 1.2;
}
.pn__link small {
  display: block;
  margin-bottom: 4px;
  font-family: var(--sans);
  font-size: var(--step-xs);
  font-weight: 600;
  color: var(--ink-3);
}
.pn__link--next {
  justify-content: flex-end;
  text-align: right;
  padding-left: 24px;
  border-left: 1px solid var(--line);
}
.pn__link:hover {
  color: var(--maroon);
}
</style>
