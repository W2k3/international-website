<script setup>
import { ChevronRight } from 'lucide-vue-next'
defineProps({
  title: { type: String, required: true },
  lede: String,
  image: String,
  imagePosition: { type: String, default: 'center' },
  crumbs: { type: Array, default: () => [] }, // [{label, to}]
})
</script>

<template>
  <section class="ph" :class="{ 'ph--image': image }">
    <img v-if="image" :src="image" alt="" class="ph__img" :style="{ objectPosition: imagePosition }" fetchpriority="high" />
    <svg v-else class="ph__grid" viewBox="0 0 600 600" aria-hidden="true">
      <circle cx="300" cy="300" r="290" />
      <ellipse cx="300" cy="300" rx="200" ry="290" />
      <ellipse cx="300" cy="300" rx="100" ry="290" />
      <line x1="300" y1="10" x2="300" y2="590" />
      <ellipse cx="300" cy="300" rx="290" ry="100" />
      <line x1="10" y1="300" x2="590" y2="300" />
      <ellipse cx="300" cy="300" rx="290" ry="200" />
    </svg>
    <div class="container ph__inner">
      <nav v-if="crumbs.length" class="ph__crumbs" aria-label="Breadcrumb">
        <ol>
          <li><RouterLink to="/">Home</RouterLink></li>
          <li v-for="c in crumbs" :key="c.label">
            <ChevronRight :size="14" aria-hidden="true" />
            <RouterLink v-if="c.to" :to="c.to">{{ c.label }}</RouterLink>
            <span v-else aria-current="page">{{ c.label }}</span>
          </li>
        </ol>
      </nav>
      <h1 class="ph__title">{{ title }}</h1>
      <p v-if="lede" class="ph__lede">{{ lede }}</p>
      <div v-if="$slots.default" class="ph__actions"><slot /></div>
    </div>
  </section>
</template>

<style scoped>
.ph {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background: var(--maroon-900);
  color: var(--on-dark);
  padding: calc(var(--header-h) + clamp(56px, 8vw, 112px)) 0 clamp(56px, 7vw, 96px);
}
.ph--image {
  min-height: min(78vh, 680px);
  display: flex;
  align-items: flex-end;
}
.ph--image::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(to top, rgba(30, 7, 11, 0.92) 0%, rgba(30, 7, 11, 0.55) 45%, rgba(30, 7, 11, 0.2) 100%),
    linear-gradient(to right, rgba(30, 7, 11, 0.55), rgba(30, 7, 11, 0) 70%);
}
.ph__img {
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.ph__grid {
  position: absolute;
  z-index: -1;
  right: -8%;
  top: 50%;
  width: min(62vw, 720px);
  transform: translateY(-46%);
  fill: none;
  stroke: var(--gold-300);
  stroke-width: 0.6;
  opacity: 0.22;
}
.ph__inner {
  position: relative;
}
.ph__crumbs ol {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  list-style: none;
  margin: 0 0 28px;
  padding: 0;
  font-size: var(--step-xs);
  color: var(--on-dark-2);
}
.ph__crumbs li {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.ph__crumbs a {
  text-decoration: none;
}
.ph__crumbs a:hover {
  color: var(--white);
}
.ph__title {
  max-width: 18ch;
  font-size: clamp(2.5rem, 1.5rem + 4vw, 4.5rem);
  line-height: 1.02;
  letter-spacing: -0.03em;
}
.ph__lede {
  max-width: 58ch;
  margin-top: 24px;
  font-size: var(--step-lede);
  line-height: 1.6;
  color: var(--on-dark-2);
}
.ph__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 36px;
}
</style>
