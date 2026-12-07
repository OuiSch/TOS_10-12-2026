<script setup>
import { computed } from 'vue'

const props = defineProps({
  tasks: {
    type: Array,
    required: true
  }
})

// Calcul automatiquement une valeur à partir de données réactives
const completed = computed(() =>
  props.tasks.filter(task => task.completed).length
)

const remaining = computed(() =>
  props.tasks.length - completed.value
)
</script>

<template>
  <div class="counter">
    <p>Total : {{ tasks.length }}</p>
    <p>Terminées : {{ completed }}</p>
    <p>Restantes : {{ remaining }}</p>
  </div>
</template>

<style scoped>
.counter {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  margin-bottom: 20px;
}
</style>