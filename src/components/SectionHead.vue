<script setup>
defineProps({
  kicker: String,
  title: { type: String, required: true },
  lede: String,
  as: { type: String, default: 'h2' },
  center: Boolean,
})
</script>

<template>
  <div class="sh" :class="{ 'sh--center': center, 'sh--action': $slots.default }">
    <div class="sh__text">
      <p v-if="kicker" class="kicker">{{ kicker }}</p>
      <component :is="as" class="h2">{{ title }}</component>
      <p v-if="lede" class="lede sh__lede">{{ lede }}</p>
    </div>
    <div v-if="$slots.default" class="sh__action"><slot /></div>
  </div>
</template>

<style scoped>
.sh {
  margin-bottom: clamp(40px, 5vw, 64px);
}
.sh__text {
  max-width: 760px;
}
.sh__lede {
  margin-top: 20px;
}
.sh--action {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
}
.sh--center {
  text-align: center;
}
.sh--center .sh__text {
  margin-inline: auto;
}
.sh--center .sh__lede {
  margin-inline: auto;
}
</style>
