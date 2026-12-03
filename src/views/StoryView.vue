<script setup>
import { computed, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft } from 'lucide-vue-next'
import NewsCard from '@/components/NewsCard.vue'
import SectionHead from '@/components/SectionHead.vue'
import { news, findStory } from '@/data/news'

const props = defineProps({ slug: { type: String, required: true } })
const router = useRouter()
const story = computed(() => findStory(props.slug))
const more = computed(() => {
  const same = news.filter((n) => n.slug !== props.slug && n.category === story.value?.category)
  const rest = news.filter((n) => n.slug !== props.slug && n.category !== story.value?.category)
  return [...same, ...rest].slice(0, 3)
})
watchEffect(() => {
  if (!story.value) return router.replace('/news')
  document.title = `${story.value.title} | Mak-IRO, Makerere University`
})
</script>

<template>
  <article v-if="story" :key="story.slug">
    <header class="sh">
      <div class="container sh__inner">
        <RouterLink to="/news" class="sh__back"><ArrowLeft :size="16" :stroke-width="1.75" /> All news</RouterLink>
        <p class="sh__cat">
          <RouterLink :to="{ path: '/news', query: { category: story.category } }">{{ story.category }}</RouterLink>
        </p>
        <h1 class="sh__title">{{ story.title }}</h1>
        <p class="sh__lede">{{ story.summary }}</p>
      </div>
    </header>

    <div class="container">
      <figure class="sf">
        <img :src="story.image" :alt="story.title" />
      </figure>
    </div>

    <div class="container sb">
      <div class="sb__body">
        <p class="note-flag">The full story will be published here by Mak-IRO Communications.</p>
      </div>
    </div>
  </article>

  <section class="section section--white">
    <div class="container">
      <SectionHead kicker="More news" title="Related stories" />
      <div class="more">
        <NewsCard v-for="s in more" :key="s.slug" :story="s" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.sh {
  background: var(--maroon-900);
  color: var(--on-dark);
  padding: calc(var(--header-h) + clamp(48px, 7vw, 96px)) 0 clamp(160px, 18vw, 240px);
}
.sh__inner {
  max-width: calc(880px + var(--gutter) * 2);
}
.sh__back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 40px;
  font-size: var(--step-small);
  font-weight: 600;
  color: var(--on-dark-2);
  text-decoration: none;
}
.sh__back:hover {
  color: var(--white);
}
.sh__cat a {
  font-size: var(--step-small);
  font-weight: 600;
  color: var(--gold-300);
  text-decoration: none;
}
.sh__title {
  margin-top: 16px;
  font-size: clamp(2.125rem, 1.4rem + 2.8vw, 3.5rem);
  line-height: 1.06;
  letter-spacing: -0.025em;
}
.sh__lede {
  margin-top: 24px;
  font-size: var(--step-lede);
  color: var(--on-dark-2);
  max-width: 60ch;
}
.sf {
  max-width: 1080px;
  margin: calc(clamp(160px, 18vw, 240px) * -1 + 40px) auto 0;
}
.sf img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  background: var(--sand);
}
.sb {
  max-width: calc(880px + var(--gutter) * 2);
  padding-block: 48px var(--section-y);
}
.more {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: 40px 32px;
}
</style>
