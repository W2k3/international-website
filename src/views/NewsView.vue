<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageHero from '@/components/PageHero.vue'
import NewsCard from '@/components/NewsCard.vue'
import { news, categories } from '@/data/news'

const route = useRoute()
const router = useRouter()
const active = computed(() => (categories.includes(route.query.category) ? route.query.category : 'All'))
const list = computed(() => (active.value === 'All' ? news : news.filter((n) => n.category === active.value)))
const choose = (c) => router.replace({ query: c === 'All' ? {} : { category: c } })
const count = (c) => (c === 'All' ? news.length : news.filter((n) => n.category === c).length)
</script>

<template>
  <PageHero
    title="Global news & updates"
    lede="Partnership signings, delegation visits, exchange stories and life in Makerere’s international community."
    :crumbs="[{ label: 'News' }]"
  />

  <section class="section">
    <div class="container">
      <div class="filters" role="group" aria-label="Filter by category">
        <button
          v-for="c in ['All', ...categories]"
          :key="c"
          class="filter"
          :aria-pressed="active === c"
          @click="choose(c)"
        >
          {{ c }} <span class="filter__n">{{ count(c) }}</span>
        </button>
      </div>

      <p class="sr-only" aria-live="polite">{{ list.length }} stories</p>

      <div v-if="list.length" class="grid">
        <NewsCard :story="list[0]" large class="grid__lead" />
        <NewsCard v-for="s in list.slice(1)" :key="s.slug" :story="s" />
      </div>
      <p v-else class="empty">
        No stories in this category yet.
        <button class="empty__btn" @click="choose('All')">Show all news</button>
      </p>
    </div>
  </section>
</template>

<style scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 56px;
}
.filter {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 42px;
  padding: 0 16px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: none;
  font-size: var(--step-small);
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}
.filter:hover {
  border-color: var(--ink);
}
.filter[aria-pressed='true'] {
  background: var(--maroon);
  border-color: var(--maroon);
  color: var(--white);
}
.filter__n {
  font-size: var(--step-xs);
  opacity: 0.65;
  font-variant-numeric: tabular-nums;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: 56px 32px;
}
@media (min-width: 1000px) {
  .grid__lead {
    grid-column: span 2;
    grid-row: span 2;
  }
}
.empty {
  color: var(--ink-2);
}
.empty__btn {
  margin-left: 8px;
  padding: 0;
  border: 0;
  background: none;
  font-weight: 600;
  color: var(--maroon);
  text-decoration: underline;
  cursor: pointer;
}
</style>
