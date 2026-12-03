<script setup>
defineProps({
  story: { type: Object, required: true },
  large: Boolean,
})
</script>

<template>
  <article class="nc" :class="{ 'nc--large': large }">
    <div class="nc__img"><img :src="story.image" alt="" loading="lazy" /></div>
    <div class="nc__body">
      <p class="nc__cat">{{ story.category }}</p>
      <h3 class="nc__title">
        <RouterLink :to="`/news/${story.slug}`" class="nc__link">{{ story.title }}</RouterLink>
      </h3>
      <p v-if="large" class="nc__sum">{{ story.summary }}</p>
    </div>
  </article>
</template>

<style scoped>
.nc {
  position: relative;
  display: flex;
  flex-direction: column;
}
.nc__img {
  aspect-ratio: 3 / 2;
  overflow: hidden;
  background: var(--sand);
}
.nc--large .nc__img {
  aspect-ratio: 16 / 10;
}
.nc__img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s var(--ease-out);
}
.nc:hover .nc__img img {
  transform: scale(1.03);
}
.nc__body {
  padding-top: 18px;
}
.nc__cat {
  font-size: var(--step-xs);
  font-weight: 600;
  color: var(--maroon);
}
.nc__title {
  margin-top: 8px;
  font-size: 1.3125rem;
  line-height: 1.25;
  letter-spacing: -0.01em;
}
.nc--large .nc__title {
  font-size: clamp(1.5rem, 1.2rem + 1vw, 2rem);
  line-height: 1.15;
}
.nc__link {
  text-decoration: none;
  background-image: linear-gradient(currentColor, currentColor);
  background-size: 0 1px;
  background-position: 0 100%;
  background-repeat: no-repeat;
  transition: background-size 0.4s var(--ease-out);
}
.nc__link::after {
  content: '';
  position: absolute;
  inset: 0;
}
.nc:hover .nc__link {
  background-size: 100% 1px;
}
.nc__sum {
  margin-top: 12px;
  color: var(--ink-2);
  max-width: 56ch;
}
</style>
