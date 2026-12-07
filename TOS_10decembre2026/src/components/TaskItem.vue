<script setup>
// Recevoir les données transmises par le parent
defineProps({
  task: {
    type: Object,
    required: true
  }
})

const emit = defineEmits([
  'toggle-task',
  'delete-task'
])
</script>

<template>
  <div class="task-item">

    <!-- Singale que la tâche doit changer de statut -->
    <input
      type="checkbox"
      :checked="task.completed"
      @change="emit('toggle-task', task.id)"
    />

   <span :class="{ completed: task.completed }">
      {{ task.title }}
    </span>

    <!-- Signale que la tâche doit être supprimée-->
    <button @click="emit('delete-task', task.id)">
      Supprimer
    </button>

  </div>
</template>
<!-- Sinale juste pour le parent sans réaliser lui même les modifications -->

<style scoped>
.task-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px 0;
  border-bottom: 1px solid #eee;
}

.task-item span {
  flex: 1;
}

.completed {
  text-decoration: line-through;
  color: #999;
}
</style>