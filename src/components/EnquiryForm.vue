<script setup>
// Submits JSON to VITE_FORM_ENDPOINT when configured (Formspree, a Laravel
// route, etc). Without an endpoint it prepares the enquiry as an email draft
// to the Office so nothing is silently lost.
import { computed, reactive, ref } from 'vue'
import { Check, Mail } from 'lucide-vue-next'
import { office } from '@/data/site'

const props = defineProps({
  variant: { type: String, default: 'contact' }, // 'contact' | 'partner'
})

const endpoint = import.meta.env.VITE_FORM_ENDPOINT

const types = {
  contact: [
    'International student',
    'Exchange programme',
    'Visiting scholar',
    'Partnership',
    'Research collaboration',
    'International agreement',
    'Cultural exchange',
    'General enquiry',
  ],
  partner: [
    'Student exchange',
    'Staff exchange',
    'Research',
    'Teaching',
    'Joint programme',
    'Capacity building',
    'Innovation',
    'Conference or event',
    'Visiting scholar',
    'Other',
  ],
}

const isPartner = computed(() => props.variant === 'partner')
const form = reactive({
  name: '',
  email: '',
  phone: '',
  country: '',
  organisation: '',
  website: '',
  trap: '', // hidden spam-trap field; real visitors never fill it
  type: '',
  subject: '',
  message: '',
})
const errors = reactive({})
const state = ref('idle') // idle | sending | sent | draft | error
const uid = Math.random().toString(36).slice(2, 7)
const id = (f) => `${props.variant}-${f}-${uid}`

function validate() {
  for (const k of Object.keys(errors)) delete errors[k]
  if (!form.name.trim()) errors.name = 'Enter your full name.'
  if (!form.email.trim()) errors.email = 'Enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Enter an email address like name@example.org.'
  if (isPartner.value && !form.organisation.trim()) errors.organisation = 'Enter the name of your organisation.'
  if (!form.type) errors.type = isPartner.value ? 'Choose a partnership type.' : 'Choose what your enquiry is about.'
  if (!form.message.trim()) errors.message = isPartner.value ? 'Tell us about your partnership interest.' : 'Enter your message.'
  return Object.keys(errors).length === 0
}

