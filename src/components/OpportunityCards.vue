<script setup>
import { ArrowRight } from 'lucide-vue-next'
// Scholarships & fellowships is hidden until Mak-IRO confirms what it handles (the source mentions
// scholarships only as something embassy relationships support). Re-add the card when confirmed.
const items = [
  {
    title: 'Study abroad',
    text: 'Information on partner universities and credit equivalency for Makerere students going abroad.',
    to: '/opportunities/study-abroad',
    image: '/images/youth-conference-turkey.webp',
  },
  {
    title: 'Exchange programmes',
    text: 'Semester and short-term exchanges and academic mobility for students and staff.',
    to: '/opportunities#exchange',
    image: '/images/exchange-norway-field.webp',
  },
  {
    title: 'Visiting scholars',
    text: 'Hosting visiting professors, scholars, researchers and fellows at Makerere.',
    to: '/opportunities#visiting',
    image: '/images/visiting-prof-karatas.webp',
  },
]
</script>

<template>
  <ul class="oc">
    <li v-for="it in items" :key="it.title" class="oc__item">
      <RouterLink :to="it.to" class="oc__card">
        <span class="oc__img"><img :src="it.image" alt="" loading="lazy" /></span>
        <span class="oc__body">
          <span class="oc__title">{{ it.title }}</span>
          <span class="oc__text">{{ it.text }}</span>
          <span class="oc__more">Explore <ArrowRight :size="16" :stroke-width="1.75" aria-hidden="true" /></span>
        </span>
      </RouterLink>
    </li>
  </ul>
</template>

<style scoped>
.oc {
  display: grid;
  gap: 24px;
  list-style: none;
  margin: 0;
  padding: 0;
}
@media (min-width: 700px) {
  .oc {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 1000px) {
  .oc {
    grid-template-columns: repeat(3, 1fr);
  }
}
.oc__card {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 420px;
  overflow: hidden;
  color: var(--white);
  text-decoration: none;
  background: var(--maroon-900);
}
.oc__img {
  position: absolute;
  inset: 0;
}
.oc__img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.9s var(--ease-out);
}
.oc__img::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(30, 7, 11, 0.95) 0%, rgba(30, 7, 11, 0.55) 45%, rgba(30, 7, 11, 0.05) 80%);
  transition: background-color 0.4s ease;
}
.oc__card:hover .oc__img img,
.oc__card:focus-visible .oc__img img {
  transform: scale(1.05);
}
.oc__body {
  position: relative;
  display: flex;
  flex-direction: column;
  margin-top: auto;
  padding: 28px;
}
.oc__title {
  font-family: var(--serif);
  font-size: 1.875rem;
  line-height: 1.1;
  letter-spacing: -0.02em;
}
.oc__text {
  margin-top: 10px;
  font-size: var(--step-small);
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.82);
}
.oc__more {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
  font-size: var(--step-small);
  font-weight: 600;
  color: var(--gold-300);
}
.oc__more svg {
  transition: transform 0.3s var(--ease-out);
}
.oc__card:hover .oc__more svg {
  transform: translateX(4px);
}
</style>
