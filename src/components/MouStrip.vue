<script setup>
import { ref } from 'vue'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'
defineProps({ items: { type: Array, required: true } })
const track = ref(null)
const scroll = (dir) => {
  const el = track.value
  const card = el.querySelector('li')
  el.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: 'smooth' })
}
</script>

<template>
  <div class="ms">
    <div class="ms__ctrl">
      <button class="ms__btn" aria-label="Previous" @click="scroll(-1)"><ArrowLeft :size="18" :stroke-width="1.5" /></button>
      <button class="ms__btn" aria-label="Next" @click="scroll(1)"><ArrowRight :size="18" :stroke-width="1.5" /></button>
    </div>
    <ul ref="track" class="ms__track" tabindex="0" aria-label="Recent partnership signings">
      <li v-for="it in items" :key="it.src" class="ms__item">
        <figure>
          <div class="ms__img"><img :src="it.src" alt="" loading="lazy" /></div>
          <figcaption>{{ it.caption }}</figcaption>
        </figure>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.ms {
  position: relative;
}
.ms__ctrl {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-bottom: 20px;
}
.ms__btn {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  background: none;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}
.ms__btn:hover {
  background: var(--maroon);
  border-color: var(--maroon);
  color: var(--white);
}
.ms__track {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: min(82%, 420px);
  gap: 24px;
  margin: 0 calc(var(--gutter) * -1);
  padding: 0 var(--gutter) 12px;
  list-style: none;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: var(--gutter);
  scrollbar-width: thin;
  scrollbar-color: var(--line-strong) transparent;
}
.ms__item {
  scroll-snap-align: start;
}
.ms__item figure {
  margin: 0;
}
.ms__img {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--sand);
}
.ms__img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.ms__item figcaption {
  margin-top: 14px;
  font-family: var(--serif);
  font-size: 1.1875rem;
  line-height: 1.3;
  letter-spacing: -0.005em;
}
</style>
