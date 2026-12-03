<script setup>
import { computed } from 'vue'
import PageHero from '@/components/PageHero.vue'
import { office } from '@/data/site'

const props = defineProps({ page: { type: String, required: true } })

const pages = {
  privacy: {
    title: 'Privacy policy',
    sections: [
      ['What we collect', 'When you use the contact or partnership forms, we collect the details you enter: your name, email address and, if you choose, phone number, country, organisation and message.'],
      ['How we use it', 'We use these details only to respond to your enquiry and to coordinate any follow-up within Makerere University.'],
      ['Who we share it with', 'Your enquiry may be shared with the Makerere college, school or unit best placed to respond. We do not sell or share your details with third parties for marketing.'],
      ['Your rights', `To see, correct or delete the information you have sent us, email ${office.email}.`],
    ],
  },
  accessibility: {
    title: 'Accessibility',
    sections: [
      ['Our commitment', 'We want everyone to be able to use this website, including people using screen readers, keyboard navigation, magnification or other assistive technology.'],
      ['What we have done', 'The site is designed to meet WCAG 2.1 AA. It supports keyboard navigation, visible focus states, text alternatives, sufficient colour contrast and reduced motion settings.'],
      ['Report a problem', `If something on this site is hard to use, email ${office.email} and tell us the page and the problem.`],
    ],
  },
  terms: {
    title: 'Terms of use',
    sections: [
      ['About this site', 'This website is published by the Makerere University International Relations Office to share information about international engagement at Makerere.'],
      ['Content', 'We work to keep information accurate and current. Programme details, deadlines and requirements may change; confirm them with the Office before acting on them.'],
      ['Links', 'Links to external sites are provided for convenience. Makerere University is not responsible for the content of external sites.'],
    ],
  },
}
const data = computed(() => pages[props.page])
</script>

<template>
  <PageHero :title="data.title" :crumbs="[{ label: data.title }]" />
  <section class="section">
    <div class="container lg">
      <p class="note-flag">Draft for review by Makerere University.</p>
      <div v-for="[h, p] in data.sections" :key="h" class="lg__s">
        <h2 class="h3">{{ h }}</h2>
        <p>{{ p }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.lg {
  max-width: calc(760px + var(--gutter) * 2);
}
.lg__s {
  margin-top: 40px;
}
.lg__s p {
  margin-top: 12px;
  color: var(--ink-2);
}
</style>
