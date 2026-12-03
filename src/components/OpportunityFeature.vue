<script setup>
import { Clock, MapPin } from 'lucide-vue-next'
import LinkArrow from './LinkArrow.vue'
import { events, isUpcoming } from '@/data/events'

// Most recent event that has a poster. The poster is the EU - Uganda Study Fair.
const ev = [...events].filter((e) => e.image).sort((a, b) => b.date.localeCompare(a.date))[0]
const d = ev ? new Date(ev.date + 'T00:00:00') : null
const when = d ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : ''
</script>

<template>
  <article v-if="ev" class="of">
    <a :href="ev.image" target="_blank" rel="noopener" class="of__poster">
      <img :src="ev.image" :alt="`Poster for ${ev.title}`" loading="lazy" />
    </a>
    <div class="of__body">
      <p class="of__kicker">{{ isUpcoming(ev) ? 'Upcoming opportunity' : 'Recent opportunity' }}</p>
      <h3 class="of__title">{{ ev.title }}</h3>
      <p class="of__sum">{{ ev.summary }}</p>
      <p v-if="ev.note" class="of__note">{{ ev.note }}</p>
      <ul class="of__meta">
        <li>{{ when }}</li>
        <li><Clock :size="15" :stroke-width="1.5" aria-hidden="true" />{{ ev.time }}</li>
        <li><MapPin :size="15" :stroke-width="1.5" aria-hidden="true" />{{ ev.venue }}</li>
      </ul>
      <div class="of__actions">
        <a v-if="ev.registerUrl && isUpcoming(ev)" :href="ev.registerUrl" class="btn btn--primary" target="_blank" rel="noopener">Register now</a>
        <LinkArrow to="/events">All events</LinkArrow>
      </div>
    </div>
  </article>
</template>

<style scoped>
.of {
  display: grid;
  gap: 28px;
  align-items: center;
  margin-top: 40px;
  padding: 24px;
  border: 1px solid var(--line-strong);
  background: var(--white, #fff);
}
@media (min-width: 800px) {
  .of {
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    gap: 48px;
    padding: 32px;
  }
}
.of__poster {
  display: block;
}
.of__poster img {
  display: block;
  width: 100%;
  height: auto;
}
.of__kicker {
  margin: 0 0 12px;
  font-size: var(--step-small);
  font-weight: 600;
  color: var(--gold-700);
}
.of__title {
  margin: 0 0 12px;
  font-family: var(--serif);
  font-size: var(--step-h3);
  font-weight: 400;
  line-height: 1.15;
}
.of__sum {
  margin: 0 0 16px;
  color: var(--ink-2);
}
.of__meta {
  display: grid;
  gap: 6px;
  margin: 0 0 24px;
  padding: 0;
  list-style: none;
  font-size: var(--step-small);
  color: var(--ink-3);
}
.of__meta li {
  display: flex;
  align-items: center;
  gap: 8px;
}
.of__note {
  margin: 0 0 16px;
  font-size: var(--step-small);
  color: var(--ink-3);
}
.of__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 24px;
}
</style>
