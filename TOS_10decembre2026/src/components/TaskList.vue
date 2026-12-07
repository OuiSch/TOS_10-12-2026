<script setup>
import TaskItem from './TaskItem.vue'

defineProps({
  tasks: {
    type: Array,
    required: true
  }
})

const emit = defineEmits([
  'toggle-task',
  'delete-task'
])
</script>

<template>
  <div class="task-list">

    <!-- Parcours toutes les tâches -->
    <TaskItem
      v-for="task in tasks"
      :key="task.id"
      :task="task"
      @toggle-task="emit('toggle-task', $event)"
      @delete-task="emit('delete-task', $event)"
    />

  </div>
</template>