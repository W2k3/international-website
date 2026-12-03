<script setup>
defineProps({
  steps: { type: Array, required: true }, // [{ t, d }]
  columns: Boolean,
})
</script>

<template>
  <ol class="sl" :class="{ 'sl--cols': columns }">
    <li v-for="(s, i) in steps" :key="s.t" class="sl__item" :class="{ 'sl__item--pending': s.pending }">
      <span class="sl__n">{{ i + 1 }}</span>
      <div>
        <h3 class="sl__t">{{ s.t }}</h3>
        <p class="sl__d">{{ s.d }}</p>
        <p v-if="s.pending" class="sl__tbc">To be confirmed by Mak-IRO</p>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.sl {
  list-style: none;
  margin: 0;
  padding: 0;
}
.sl__item {
  position: relative;
  display: grid;
  grid-template-columns: 44px 1fr;
  gap: 16px;
  padding-bottom: 28px;
}
.sl__item:not(:last-child)::before {
  content: '';
  position: absolute;
  left: 21px;
  top: 44px;
  bottom: 0;
  width: 1px;
  background: var(--line-strong);
}
.sl__n {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--maroon);
  border-radius: 50%;
  font-family: var(--serif);
  font-size: 1.125rem;
  color: var(--maroon);
  background: var(--paper);
}
.sl__t {
  padding-top: 8px;
  font-size: 1.3125rem;
  line-height: 1.2;
}
.sl__d {
  margin-top: 6px;
  font-size: var(--step-small);
  color: var(--ink-2);
  max-width: 52ch;
}

@media (min-width: 960px) {
  .sl--cols {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 48px 32px;
  }
  .sl--cols .sl__item {
    align-content: start;
    grid-template-columns: 1fr;
    gap: 20px;
    padding-bottom: 0;
  }
  .sl--cols .sl__item::before {
    left: 52px;
    right: -24px;
    top: 21px;
    bottom: auto;
    width: auto;
    height: 1px;
  }
  .sl--cols .sl__item:nth-child(4n)::before {
    display: none;
  }
  .sl--cols .sl__t {
    padding-top: 0;
  }
}
.sl__item--pending {
  opacity: 0.72;
}
.sl__tbc {
  margin: 6px 0 0;
  font-size: var(--step-xs);
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--ink-3);
}
</style>
