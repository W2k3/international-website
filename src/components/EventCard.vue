<script setup>
import { computed } from 'vue'
import { Clock, MapPin } from 'lucide-vue-next'
import { isUpcoming } from '@/data/events'
const props = defineProps({ event: { type: Object, required: true } })
const d = computed(() => new Date(props.event.date + 'T00:00:00'))
const day = computed(() => d.value.getDate())
const month = computed(() => d.value.toLocaleString('en-GB', { month: 'short' }))
const year = computed(() => d.value.getFullYear())
</script>

<template>
  <article class="ec">
    <time class="ec__date" :datetime="event.date">
      <span class="ec__day">{{ day }}</span>
      <span class="ec__mon">{{ month }} {{ year }}</span>
    </time>
    <div class="ec__body">
      <p class="ec__cat">
        {{ event.category }}
      </p>
      <h3 class="ec__title">{{ event.title }}</h3>
      <p class="ec__sum">{{ event.summary }}</p>
      <p v-if="event.note" class="ec__note">{{ event.note }}</p>
      <a v-if="event.registerUrl && isUpcoming(event)" :href="event.registerUrl" class="btn btn--primary ec__reg" target="_blank" rel="noopener">Register now</a>
      <a v-if="event.image" :href="event.image" target="_blank" rel="noopener" class="ec__poster">
        <img :src="event.image" :alt="`Poster for ${event.title}`" loading="lazy" />
      </a>
      <div v-if="event.highlights?.length" class="ec__hl">
        <h4 class="ec__hlh">Highlights</h4>
        <figure v-for="h in event.highlights" :key="h.src" class="ec__fig">
          <img :src="h.src" :alt="h.caption" loading="lazy" />
          <figcaption>
            {{ h.caption }}
            <a v-if="h.href" :href="h.href" target="_blank" rel="noopener">View post on X</a>
          </figcaption>
        </figure>
      </div>
      <ul class="ec__meta">
        <li><Clock :size="15" :stroke-width="1.5" aria-hidden="true" />{{ event.time }}</li>
        <li><MapPin :size="15" :stroke-width="1.5" aria-hidden="true" />{{ event.venue }}</li>
      </ul>
    </div>
  </article>
</template>

<style scoped>
.ec {
  display: grid;
  grid-template-columns: 88px 1fr;
  gap: 24px;
  padding: 28px 0;
  border-top: 1px solid var(--line-strong);
}
.ec__date {
  display: grid;
  align-content: start;
  line-height: 1;
}
.ec__day {
  font-family: var(--serif);
  font-size: 3.25rem;
  letter-spacing: -0.03em;
  color: var(--maroon);
}
.ec__mon {
  margin-top: 8px;
  font-size: var(--step-xs);
  font-weight: 600;
  color: var(--ink-3);
}
.ec__cat {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  font-size: var(--step-xs);
  font-weight: 600;
  color: var(--gold-700);
}
.ec__title {
  margin-top: 8px;
  font-size: 1.5rem;
  line-height: 1.2;
}
.ec__sum {
  margin-top: 8px;
  color: var(--ink-2);
  max-width: 60ch;
}
.ec__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
  list-style: none;
  margin: 14px 0 0;
  padding: 0;
  font-size: var(--step-small);
  color: var(--ink-3);
}
.ec__meta li {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.ec__poster {
  display: block;
  max-width: 420px;
  margin: 4px 0 16px;
  border: 1px solid var(--line-strong);
}
.ec__poster img {
  display: block;
  width: 100%;
  height: auto;
}
.ec__note {
  margin: 0 0 16px;
  font-size: var(--step-small);
  color: var(--ink-3);
}
.ec__reg {
  margin-bottom: 16px;
}
.ec__hl {
  margin-top: 20px;
}
.ec__hlh {
  margin-bottom: 12px;
  font-size: 1.125rem;
}
.ec__fig {
  max-width: 560px;
  margin: 0 0 24px;
}
.ec__fig img {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--line-strong);
}
.ec__fig figcaption {
  margin-top: 8px;
  font-size: var(--step-small);
  color: var(--ink-2);
}
.ec__fig figcaption a {
  display: block;
  margin-top: 4px;
  color: var(--maroon);
}
</style>
