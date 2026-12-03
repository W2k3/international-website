<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { geoEqualEarth, geoPath, geoGraticule10 } from 'd3-geo'
import { feature } from 'topojson-client'
import world from 'world-atlas/countries-110m.json'
import { countries, KAMPALA } from '@/data/connections'

const W = 1000
const H = 520

const land = feature(world, world.objects.countries).features.filter((f) => f.id !== '010')
const projection = geoEqualEarth().fitExtent(
  [
    [8, 8],
    [W - 8, H - 8],
  ],
  { type: 'FeatureCollection', features: land },
)
const path = geoPath(projection)
const graticule = path(geoGraticule10())
const byId = new Map(countries.map((c) => [c.id, c]))
const home = projection(KAMPALA.coords)

const shapes = land.map((f) => ({ id: f.id, d: path(f), data: byId.get(f.id) ?? null, isHome: f.id === '800' }))

function arc(to) {
  const [x1, y1] = home
  const [x2, y2] = to
  const dx = x2 - x1
  const dy = y2 - y1
  const d = Math.hypot(dx, dy) || 1
  let nx = -dy / d
  let ny = dx / d
  if (ny > 0) {
    nx = -nx
    ny = -ny
  }
  const lift = Math.min(d * 0.32, 150)
  const cx = (x1 + x2) / 2 + nx * lift
  const cy = (y1 + y2) / 2 + ny * lift
  return `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`
}

const arcs = countries.flatMap((c) =>
  c.links
    .filter((l) => l.coords)
    .map((l, i) => {
      const p = projection(l.coords)
      return { key: `${c.id}-${i}`, country: c.id, kind: c.kind, d: arc(p), end: p }
    }),
)

const partners = countries.filter((c) => c.kind === 'partner')
const communities = countries.filter((c) => c.kind === 'community')
const linkCount = partners.reduce((n, c) => n + c.links.length, 0)

const selected = ref(partners[0].id)
const hovered = ref(null)
const active = computed(() => byId.get(selected.value))
const focusId = computed(() => hovered.value ?? selected.value)

const select = (id) => {
  if (byId.has(id)) selected.value = id
}

