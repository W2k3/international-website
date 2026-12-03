<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-vue-next'
import SiteLogo from './SiteLogo.vue'
import { nav } from '@/data/site'

const route = useRoute()
const scrolled = ref(false)
const open = ref(null) // index of open desktop dropdown
const drawer = ref(false)
const drawerOpen = ref(null)
let closeTimer

const onScroll = () => (scrolled.value = window.scrollY > 24)
const onKey = (e) => {
  if (e.key === 'Escape') {
    open.value = null
    drawer.value = false
  }
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
})

watch(
  () => route.fullPath,
  () => {
    open.value = null
    drawer.value = false
  },
)
watch(drawer, (v) => document.documentElement.style.setProperty('overflow', v ? 'hidden' : ''))

const enter = (i) => {
  clearTimeout(closeTimer)
  open.value = i
}
const leave = () => {
  closeTimer = setTimeout(() => (open.value = null), 140)
}
const isActive = (item) => item.to !== '/' && route.path.startsWith(item.to.split(/[?#]/)[0])
</script>

<template>
  <header class="hdr" :class="{ 'hdr--solid': scrolled || open !== null, 'hdr--drawer': drawer }">
    <div class="container hdr__bar">
      <SiteLogo :light="!(scrolled || open !== null) || drawer" />

      <nav class="hdr__nav" aria-label="Main">
        <ul>
          <li
            v-for="(item, i) in nav"
            :key="item.label"
            class="hdr__item"
            @mouseenter="item.children && enter(i)"
            @mouseleave="item.children && leave()"
          >
            <RouterLink v-if="!item.children" :to="item.to" class="hdr__link" :class="{ 'is-active': isActive(item) }">
              {{ item.label }}
            </RouterLink>
            <template v-else>
              <button
                class="hdr__link"
                :class="{ 'is-active': isActive(item) }"
                :aria-expanded="open === i"
                :aria-controls="`dd-${i}`"
                @click="open = open === i ? null : i"
              >
                {{ item.label }}
                <ChevronDown :size="14" :stroke-width="2" class="hdr__chev" aria-hidden="true" />
              </button>
              <Transition name="dd">
                <div v-show="open === i" :id="`dd-${i}`" class="dd">
                  <p class="dd__blurb">{{ item.blurb }}</p>
                  <ul>
                    <li v-for="c in item.children" :key="c.to">
                      <RouterLink :to="c.to" class="dd__link">
                        {{ c.label }}
                        <ArrowRight :size="15" :stroke-width="1.75" aria-hidden="true" />
                      </RouterLink>
                    </li>
                  </ul>
                </div>
              </Transition>
            </template>
          </li>
        </ul>
      </nav>

      <div class="hdr__actions">
        <RouterLink to="/opportunities" class="btn btn--primary hdr__cta">Explore opportunities</RouterLink>
        <button
          class="hdr__burger"
          :aria-expanded="drawer"
          aria-controls="drawer"
          :aria-label="drawer ? 'Close menu' : 'Open menu'"
          @click="drawer = !drawer"
        >
          <X v-if="drawer" :size="24" :stroke-width="1.5" />
          <Menu v-else :size="24" :stroke-width="1.5" />
        </button>
      </div>
    </div>

    <Transition name="drawer">
      <div v-show="drawer" id="drawer" class="drawer">
        <nav class="container" aria-label="Main (mobile)">
          <ul class="drawer__list">
            <li v-for="(item, i) in nav" :key="item.label">
              <RouterLink v-if="!item.children" :to="item.to" class="drawer__top">{{ item.label }}</RouterLink>
              <template v-else>
                <button class="drawer__top" :aria-expanded="drawerOpen === i" @click="drawerOpen = drawerOpen === i ? null : i">
                  {{ item.label }}
                  <ChevronDown :size="20" :stroke-width="1.5" class="drawer__chev" aria-hidden="true" />
                </button>
                <ul v-show="drawerOpen === i" class="drawer__sub">
                  <li v-for="c in item.children" :key="c.to">
                    <RouterLink :to="c.to">{{ c.label }}</RouterLink>
                  </li>
                </ul>
              </template>
            </li>
          </ul>
          <div class="drawer__ctas">
            <RouterLink to="/opportunities" class="btn btn--gold">Explore opportunities</RouterLink>
            <RouterLink to="/partner" class="btn btn--ghost-light">Partner with Makerere</RouterLink>
          </div>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.hdr {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 50;
  color: var(--white);
  transition:
    background-color 0.3s ease,
    color 0.3s ease,
    box-shadow 0.3s ease;
}
.hdr::before {
  /* legibility scrim over hero photography */
  content: '';
  position: absolute;
  inset: 0 0 -40px 0;
  background: linear-gradient(to bottom, rgba(20, 6, 9, 0.55), rgba(20, 6, 9, 0));
  pointer-events: none;
  transition: opacity 0.3s ease;
}
.hdr--solid {
  background: rgba(248, 245, 239, 0.96);
  backdrop-filter: saturate(1.4) blur(10px);
  color: var(--ink);
  box-shadow: 0 1px 0 var(--line);
}
.hdr--solid::before,
.hdr--drawer::before {
  opacity: 0;
}
.hdr--drawer {
  background: var(--maroon-950);
  color: var(--on-dark);
  box-shadow: none;
}
.hdr__bar {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  height: var(--header-h);
}

.hdr__nav {
  display: none;
}
.hdr__nav > ul {
  display: flex;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.hdr__item {
  position: relative;
}
.hdr__link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 44px;
  padding: 0 12px;
  border: 0;
  background: none;
  font-size: 0.9375rem;
  font-weight: 500;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  position: relative;
}
.hdr__link::after {
  content: '';
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 6px;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s var(--ease-out);
}
.hdr__link:hover::after,
.hdr__link.is-active::after,
.hdr__link[aria-expanded='true']::after {
  transform: scaleX(1);
}
.hdr__chev {
  transition: transform 0.25s ease;
}
[aria-expanded='true'] > .hdr__chev {
  transform: rotate(180deg);
}

.dd {
  position: absolute;
  top: calc(100% + 14px);
  left: 0;
  width: 320px;
  padding: 22px 12px 12px;
  background: var(--white);
  color: var(--ink);
  border-top: 2px solid var(--maroon);
  box-shadow: 0 24px 48px -24px rgba(42, 10, 16, 0.35);
}
.dd::before {
  /* hover bridge */
  content: '';
  position: absolute;
  top: -16px;
  left: 0;
  right: 0;
  height: 16px;
}
.dd__blurb {
  padding: 0 12px 14px;
  margin-bottom: 6px;
  font-family: var(--serif);
  font-size: 1.0625rem;
  line-height: 1.35;
  color: var(--ink-2);
  border-bottom: 1px solid var(--line);
}
.dd ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
.dd__link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  font-size: 0.9375rem;
  font-weight: 500;
  text-decoration: none;
}
.dd__link svg {
  opacity: 0;
  transform: translateX(-6px);
  transition:
    opacity 0.2s ease,
    transform 0.25s var(--ease-out);
  color: var(--maroon);
}
.dd__link:hover {
  background: var(--paper);
}
.dd__link:hover svg,
.dd__link:focus-visible svg {
  opacity: 1;
  transform: none;
}
.dd-enter-active,
.dd-leave-active {
  transition:
    opacity 0.18s ease,
    transform 0.22s var(--ease-out);
}
.dd-enter-from,
.dd-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.hdr__actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.hdr__cta {
  display: none;
  min-height: 44px;
  padding: 0 18px;
  white-space: nowrap;
}
.hdr__burger {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 0;
  background: none;
  cursor: pointer;
}

.drawer {
  position: fixed;
  inset: var(--header-h) 0 0 0;
  overflow-y: auto;
  background: var(--maroon-950);
  color: var(--on-dark);
  padding-bottom: 48px;
}
.drawer__list {
  list-style: none;
  margin: 8px 0 0;
  padding: 0;
}
.drawer__list > li {
  border-bottom: 1px solid var(--on-dark-line);
}
.drawer__top {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  padding: 18px 0;
  border: 0;
  background: none;
  font-family: var(--serif);
  font-size: 1.625rem;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
}
.drawer__chev {
  transition: transform 0.25s ease;
}
[aria-expanded='true'] > .drawer__chev {
  transform: rotate(180deg);
}
.drawer__sub {
  list-style: none;
  margin: 0;
  padding: 0 0 16px;
}
.drawer__sub a {
  display: block;
  padding: 9px 0;
  color: var(--on-dark-2);
  text-decoration: none;
}
.drawer__ctas {
  display: grid;
  gap: 12px;
  margin-top: 32px;
}
.drawer-enter-active,
.drawer-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.3s var(--ease-out);
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (min-width: 640px) {
  .hdr__cta {
    display: inline-flex;
  }
}
@media (min-width: 1240px) {
  .hdr__nav {
    display: block;
  }
  .hdr__burger,
  .drawer {
    display: none;
  }
}
@media (min-width: 1240px) and (max-width: 1379px) {
  .hdr__cta {
    display: none;
  }
}
</style>
