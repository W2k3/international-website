<script setup>
import { ref, nextTick } from 'vue'
import { X, ChevronLeft, ChevronRight } from 'lucide-vue-next'
const props = defineProps({ items: { type: Array, required: true } })
const dlg = ref(null)
const cur = ref(0)
let opener = null
async function open(i, e) {
  opener = e.currentTarget
  cur.value = i
  await nextTick()
  dlg.value.showModal()
}
const close = () => {
  dlg.value.close()
}
const step = (d) => (cur.value = (cur.value + d + props.items.length) % props.items.length)
const onKey = (e) => {
  if (e.key === 'ArrowRight') step(1)
  if (e.key === 'ArrowLeft') step(-1)
}
const onClose = () => opener?.focus()
</script>

<template>
  <ul class="lm">
    <li v-for="(it, i) in items" :key="it.src" class="lm__cell" :class="it.span && `lm__cell--${it.span}`">
      <button class="lm__btn" :aria-label="`View photo: ${it.caption}`" @click="open(i, $event)">
        <img :src="it.src" alt="" loading="lazy" />
        <span class="lm__cap">{{ it.caption }}</span>
      </button>
    </li>
  </ul>

  <dialog ref="dlg" class="lb" aria-label="Photo viewer" @keydown="onKey" @close="onClose" @click.self="close">
    <div class="lb__inner">
      <img :src="items[cur].src" :alt="items[cur].caption" class="lb__img" />
      <div class="lb__bar">
        <p>{{ items[cur].caption }}</p>
        <span class="lb__count">{{ cur + 1 }} / {{ items.length }}</span>
      </div>
      <button class="lb__nav lb__nav--prev" aria-label="Previous photo" @click="step(-1)"><ChevronLeft :size="28" :stroke-width="1.25" /></button>
      <button class="lb__nav lb__nav--next" aria-label="Next photo" @click="step(1)"><ChevronRight :size="28" :stroke-width="1.25" /></button>
      <button class="lb__close" aria-label="Close" @click="close"><X :size="24" :stroke-width="1.5" /></button>
    </div>
  </dialog>
</template>

<style scoped>
.lm {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-rows: 160px;
  grid-auto-flow: dense;
  gap: 8px;
  list-style: none;
  margin: 0;
  padding: 0;
}
@media (min-width: 720px) {
  .lm {
    grid-template-columns: repeat(4, 1fr);
    grid-auto-rows: 200px;
    gap: 12px;
  }
}
@media (min-width: 1100px) {
  .lm {
    grid-auto-rows: 230px;
  }
}
.lm__cell--wide {
  grid-column: span 2;
}
.lm__cell--tall {
  grid-row: span 2;
}
.lm__btn {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  overflow: hidden;
  background: var(--sand);
  cursor: zoom-in;
}
.lm__btn img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s var(--ease-out);
}
.lm__cap {
  position: absolute;
  inset: auto 0 0 0;
  padding: 40px 16px 14px;
  background: linear-gradient(to top, rgba(30, 7, 11, 0.85), rgba(30, 7, 11, 0));
  color: var(--white);
  font-size: var(--step-xs);
  line-height: 1.4;
  text-align: left;
  opacity: 0;
  transform: translateY(8px);
  transition:
    opacity 0.3s ease,
    transform 0.35s var(--ease-out);
}
.lm__btn:hover img,
.lm__btn:focus-visible img {
  transform: scale(1.04);
}
.lm__btn:hover .lm__cap,
.lm__btn:focus-visible .lm__cap {
  opacity: 1;
  transform: none;
}
@media (hover: none) {
  .lm__cap {
    display: none;
  }
}

.lb {
  width: 100vw;
  max-width: 100vw;
  height: 100dvh;
  max-height: 100dvh;
  margin: 0;
  padding: 0;
  border: 0;
  background: rgba(20, 5, 8, 0.94);
  color: var(--on-dark);
}
.lb::backdrop {
  background: rgba(20, 5, 8, 0.6);
}
.lb[open] {
  animation: lbIn 0.25s ease;
}
@keyframes lbIn {
  from {
    opacity: 0;
  }
}
.lb__inner {
  position: relative;
  display: grid;
  grid-template-rows: 1fr auto;
  height: 100%;
  padding: 64px var(--gutter) 24px;
}
.lb__img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  min-height: 0;
}
.lb__bar {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  max-width: 1000px;
  width: 100%;
  margin: 20px auto 0;
  font-size: var(--step-small);
  color: var(--on-dark-2);
}
.lb__count {
  flex: none;
  font-variant-numeric: tabular-nums;
}
.lb__nav,
.lb__close {
  position: absolute;
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border: 1px solid var(--on-dark-line);
  border-radius: 50%;
  background: rgba(30, 7, 11, 0.5);
  color: var(--white);
  cursor: pointer;
}
.lb__nav:hover,
.lb__close:hover {
  border-color: var(--gold-300);
}
.lb__nav--prev {
  left: 16px;
  top: 50%;
}
.lb__nav--next {
  right: 16px;
  top: 50%;
}
.lb__close {
  top: 12px;
  right: 16px;
}
</style>