const mailto = computed(() => {
  const subject = isPartner.value
    ? `Partnership expression of interest: ${form.organisation}`
    : form.subject || `${form.type} enquiry`
  const lines = [
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    form.phone && `Phone: ${form.phone}`,
    form.country && `Country: ${form.country}`,
    form.organisation && `Organisation: ${form.organisation}`,
    form.website && `Website: ${form.website}`,
    `${isPartner.value ? 'Partnership type' : 'Enquiry type'}: ${form.type}`,
    '',
    form.message,
  ].filter((l) => l !== false && l !== '')
  return `mailto:${office.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
})

async function submit() {
  if (!validate()) {
    const first = Object.keys(errors)[0]
    document.getElementById(id(first))?.focus()
    return
  }
  if (form.trap) {
    // A bot filled the hidden field: pretend it worked and send nothing.
    state.value = endpoint ? 'sent' : 'draft'
    return
  }
  if (!endpoint) {
    state.value = 'draft'
    return
  }
  state.value = 'sending'
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ form: props.variant, ...form, trap: undefined }),
    })
    state.value = res.ok ? 'sent' : 'error'
  } catch {
    state.value = 'error'
  }
}

function reset() {
  Object.keys(form).forEach((k) => (form[k] = ''))
  state.value = 'idle'
}
</script>

<template>
  <div class="ef">
    <div v-if="state === 'sent' || state === 'draft'" class="ef__done" role="status">
      <span class="ef__tick"><Check :size="22" :stroke-width="2" /></span>
      <template v-if="state === 'sent'">
        <h3 class="h3">{{ isPartner ? 'Expression of interest sent' : 'Message sent' }}</h3>
        <p>Thank you, {{ form.name.split(' ')[0] }}. The International Relations Office will reply to {{ form.email }}.</p>
      </template>
      <template v-else>
        <h3 class="h3">{{ isPartner ? 'Your expression of interest is ready' : 'Your message is ready' }}</h3>
        <p>Open it in your email app to send it to {{ office.email }}.</p>
        <a :href="mailto" class="btn btn--primary"><Mail :size="18" :stroke-width="1.75" /> Open in email app</a>
      </template>
      <button class="ef__again" @click="reset">{{ isPartner ? 'Start a new expression of interest' : 'Write another message' }}</button>
    </div>

    <form v-else class="ef__form" novalidate @submit.prevent="submit">
      <div class="ef__trap" aria-hidden="true">
        <label :for="id('trap')">Leave this field empty</label>
        <input :id="id('trap')" v-model="form.trap" type="text" tabindex="-1" autocomplete="off" />
      </div>
      <div class="ef__grid">
        <div class="f" :class="{ 'has-err': errors.name }">
          <label :for="id('name')">Full name <span aria-hidden="true">*</span></label>
          <input :id="id('name')" v-model="form.name" type="text" autocomplete="name" required :aria-invalid="!!errors.name" :aria-describedby="errors.name && id('name-err')" />
          <p v-if="errors.name" :id="id('name-err')" class="f__err">{{ errors.name }}</p>
        </div>
        <div class="f" :class="{ 'has-err': errors.email }">
          <label :for="id('email')">Email address <span aria-hidden="true">*</span></label>
          <input :id="id('email')" v-model="form.email" type="email" autocomplete="email" required :aria-invalid="!!errors.email" :aria-describedby="errors.email && id('email-err')" />
          <p v-if="errors.email" :id="id('email-err')" class="f__err">{{ errors.email }}</p>
        </div>
        <div class="f">
          <label :for="id('phone')">Phone number</label>
          <input :id="id('phone')" v-model="form.phone" type="tel" autocomplete="tel" />
        </div>
        <div class="f">
          <label :for="id('country')">Country</label>
          <input :id="id('country')" v-model="form.country" type="text" autocomplete="country-name" />
        </div>
        <div class="f" :class="{ 'has-err': errors.organisation }">
          <label :for="id('organisation')">Organisation{{ isPartner ? '' : ' / institution' }} <span v-if="isPartner" aria-hidden="true">*</span></label>
          <input :id="id('organisation')" v-model="form.organisation" type="text" autocomplete="organization" :aria-invalid="!!errors.organisation" :aria-describedby="errors.organisation && id('organisation-err')" />
          <p v-if="errors.organisation" :id="id('organisation-err')" class="f__err">{{ errors.organisation }}</p>
        </div>
        <div v-if="isPartner" class="f">
          <label :for="id('website')">Organisation website</label>
          <input :id="id('website')" v-model="form.website" type="url" autocomplete="url" placeholder="https://" />
        </div>
        <div class="f" :class="{ 'has-err': errors.type, 'f--full': !isPartner }">
          <label :for="id('type')">{{ isPartner ? 'Partnership type' : 'Enquiry type' }} <span aria-hidden="true">*</span></label>
          <div class="f__select">
            <select :id="id('type')" v-model="form.type" required :aria-invalid="!!errors.type" :aria-describedby="errors.type && id('type-err')">
              <option value="" disabled>Choose one</option>
              <option v-for="t in types[variant]" :key="t">{{ t }}</option>
            </select>
          </div>
          <p v-if="errors.type" :id="id('type-err')" class="f__err">{{ errors.type }}</p>
        </div>
        <div v-if="!isPartner" class="f f--full">
          <label :for="id('subject')">Subject</label>
          <input :id="id('subject')" v-model="form.subject" type="text" />
        </div>
        <div class="f f--full" :class="{ 'has-err': errors.message }">
          <label :for="id('message')">{{ isPartner ? 'Tell us about your partnership interest' : 'Message' }} <span aria-hidden="true">*</span></label>
          <textarea :id="id('message')" v-model="form.message" rows="6" required :aria-invalid="!!errors.message" :aria-describedby="errors.message && id('message-err')" />
          <p v-if="errors.message" :id="id('message-err')" class="f__err">{{ errors.message }}</p>
        </div>
      </div>
      <p v-if="state === 'error'" class="f__err ef__fail" role="alert">
        Your {{ isPartner ? 'expression of interest' : 'message' }} didn’t send. Check your connection and try again, or email {{ office.email }}.
      </p>
      <div class="ef__submit">
        <button type="submit" class="btn btn--primary" :disabled="state === 'sending'">
          {{ state === 'sending' ? 'Sending…' : isPartner ? 'Submit expression of interest' : 'Send message' }}
        </button>
        <p class="ef__req"><span aria-hidden="true">*</span> Required</p>
      </div>
      <p class="ef__notice">
        The details you enter are used only to respond to your {{ isPartner ? 'expression of interest' : 'enquiry' }}. See the
        <RouterLink to="/privacy">privacy policy</RouterLink>.
      </p>
    </form>
  </div>
</template>

<style scoped>
.ef__grid {
  display: grid;
  gap: 20px 24px;
}
@media (min-width: 640px) {
  .ef__grid {
    grid-template-columns: 1fr 1fr;
  }
  .f--full {
    grid-column: 1 / -1;
  }
}
.f label {
  display: block;
  margin-bottom: 8px;
  font-size: var(--step-small);
  font-weight: 600;
}
.f label span {
  color: var(--maroon);
}
.f input,
.f select,
.f textarea {
  width: 100%;
  min-height: 52px;
  padding: 12px 14px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius);
  background: var(--white);
  font: inherit;
  font-size: 1rem;
  color: var(--ink);
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
  -webkit-appearance: none;
  appearance: none;
}
.f textarea {
  resize: vertical;
  min-height: 150px;
  line-height: 1.55;
}
.f input:hover,
.f select:hover,
.f textarea:hover {
  border-color: var(--ink-3);
}
.f input:focus,
.f select:focus,
.f textarea:focus {
  outline: none;
  border-color: var(--maroon);
  box-shadow: 0 0 0 3px rgba(122, 28, 42, 0.14);
}
.f__select {
  position: relative;
}
.f__select::after {
  content: '';
  position: absolute;
  right: 16px;
  top: 50%;
  width: 8px;
  height: 8px;
  border-right: 1.5px solid var(--ink-2);
  border-bottom: 1.5px solid var(--ink-2);
  transform: translateY(-70%) rotate(45deg);
  pointer-events: none;
}
.has-err input,
.has-err select,
.has-err textarea {
  border-color: #b3261e;
}
.f__err {
  margin-top: 6px;
  font-size: var(--step-xs);
  font-weight: 500;
  color: #b3261e;
}
.ef__fail {
  margin-top: 20px;
  font-size: var(--step-small);
}
.ef__submit {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 28px;
}
.ef__submit .btn[disabled] {
  opacity: 0.7;
  cursor: progress;
}
.ef__req {
  font-size: var(--step-xs);
  color: var(--ink-3);
}
.ef__req span {
  color: var(--maroon);
}
.ef__done {
  display: grid;
  justify-items: start;
  gap: 14px;
  padding: 40px;
  background: var(--white);
  border: 1px solid var(--line);
}
.ef__done p {
  color: var(--ink-2);
}
.ef__tick {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--maroon);
  color: var(--white);
}
.ef__again {
  margin-top: 6px;
  padding: 0;
  border: 0;
  background: none;
  font-size: var(--step-small);
  font-weight: 600;
  color: var(--maroon);
  text-decoration: underline;
  cursor: pointer;
}
.ef__trap {
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}
.ef__notice {
  margin: 16px 0 0;
  font-size: var(--step-xs);
  color: var(--ink-3);
}
.ef__notice a {
  text-decoration: underline;
}
</style>
