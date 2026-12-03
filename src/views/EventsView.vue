<script setup>
import PageHero from '@/components/PageHero.vue'
import EventCard from '@/components/EventCard.vue'
import { computed } from 'vue'
import { events, eventCategories, isUpcoming } from '@/data/events'

const upcoming = computed(() => events.filter(isUpcoming))
const recent = computed(() => events.filter((e) => !isUpcoming(e)).reverse())
</script>

<template>
  <PageHero
    title="Events"
    lede="Orientation, conferences, cultural celebrations, public lectures, delegation visits and exchange information sessions."
    image="/images/life-intl-students-day-2025.webp"
    image-position="center 30%"
    :crumbs="[{ label: 'News & events', to: '/news' }, { label: 'Events' }]"
  />

  <section class="section">
    <div class="container ev">
      <aside class="ev__side">
        <h2 class="ev__h">Types of events</h2>
        <ul class="checklist">
          <li v-for="c in eventCategories" :key="c">{{ c }}</li>
        </ul>
      </aside>
      <div>
        <h2 class="h2 ev__title">Upcoming</h2>
        <div v-if="upcoming.length" class="ev__list">
          <EventCard v-for="e in upcoming" :key="e.slug" :event="e" />
        </div>
        <p v-else class="ev__empty">No events are scheduled right now. Check back soon, or follow @MakerereGlobal for updates.</p>
        <template v-if="recent.length">
          <h2 class="h2 ev__title ev__title--recent">Recent</h2>
          <div class="ev__list">
            <EventCard v-for="e in recent" :key="e.slug" :event="e" />
          </div>
        </template>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ev {
  display: grid;
  gap: 56px;
}
@media (min-width: 960px) {
  .ev {
    grid-template-columns: 300px 1fr;
    gap: 96px;
  }
}
.ev__h {
  margin-bottom: 18px;
  font-size: 1.375rem;
}
.ev__note {
  margin-top: 28px;
}
.ev__title {
  margin-bottom: 24px;
}
.ev__list :deep(.ec:last-child) {
  border-bottom: 1px solid var(--line-strong);
}
.ev__empty {
  margin: 0;
  color: var(--ink-2);
}
.ev__title--recent {
  margin-top: 56px;
}
</style>
