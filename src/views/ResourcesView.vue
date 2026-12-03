<script setup>
import { computed, ref } from 'vue'
import { FileText, ArrowRight } from 'lucide-vue-next'
import PageHero from '@/components/PageHero.vue'
import LinkArrow from '@/components/LinkArrow.vue'
import { resources, resourceGroups } from '@/data/resources'

const group = ref('All')
const list = computed(() => (group.value === 'All' ? resources : resources.filter((r) => r.group === group.value)))
</script>

<template>
  <PageHero
    title="Resources"
    lede="Forms, guidelines and documents for students, scholars, University units and partners. Documents are added here once the Office approves them."
    :crumbs="[{ label: 'Resources' }]"
  />

  <section class="section">
    <div class="container rs">
      <nav class="rs__nav" aria-label="Document groups">
        <button v-for="g in ['All', ...resourceGroups]" :key="g" class="rs__tab" :aria-pressed="group === g" @click="group = g">
          {{ g }}
        </button>
        <div class="rs__faq">
          <p>Looking for a quick answer?</p>
          <LinkArrow to="/faq">Frequently asked questions</LinkArrow>
        </div>
      </nav>

      <div>
        <ul class="docs">
          <li v-for="r in list" :key="r.title" class="doc">
            <FileText :size="26" :stroke-width="1.25" class="doc__icon" aria-hidden="true" />
            <div class="doc__text">
              <p class="doc__group">{{ r.group }}</p>
              <h2 class="doc__title">{{ r.title }}</h2>
              <p class="doc__desc">{{ r.description }}</p>
            </div>
            <RouterLink v-if="r.to" :to="r.to" class="btn btn--ghost doc__btn">Open form <ArrowRight :size="16" /></RouterLink>
            <a v-else-if="r.file" :href="r.file" class="btn btn--ghost doc__btn" download>Download</a>
          </li>
        </ul>
        <p class="note-flag rs__note">Official forms, guidelines and policies will be added here as Mak-IRO approves them.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.rs {
  display: grid;
  gap: 40px;
}
@media (min-width: 960px) {
  .rs {
    grid-template-columns: 260px 1fr;
    gap: 72px;
  }
}
.rs__nav {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-content: start;
}
@media (min-width: 960px) {
  .rs__nav {
    position: sticky;
    top: calc(var(--header-h) + 24px);
    flex-direction: column;
    flex-wrap: nowrap;
    gap: 2px;
  }
}
.rs__tab {
  padding: 10px 14px;
  border: 0;
  border-left: 2px solid transparent;
  background: none;
  font-size: var(--step-small);
  font-weight: 500;
  text-align: left;
  color: var(--ink-2);
  cursor: pointer;
}
.rs__tab:hover {
  color: var(--ink);
}
.rs__tab[aria-pressed='true'] {
  border-left-color: var(--maroon);
  background: var(--white);
  color: var(--ink);
  font-weight: 600;
}
.rs__faq {
  display: none;
}
@media (min-width: 960px) {
  .rs__faq {
    display: block;
    margin-top: 32px;
    padding: 20px 14px 0;
    border-top: 1px solid var(--line);
    font-size: var(--step-small);
    color: var(--ink-3);
  }
  .rs__faq .link-arrow {
    margin-top: 8px;
  }
}
.docs {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--line-strong);
}
.doc {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 8px 20px;
  align-items: start;
  padding: 28px 0;
  border-bottom: 1px solid var(--line-strong);
}
@media (min-width: 700px) {
  .doc {
    grid-template-columns: auto 1fr auto;
    align-items: center;
  }
}
.doc__icon {
  color: var(--maroon);
}
.doc__group {
  font-size: var(--step-xs);
  font-weight: 600;
  color: var(--gold-700);
}
.doc__title {
  margin-top: 4px;
  font-size: 1.3125rem;
  line-height: 1.25;
}
.doc__desc {
  margin-top: 6px;
  font-size: var(--step-small);
  color: var(--ink-2);
}
.doc__btn,
.doc__soon {
  grid-column: 2;
  justify-self: start;
}
@media (min-width: 700px) {
  .doc__btn,
  .doc__soon {
    grid-column: 3;
  }
}
.doc__btn {
  min-height: 44px;
}
.doc__soon {
  font-size: var(--step-xs);
  font-weight: 500;
  color: var(--ink-3);
  padding: 6px 12px;
  border: 1px dashed var(--line-strong);
  border-radius: 999px;
}
.rs__note {
  margin-top: 32px;
}
</style>
