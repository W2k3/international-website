<script setup>
// Official Makerere lockup (crest + wordmark, rasterised from the Advancement
// site's logo.svg; sources in /brand-src) followed by the Office name.
// Both colourways are rendered and cross-faded so the header swap doesn't flash.
const lockupDark = '/brand/makerere-lockup.webp'
const lockupLight = '/brand/makerere-lockup-white.webp'
defineProps({ light: Boolean })
</script>

<template>
  <RouterLink to="/" class="logo" :class="{ 'logo--light': light }" aria-label="Makerere University International Relations Office, home">
    <span class="logo__mark">
      <img :src="lockupDark" alt="" class="logo__img logo__img--dark" width="1160" height="340" />
      <img :src="lockupLight" alt="" class="logo__img logo__img--light" width="1160" height="340" />
    </span>
    <span class="logo__office" aria-hidden="true">International<br />Relations Office</span>
  </RouterLink>
</template>

<style scoped>
.logo {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  text-decoration: none;
  color: var(--ink);
}
.logo__mark {
  position: relative;
  display: block;
  width: 150px;
  aspect-ratio: 1160 / 340;
  flex: none;
}
.logo__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transition: opacity 0.3s ease;
}
.logo__img--light {
  opacity: 0;
}
.logo--light .logo__img--dark {
  opacity: 0;
}
.logo--light .logo__img--light {
  opacity: 1;
}
.logo__office {
  padding-left: 14px;
  border-left: 1px solid var(--line-strong);
  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1.25;
  letter-spacing: 0.005em;
  white-space: nowrap;
  color: var(--ink-2);
  transition:
    color 0.3s ease,
    border-color 0.3s ease;
}
.logo--light .logo__office {
  color: var(--on-dark);
  border-color: rgba(246, 239, 230, 0.3);
}
@media (min-width: 1440px) {
  .logo__mark {
    width: 164px;
  }
}
@media (max-width: 359px) {
  .logo__office {
    display: none;
  }
}
</style>
