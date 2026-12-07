<!-- Smart component 
  - Contient les données principales.
  - Gère l'ajout des tâches.
  - Gère leur suppression.
  - Gère leur statut.
  - Coordonne les composants enfants.
Les autres composants se concentrent principalement sur leur affichage et la transmission des événements.-->
<script setup>
import { ref } from 'vue'

import AppHeader from './components/AppHeader.vue'
import TaskForm from './components/TaskForm.vue'
import TaskList from './components/TaskList.vue'
import TaskCounter from './components/TaskCounter.vue'

const tasks = ref([
  {
    id: 1,
    title: 'Apprendre Vue.js',
    completed: false
  },
  {
    id: 2,
    title: 'Comprendre les composants',
    completed: true
  }
])

function addTask(title) {
  tasks.value.push({
    id: Date.now(),
    title,
    completed: false
  })
}

function deleteTask(id) {
  tasks.value = tasks.value.filter(
    task => task.id !== id
  )
}

function toggleTask(id) {
  const task = tasks.value.find(
    task => task.id === id
  )

  if (task) {
    task.completed = !task.completed
  }
}
</script>

<template>
  <main class="container">

    <AppHeader />

    <TaskForm @add-task="addTask" />

    <TaskCounter :tasks="tasks" />

    <TaskList
      :tasks="tasks"
      @toggle-task="toggleTask"
      @delete-task="deleteTask"
    />

  </main>
</template>