// draw arcs when the map scrolls into view
const root = ref(null)
const drawn = ref(false)
let io
onMounted(() => {
  if (!('IntersectionObserver' in window)) return (drawn.value = true)
  io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        drawn.value = true
        io.disconnect()
      }
    },
    { threshold: 0.25 },
  )
  io.observe(root.value)
})
onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <div ref="root" class="wm" :class="{ 'is-drawn': drawn }">
    <div class="wm__stage">
      <svg class="wm__svg" :viewBox="`0 0 ${W} ${H}`" role="img" aria-labelledby="wm-title wm-desc">
        <title id="wm-title">Makerere’s international connections</title>
        <desc id="wm-desc">
          A world map with lines from Kampala to {{ partners.length }} partner countries and {{ communities.length }} countries with student communities at Makerere.
        </desc>
        <path :d="graticule" class="wm__grat" />
        <g>
          <path
            v-for="s in shapes"
            :key="s.id"
            :d="s.d"
            class="wm__land"
            :class="{
              'is-home': s.isHome,
              'is-partner': s.data?.kind === 'partner',
              'is-community': s.data?.kind === 'community',
              'is-focus': s.data && s.id === focusId,
            }"
            @click="select(s.id)"
            @mouseenter="s.data && (hovered = s.id)"
            @mouseleave="hovered = null"
          />
        </g>
        <g class="wm__arcs">
          <path
            v-for="(a, i) in arcs"
            :key="a.key"
            :d="a.d"
            pathLength="1"
            class="wm__arc"
            :class="[`wm__arc--${a.kind}`, { 'is-focus': a.country === focusId }]"
            :style="{ transitionDelay: `${0.15 + i * 0.07}s` }"
          />
        </g>
        <g>
          <circle
            v-for="a in arcs"
            :key="`p-${a.key}`"
            :cx="a.end[0]"
            :cy="a.end[1]"
            :r="a.country === focusId ? 4.5 : 3"
            class="wm__pt"
            :class="[`wm__pt--${a.kind}`, { 'is-focus': a.country === focusId }]"
          />
        </g>
        <g class="wm__home" :transform="`translate(${home[0]},${home[1]})`">
          <circle r="14" class="wm__pulse" />
          <circle r="5.5" class="wm__dot" />
          <text x="12" y="22" class="wm__label">Kampala</text>
        </g>
      </svg>
    </div>

    <div class="wm__side">
      <div class="wm__legend">
        <span><i class="sw sw--partner" /> Partnerships, agreements &amp; exchanges</span>
        <span><i class="sw sw--community" /> Student communities on campus</span>
      </div>

      <div class="wm__pick" role="group" aria-label="Choose a country">
        <button
          v-for="c in countries"
          :key="c.id"
          class="chip"
          :class="[`chip--${c.kind}`, { 'is-on': c.id === selected }]"
          :aria-pressed="c.id === selected"
          @click="select(c.id)"
          @mouseenter="hovered = c.id"
          @mouseleave="hovered = null"
        >
          {{ c.name }}
        </button>
      </div>

      <Transition name="panel" mode="out-in">
        <article v-if="active" :key="active.id" class="wm__panel" aria-live="polite">
          <div class="wm__photo"><img :src="active.image" alt="" loading="lazy" /></div>
          <div class="wm__body">
            <p class="wm__kind">{{ active.kind === 'partner' ? 'Partner country' : 'Student community' }}</p>
            <h3 class="wm__name">{{ active.name }}</h3>
            <ul class="wm__links">
              <li v-for="l in active.links" :key="l.name">
                <span class="wm__type">{{ l.type }}</span>
                <span>
                  <strong>{{ l.name }}</strong>
                  <span class="wm__detail">{{ l.detail }}</span>
                </span>
              </li>
            </ul>
          </div>
        </article>
      </Transition>

      <p class="wm__foot">
        {{ linkCount }} connections across {{ partners.length }} countries, drawn from recent Mak-IRO activity.
      </p>
    </div>
  </div>
</template>

<style scoped>
.wm {
  display: grid;
  gap: 40px;
}
@media (min-width: 1100px) {
  .wm {
    grid-template-columns: minmax(0, 2.3fr) minmax(320px, 1fr);
    align-items: start;
    gap: 56px;
  }
}
.wm__stage {
  position: relative;
  margin-inline: calc(var(--gutter) * -0.5);
}
.wm__svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}
.wm__grat {
  fill: none;
  stroke: rgba(246, 239, 230, 0.06);
  stroke-width: 0.6;
}
.wm__land {
  fill: rgba(246, 239, 230, 0.09);
  stroke: rgba(42, 10, 16, 0.9);
  stroke-width: 0.5;
  transition: fill 0.25s ease;
}
.wm__land.is-partner {
  fill: rgba(220, 182, 92, 0.3);
  cursor: pointer;
}
.wm__land.is-community {
  fill: rgba(246, 239, 230, 0.26);
  cursor: pointer;
}
.wm__land.is-focus {
  fill: rgba(220, 182, 92, 0.7);
}
.wm__land.is-community.is-focus {
  fill: rgba(246, 239, 230, 0.6);
}
.wm__land.is-home {
  fill: var(--gold);
}

