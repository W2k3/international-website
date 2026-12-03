<script setup>
import AppIcon from './AppIcon.vue'
const cats = [
  { title: 'Universities', icon: 'School' },
  { title: 'Research institutes', icon: 'FlaskConical' },
  { title: 'International organisations', icon: 'Globe' },
  { title: 'Global networks', icon: 'Network' },
  { title: 'Diplomatic missions', icon: 'Flag' },
]
</script>

<template>
  <ul class="pc">
    <li v-for="c in cats" :key="c.title">
      <AppIcon :name="c.icon" :size="24" :stroke-width="1.25" class="pc__icon" />
      <span>{{ c.title }}</span>
    </li>
  </ul>
</template>

<style scoped>
.pc {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));
  gap: 1px;
  list-style: none;
  margin: 0;
  padding: 0;
  background: var(--line-strong);
  border: 1px solid var(--line-strong);
}
.pc li {
  display: flex;
  flex-direction: column;
  gap: 28px;
  padding: 24px;
  background: var(--sand);
  font-family: var(--serif);
  font-size: 1.25rem;
  line-height: 1.2;
}
.pc__icon {
  color: var(--maroon);
}
</style>
