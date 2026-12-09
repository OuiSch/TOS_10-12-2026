<script setup>
defineProps({
  current: { type: Number, required: true },
  total: { type: Number, required: true }
})

defineEmits(['previous', 'next'])
</script>

<template>
  <nav class="navigation">
    <button :disabled="current === 0" @click="$emit('previous')">← Précédent</button>
    <span>{{ current + 1 }} / {{ total }}</span>
    <button :disabled="current === total - 1" @click="$emit('next')">Suivant →</button>
  </nav>
</template>
