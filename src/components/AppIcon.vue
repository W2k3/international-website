<script setup>
// Named icon lookup for data-driven icons. Only the icons listed here are
// bundled; add to the import + map when data references a new one.
import { computed } from 'vue'
import {
  ArrowLeftRight,
  Handshake,
  GraduationCap,
  Users,
  FileSignature,
  Landmark,
  School,
  FlaskConical,
  Globe,
  Flag,
  Network,
  Twitter,
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
  Plane,
  PlaneLanding,
  PlaneTakeoff,
  Luggage,
  Home,
  HeartPulse,
  IdCard,
  BookOpen,
  Compass,
  Award,
  Microscope,
  Lightbulb,
  Presentation,
  ShieldCheck,
  Stamp,
  ScrollText,
  FileText,
  Circle,
} from 'lucide-vue-next'

const map = {
  ArrowLeftRight,
  Handshake,
  GraduationCap,
  Users,
  FileSignature,
  Landmark,
  School,
  FlaskConical,
  Globe,
  Flag,
  Network,
  Twitter,
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
  Plane,
  PlaneLanding,
  PlaneTakeoff,
  Luggage,
  Home,
  HeartPulse,
  IdCard,
  BookOpen,
  Compass,
  Award,
  Microscope,
  Lightbulb,
  Presentation,
  ShieldCheck,
  Stamp,
  ScrollText,
  FileText,
}

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 20 },
  strokeWidth: { type: [Number, String], default: 1.5 },
})
const cmp = computed(() => map[props.name] ?? Circle)
</script>

<template>
  <component :is="cmp" :size="size" :stroke-width="strokeWidth" aria-hidden="true" />
</template>
