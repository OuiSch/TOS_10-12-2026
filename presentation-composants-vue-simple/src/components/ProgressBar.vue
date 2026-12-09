<script setup>
defineProps({
  progress: { type: Number, required: true }
})
</script>

<template>
  <div class="progress">
    <div :style="{ width: `${progress}%` }"></div>
  </div>
</template>
