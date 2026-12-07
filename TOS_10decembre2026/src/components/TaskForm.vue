//Partie script Javascript
<script setup>
import { ref } from 'vue'

// Evènement que l'enfant pourra envoyer au parent
const emit = defineEmits(['add-task'])

// Créer une donnée réactive
const title = ref('')

function handleSubmit() {
  if (!title.value.trim()) return

  // Lancement de l'évènement pour le parent
  emit('add-task', title.value)

  title.value = ''
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <!-- v-model="title" pour utiliser la valeur de la variable-->
    <input
      v-model="title"
      type="text"
      placeholder="Ajouter une tâche..."
    />

    <button type="submit">
      Ajouter
    </button>
  </form>
</template>