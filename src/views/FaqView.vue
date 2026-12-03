<script setup>
import { computed, ref } from 'vue'
import { Search } from 'lucide-vue-next'
import PageHero from '@/components/PageHero.vue'
import { faq } from '@/data/faq'
import { office } from '@/data/site'

const q = ref('')
const groups = computed(() => {
  const term = q.value.trim().toLowerCase()
  if (!term) return faq
  return faq
    .map((g) => ({ ...g, items: g.items.filter((i) => (i.q + ' ' + i.a).toLowerCase().includes(term)) }))
    .filter((g) => g.items.length)
})
const total = computed(() => groups.value.reduce((n, g) => n + g.items.length, 0))
</script>

<template>
  <PageHero title="Frequently asked questions" :crumbs="[{ label: 'Resources', to: '/resources' }, { label: 'FAQs' }]">
    <label class="search">
      <span class="sr-only">Search questions</span>
      <Search :size="20" :stroke-width="1.5" aria-hidden="true" />
      <input v-model="q" type="search" placeholder="Search questions, e.g. exchange, MoU, immigration" />
    </label>
  </PageHero>

  <section class="section">
    <div class="container fq">
      <p class="sr-only" aria-live="polite">{{ total }} questions found</p>
      <div v-for="g in groups" :key="g.group" class="fq__group">
        <h2 class="fq__h">{{ g.group }}</h2>
        <div>
          <details v-for="i in g.items" :key="i.q" class="qa" :open="!!q">
            <summary>{{ i.q }}</summary>
            <p>{{ i.a }}</p>
          </details>
        </div>
      </div>
      <div v-if="!groups.length" class="fq__empty">
        <p class="h3">No questions match “{{ q }}”.</p>
        <p>
          Try a different word, or ask the Office directly at
          <a :href="`mailto:${office.email}`">{{ office.email }}</a>.
        </p>
      </div>
      <p class="note-flag fq__note">Answers are drafts and will be approved by Mak-IRO before publication.</p>
    </div>
  </section>
</template>

<style scoped>
.search {
  display: flex;
  align-items: center;
  gap: 12px;
  width: min(100%, 640px);
  padding: 0 18px;
  background: var(--white);
  color: var(--ink-3);
  border-radius: var(--radius);
}
.search input {
  flex: 1;
  min-height: 60px;
  border: 0;
  background: none;
  font: inherit;
  font-size: 1.0625rem;
  color: var(--ink);
}
.search input:focus {
  outline: none;
}
.search:focus-within {
  box-shadow: 0 0 0 3px var(--gold-300);
}
.fq__group {
  display: grid;
  gap: 16px;
  padding-block: 40px;
  border-top: 1px solid var(--line-strong);
}
.fq__group:first-of-type {
  border-top: 0;
  padding-top: 0;
}
@media (min-width: 900px) {
  .fq__group {
    grid-template-columns: 280px 1fr;
    gap: 64px;
  }
}
.fq__h {
  font-size: 1.75rem;
}
.qa {
  border-bottom: 1px solid var(--line);
}
.qa:first-child {
  border-top: 1px solid var(--line);
}
@media (min-width: 900px) {
  .qa:first-child {
    border-top: 0;
  }
  .qa:first-child summary {
    padding-top: 4px;
  }
}
.qa summary {
  position: relative;
  padding: 20px 44px 20px 0;
  font-family: var(--serif);
  font-size: 1.3125rem;
  line-height: 1.3;
  list-style: none;
  cursor: pointer;
}
.qa summary::-webkit-details-marker {
  display: none;
}
.qa summary::after {
  content: '+';
  position: absolute;
  right: 4px;
  top: 16px;
  font-family: var(--sans);
  font-size: 1.5rem;
  font-weight: 300;
  color: var(--maroon);
  transition: transform 0.25s ease;
}
.qa[open] summary::after {
  transform: rotate(45deg);
}
.qa p {
  padding-bottom: 22px;
  color: var(--ink-2);
  max-width: 66ch;
}
.fq__empty p + p {
  margin-top: 8px;
  color: var(--ink-2);
}
.fq__empty a {
  color: var(--maroon);
}
.fq__note {
  margin-top: 32px;
}
</style>
