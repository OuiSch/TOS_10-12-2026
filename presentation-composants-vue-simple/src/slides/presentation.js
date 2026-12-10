export const slides = [
  {
    id: 1,
    navTitle: 'Qu’est-ce qu’un composant ?',
    title: 'Qu’est-ce qu’un composant ?',
    lead: 'Une partie indépendante de l’interface',
    points: [
      { title: 'Un fichier .vue', text: 'Trois blocs : script, template, style.' },
      { title: 'Un rôle précis', text: 'Ex : afficher une tâche' },
      { title: 'Assemblable', text: 'Comme une balise HTML.' }
    ],
    codes: [
      {
        title: 'TaskCounter.vue : un composant complet',
        code: `<script setup>
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <p>{{ count }} tâche(s)</p>
  <button @click="count++">+1</button>
</template>

<style scoped>
p { font-weight: bold; }
</style>`
      },
      {
        title: 'Utilisation dans un parent',
        code: `<script setup>
import TaskCounter from './TaskCounter.vue'
</script>

<template>
  <TaskCounter />
  <TaskCounter />
</template>`
      }
    ]
  },
  {
    id: 2,
    navTitle: 'Pourquoi les utiliser ?',
    title: 'Pourquoi utiliser des composants ?',
    lead: '',
    points: [
      { title: 'Réutilisabilité', text: 'Un composant, plusieurs usages.' },
      { title: 'Lisibilité', text: 'Un fichier = une partie à comprendre.' },
      { title: 'Maintenance', text: 'Une correction à un seul endroit.' },
      { title: 'Tests', text: 'On teste chaque composant seul.' }
    ],
    codes: [
      {
        title: 'Sans composant : du code répété',
        code: `<li>
  <input type="checkbox" v-model="tasks[0].done" />
  {{ tasks[0].title }}
</li>
<li>
  <input type="checkbox" v-model="tasks[1].done" />
  {{ tasks[1].title }}
</li>`
      },
      {
        title: 'Avec composant : écrit une seule fois',
        code: `<TaskItem
  v-for="task in tasks"
  :key="task.id"
  :task="task"
/>`
      }
    ]
  },
  {
    id: 3,
    navTitle: 'Entrées et sorties',
    title: 'Props et événements',
    lead: 'Un composant reçoit des données (props) et prévient son parent (événements).',
    points: [
      { title: 'defineProps()', text: 'Déclare les données reçues.' },
      { title: 'defineEmits()', text: 'Déclare les événements envoyés.' },
      { title: 'Règle', text: 'Un enfant ne modifie jamais une prop.' }
    ],
    codes: [
      {
        title: 'TaskItem.vue : une prop et deux événements',
        code: `<script setup>
const props = defineProps({
  task: { type: Object, required: true }
})

const emit = defineEmits(['toggle-task', 'delete-task'])
</script>

<template>
  <li>
    <input
      type="checkbox"
      :checked="props.task.done"
      @change="emit('toggle-task', props.task.id)"
    />
    {{ props.task.title }}
    <button @click="emit('delete-task', props.task.id)">
      Supprimer
    </button>
  </li>
</template>`
      },
    ]
  },
  {
    id: 4,
    navTitle: 'Parents et enfants',
    title: 'Parents et enfants',
    lead: 'Un parent utilise des composants enfants dans son template.',
    points: [
      { title: 'App.vue', text: 'Parent principal.' },
      { title: 'TaskList.vue', text: 'Enfant de App, parent de TaskItem.' },
      { title: 'TaskItem.vue', text: 'Enfant : reçoit une tâche, émet des événements.' }
    ],
    codes: [
      {
        title: 'Hiérarchie',
        language: 'text',
        code: `App
├── TaskForm
├── TaskList
│   ├── TaskItem
│   ├── TaskItem
│   └── TaskItem
└── TaskCounter`
      },
      {
        title: 'Le contenu du parent avec un slot',
        code: `<!-- Card.vue -->
<template>
  <div class="card">
    <slot />
  </div>
</template>

<!-- Utilisation -->
<Card>
  <h2>Titre</h2>
  <p>Ce contenu est inséré dans le slot.</p>
</Card>`
      },
      {
        title: 'Slot nommé',
        code: `<!-- Card.vue -->
<template>
  <div class="card">
    <header><slot name="header" /></header>
    <slot />
  </div>
</template>

<!-- Utilisation -->
<Card>
  <template #header>Mes tâches</template>
  <TaskList :tasks="tasks" />
</Card>`
      }
    ]
  },
  {
    id: 5,
    navTitle: 'Smart et Dumb',
    title: 'Smart et Dumb components',
    lead: 'Deux tendances de conception, pas une règle de Vue.',
    points: [
      { title: 'Smart (conteneur)', text: 'Gère les données et les actions. Ex : App.vue.' },
      { title: 'Dumb (présentation)', text: 'Affiche et communique par props et événements. Ex : TaskItem.vue.' }
    ],
    codes: [
      {
        title: 'Smart : possède l’état',
        code: `<script setup>
import { ref, computed } from 'vue'
import TaskList from './components/TaskList.vue'
import TaskCounter from './components/TaskCounter.vue'

const tasks = ref([])

const doneCount = computed(
  () => tasks.value.filter(t => t.done).length
)
</script>

<template>
  <TaskList :tasks="tasks" />
  <TaskCounter :total="tasks.length" :done="doneCount" />
</template>`
      },
      {
        title: 'Dumb : affiche seulement',
        code: `<script setup>
defineProps({
  total: Number,
  done: Number
})
</script>

<template>
  <p>{{ done }} / {{ total }}</p>
</template>`
      }
    ]
  },
  {
    id: 6,
    navTitle: 'Couplage et cohésion',
    title: 'Couplage et cohésion',
    lead: 'Viser une forte cohésion et un faible couplage.',
    points: [
      { title: 'Forte cohésion', text: 'Tout ce qui est dans le composant sert la même responsabilité.' },
      { title: 'Faible couplage', text: 'Les composants dépendent peu les uns des autres.' }
    ],
    codes: [
      {
        title: 'Mauvais : l’enfant modifie la prop',
        code: `<script setup>
const props = defineProps({ task: Object })
</script>

<template>
  <!-- ❌ modifie les données du parent -->
  <button @click="props.task.done = true">
    Terminer
  </button>
</template>`
      },
      {
        title: 'Bon : l’enfant émet un événement',
        code: `<script setup>
const props = defineProps({ task: Object })
const emit = defineEmits(['complete'])
</script>

<template>
  <!-- ✅ le parent décide quoi faire -->
  <button @click="emit('complete', props.task.id)">
    Terminer
  </button>
</template>`
      },
      {
        title: 'Mauvais : un composant fait tout',
        code: `<!-- ❌ formulaire + liste + compteur + stockage -->
<script setup>
// 300 lignes de logique mélangée...
</script>`
      },
      {
        title: 'Bon : des composants ciblés',
        code: `<!-- ✅ chacun son rôle -->
<TaskForm @add-task="addTask" />
<TaskList :tasks="tasks" />
<TaskCounter :total="tasks.length" />`
      }
    ]
  }
]
