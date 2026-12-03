<script setup>
import { computed, ref } from 'vue'

const roles = [
  {
    label: 'Visiting professors',
    src: '/images/visit-prof-sorin.webp',
    caption: 'Prof. Jeanne Sorin visits Makerere University, underscoring the value of research, graduate training and international collaboration.',
  },
  {
    label: 'Visiting scholars',
    src: '/images/visiting-prof-karatas.webp',
    caption: 'Professor Karataş on his most productive year as a visiting scholar at Makerere.',
  },
  {
    label: 'Researchers',
    src: '/images/public-lecture-research.webp',
    caption: 'A public lecture on research collaboration across borders for researchers, faculty and students.',
  },
  {
    label: 'Fellows',
    src: '/images/fulbright-fellows.webp',
    caption: 'Three Mak staff flagged off to the US for the Fulbright Research Fellowship.',
  },
]
const i = ref(0)
const cur = computed(() => roles[i.value])
</script>

<template>
  <div class="ss">
    <div class="ss__stage">
      <TransitionGroup name="xf">
        <img v-for="(r, k) in roles" v-show="k === i" :key="r.src" :src="r.src" alt="" class="ss__img" loading="lazy" />
      </TransitionGroup>
    </div>
    <div class="ss__side">
      <p class="ss__intro">The Office coordinates the hosting of</p>
      <ul class="ss__list">
        <li v-for="(r, k) in roles" :key="r.label">
          <button class="ss__role" :aria-pressed="k === i" @click="i = k" @mouseenter="i = k" @focus="i = k">
            {{ r.label }}
          </button>
        </li>
      </ul>
      <p class="caption ss__cap" aria-live="polite">{{ cur.caption }}</p>
    </div>
  </div>
</template>

<style scoped>
.ss {
  display: grid;
  gap: 32px;
}
@media (min-width: 900px) {
  .ss {
    grid-template-columns: 1.35fr 1fr;
    gap: 56px;
    align-items: stretch;
  }
}
.ss__stage {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--sand);
}
.ss__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 30%;
}
.xf-enter-active,
.xf-leave-active {
  transition: opacity 0.45s ease;
}
.xf-enter-from,
.xf-leave-to {
  opacity: 0;
}
.ss__side {
  display: flex;
  flex-direction: column;
}
.ss__intro {
  font-size: var(--step-small);
  color: var(--ink-3);
}
.ss__list {
  list-style: none;
  margin: 12px 0 0;
  padding: 0;
  border-top: 1px solid var(--line-strong);
}
.ss__list li {
  border-bottom: 1px solid var(--line-strong);
}
.ss__role {
  position: relative;
  display: block;
  width: 100%;
  padding: 16px 0 16px 0;
  border: 0;
  background: none;
  font-family: var(--serif);
  font-size: clamp(1.375rem, 1.1rem + 1vw, 2rem);
  line-height: 1.15;
  letter-spacing: -0.015em;
  text-align: left;
  color: var(--ink-3);
  cursor: pointer;
  transition:
    color 0.25s ease,
    padding-left 0.35s var(--ease-out);
}
.ss__role::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  width: 0;
  height: 1px;
  background: var(--maroon);
  transition: width 0.35s var(--ease-out);
}
.ss__role[aria-pressed='true'] {
  color: var(--ink);
  padding-left: 36px;
}
.ss__role[aria-pressed='true']::before {
  width: 24px;
}
.ss__cap {
  margin-top: auto;
  padding-top: 20px;
  min-height: 4.5em;
}
</style>