.wm__arc {
  fill: none;
  stroke: var(--gold-300);
  stroke-width: 1.1;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  opacity: 0.55;
  transition:
    stroke-dashoffset 1.6s var(--ease-out),
    opacity 0.3s ease,
    stroke-width 0.3s ease;
}
.wm__arc--community {
  stroke: var(--on-dark);
  opacity: 0.4;
}
.is-drawn .wm__arc {
  stroke-dashoffset: 0;
}
.wm__arc.is-focus {
  opacity: 1;
  stroke-width: 2;
}
.wm__pt {
  fill: var(--maroon-900);
  stroke: var(--gold-300);
  stroke-width: 1.5;
  opacity: 0;
  transition:
    opacity 0.4s ease 1.2s,
    r 0.25s ease;
}
.wm__pt--community {
  stroke: var(--on-dark);
}
.is-drawn .wm__pt {
  opacity: 1;
}
.wm__pt.is-focus {
  fill: var(--gold-300);
}
.wm__pt--community.is-focus {
  fill: var(--on-dark);
}
.wm__dot {
  fill: var(--gold-300);
  stroke: var(--maroon-900);
  stroke-width: 2;
}
.wm__pulse {
  fill: none;
  stroke: var(--gold-300);
  stroke-width: 1;
  transform-box: fill-box;
  transform-origin: center;
  animation: pulse 2.8s var(--ease-out) infinite;
}
@keyframes pulse {
  from {
    transform: scale(0.4);
    opacity: 0.9;
  }
  to {
    transform: scale(2.2);
    opacity: 0;
  }
}
.wm__label {
  fill: var(--on-dark);
  font-family: var(--sans);
  font-size: 13px;
  font-weight: 600;
  paint-order: stroke;
  stroke: var(--maroon-900);
  stroke-width: 4px;
}

.wm__legend {
  display: grid;
  gap: 8px;
  font-size: var(--step-xs);
  color: var(--on-dark-2);
}
.wm__legend span {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}
.sw {
  display: inline-block;
  width: 22px;
  height: 0;
  border-top: 2px solid var(--gold-300);
}
.sw--community {
  border-top-color: rgba(246, 239, 230, 0.6);
}

.wm__pick {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 24px;
}
.chip {
  padding: 6px 12px;
  border: 1px solid var(--on-dark-line);
  border-radius: 999px;
  background: none;
  font-size: var(--step-xs);
  font-weight: 500;
  color: var(--on-dark-2);
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    color 0.2s ease;
}
.chip:hover {
  border-color: rgba(246, 239, 230, 0.5);
  color: var(--on-dark);
}
.chip.is-on {
  background: var(--gold-300);
  border-color: var(--gold-300);
  color: var(--ink);
}
.chip--community.is-on {
  background: var(--on-dark);
  border-color: var(--on-dark);
}

.wm__panel {
  margin-top: 28px;
  background: rgba(246, 239, 230, 0.05);
  border: 1px solid var(--on-dark-line);
}
.wm__photo {
  aspect-ratio: 16 / 9;
  overflow: hidden;
}
.wm__photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.wm__body {
  padding: 22px 24px 26px;
}
.wm__kind {
  font-size: var(--step-xs);
  font-weight: 600;
  color: var(--gold-300);
}
.wm__name {
  margin-top: 6px;
  font-size: 1.75rem;
}
.wm__links {
  list-style: none;
  margin: 18px 0 0;
  padding: 0;
  display: grid;
  gap: 14px;
}
.wm__links li {
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: 12px;
  font-size: var(--step-small);
  line-height: 1.45;
}
.wm__links strong {
  display: block;
  font-weight: 600;
}
.wm__type {
  align-self: start;
  justify-self: start;
  padding: 2px 8px;
  border: 1px solid var(--on-dark-line);
  border-radius: 999px;
  font-size: 0.75rem;
  color: var(--on-dark-2);
  white-space: nowrap;
}
.wm__detail {
  color: var(--on-dark-2);
}
.wm__foot {
  margin-top: 16px;
  font-size: var(--step-xs);
  color: var(--on-dark-2);
}
.panel-enter-active,
.panel-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.25s var(--ease-out);
}
.panel-enter-from {
  opacity: 0;
  transform: translateY(6px);
}
.panel-leave-to {
  opacity: 0;
}
</style>
