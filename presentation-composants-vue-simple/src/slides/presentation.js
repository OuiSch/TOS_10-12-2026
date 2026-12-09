export const slides = [
  {
    id: 1,
    navTitle: 'Introduction',
    title: 'Le développement orienté composants',
    lead: 'Découper une interface en parties réutilisables',
    points: [
      { title: 'Découper', text: 'Une interface = une responsabilité.' },
      { title: 'Réutiliser', text: 'Un même composant = plusieurs endroits.' },
      { title: 'Maintenir', text: 'On modifie une partie sans toucher au reste.' }
    ],
    codes: [
      {
        title: 'Structure du projet',
        language: 'text',
        code: `src/
├── App.vue
├── main.js
└── components/
    ├── TaskForm.vue
    ├── TaskList.vue
    ├── TaskItem.vue
    └── TaskCounter.vue`
      },
      {
        title: 'App.vue assemble les composants',
        code: `<script setup>
import TaskForm from './components/TaskForm.vue'
import TaskList from './components/TaskList.vue'
import TaskCounter from './components/TaskCounter.vue'
</script>

<template>
  <h1>Mes tâches</h1>
  <TaskForm />
  <TaskList />
  <TaskCounter />
</template>`
      }
    ]
  },
  {
    id: 2,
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
    id: 3,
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
    id: 4,
    navTitle: 'Responsabilités',
    title: 'Les responsabilités',
    lead: '',
    points: [
      { title: 'App.vue', text: 'Garde la liste des tâches et coordonne.' },
      { title: 'TaskForm.vue', text: 'Gère la saisie d’une nouvelle tâche.' },
      { title: 'TaskList.vue', text: 'Affiche une liste de TaskItem.' },
      { title: 'TaskItem.vue', text: 'Affiche une seule tâche.' }
    ],
    codes: [
      {
        title: 'TaskForm.vue : saisir une tâche',
        code: `<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add-task'])
const title = ref('')

function submit() {
  if (!title.value.trim()) return
  emit('add-task', title.value)
  title.value = ''
}
</script>

<template>
  <form @submit.prevent="submit">
    <input v-model="title" placeholder="Nouvelle tâche" />
    <button>Ajouter</button>
  </form>
</template>`
      },
      {
        title: 'TaskCounter.vue : afficher un total',
        code: `<script setup>
defineProps({
  total: Number,
  done: Number
})
</script>

<template>
  <p>{{ done }} / {{ total }} terminée(s)</p>
</template>`
      }
    ]
  },
  {
    id: 5,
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
      {
        title: 'Props avec type et valeur par défaut',
        code: `defineProps({
  title: { type: String, required: true },
  done: { type: Boolean, default: false },
  priority: { type: Number, default: 1 }
})`
      },
      {
        title: 'Syntaxe TypeScript (optionnelle)',
        language: 'ts',
        code: `const props = defineProps<{
  task: { id: number; title: string; done: boolean }
}>()

const emit = defineEmits<{
  (e: 'delete-task', id: number): void
}>()`
      }
    ]
  },
  {
    id: 6,
    navTitle: 'Communication',
    title: 'Communication entre composants',
    lead: 'Les données descendent avec les props, les événements remontent.',
    points: [
      { title: 'Parent → enfant', text: 'Avec des props : :task="task".' },
      { title: 'Enfant → parent', text: 'Avec un événement : @delete-task.' },
      { title: 'Composition', text: 'Un composant en contient d’autres.' }
    ],
    codes: [
      {
        title: 'TaskList.vue : transmettre et relayer',
        code: `<script setup>
import TaskItem from './TaskItem.vue'

defineProps({ tasks: Array })
defineEmits(['toggle-task', 'delete-task'])
</script>

<template>
  <ul>
    <TaskItem
      v-for="task in tasks"
      :key="task.id"
      :task="task"
      @toggle-task="$emit('toggle-task', $event)"
      @delete-task="$emit('delete-task', $event)"
    />
  </ul>
</template>`
      },
      {
        title: 'App.vue : réagir aux événements',
        code: `<script setup>
import { ref } from 'vue'
import TaskForm from './components/TaskForm.vue'
import TaskList from './components/TaskList.vue'

const tasks = ref([
  { id: 1, title: 'Apprendre Vue', done: false }
])

function addTask(title) {
  tasks.value.push({ id: Date.now(), title, done: false })
}

function deleteTask(id) {
  tasks.value = tasks.value.filter(t => t.id !== id)
}

function toggleTask(id) {
  const task = tasks.value.find(t => t.id === id)
  task.done = !task.done
}
</script>

<template>
  <TaskForm @add-task="addTask" />
  <TaskList
    :tasks="tasks"
    @toggle-task="toggleTask"
    @delete-task="deleteTask"
  />
</template>`
      },
      {
        title: 'v-model sur un composant',
        code: `<!-- Parent -->
<SearchInput v-model="search" />

<!-- SearchInput.vue -->
<script setup>
const model = defineModel()
</script>

<template>
  <input v-model="model" />
</template>`
      }
    ]
  },
  {
    id: 7,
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
    id: 8,
    navTitle: 'Locaux et globaux',
    title: 'Composants locaux et globaux',
    lead: 'La portée détermine où un composant est utilisable.',
    points: [
      { title: 'Local', text: 'Importé dans le composant qui l’utilise.' },
      { title: 'Global', text: 'Enregistré une fois, utilisable partout.' }
    ],
    codes: [
      {
        title: 'Local : import dans le composant',
        code: `<script setup>
import TaskItem from './TaskItem.vue'
</script>

<template>
  <TaskItem :task="task" />
</template>`
      },
      {
        title: 'Global : enregistrement dans main.js',
        code: `import { createApp } from 'vue'
import App from './App.vue'
import BaseButton from './components/BaseButton.vue'

const app = createApp(App)

app.component('BaseButton', BaseButton)

app.mount('#app')`
      },
      {
        title: 'Utilisation d’un composant global',
        code: `<!-- Aucun import nécessaire -->
<template>
  <BaseButton>Valider</BaseButton>
</template>`
      }
    ]
  },
  {
    id: 9,
    navTitle: 'Composants dynamiques',
    title: 'Composants dynamiques',
    lead: 'Afficher un composant différent selon l’état, avec <component :is>.',
    codes: [
      {
        title: 'Changer de composant avec des boutons',
        code: `<script setup>
import { ref } from 'vue'
import TaskList from './TaskList.vue'
import TaskCounter from './TaskCounter.vue'

const active = ref(TaskList)
</script>

<template>
  <button @click="active = TaskList">Liste</button>
  <button @click="active = TaskCounter">Compteur</button>

  <component :is="active" />
</template>`
      },
      {
        title: 'Choisir par nom avec un objet',
        code: `<script setup>
import { ref } from 'vue'
import TaskList from './TaskList.vue'
import TaskCounter from './TaskCounter.vue'

const views = { list: TaskList, counter: TaskCounter }
const current = ref('list')
</script>

<template>
  <select v-model="current">
    <option value="list">Liste</option>
    <option value="counter">Compteur</option>
  </select>

  <component :is="views[current]" />
</template>`
      },
      {
        title: 'Garder l’état avec KeepAlive',
        code: `<KeepAlive>
  <component :is="active" />
</KeepAlive>`
      },
      {
        title: 'À ne pas confondre : v-if',
        code: `<TaskList v-if="showList" />
<TaskCounter v-else />`
      }
    ]
  },
  {
    id: 10,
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
    id: 11,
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
  },
  {
    id: 12,
    navTitle: 'Bilan',
    title: 'Mise en pratique et bilan',
    lead: 'Montrer, expliquer et justifier ses choix.',
    points: [
      { title: 'Montrer', text: 'Ajouter, valider, supprimer une tâche.' },
      { title: 'Expliquer', text: 'Le rôle de chaque composant.' },
      { title: 'Démontrer', text: 'Les props qui descendent, les événements qui remontent.' },
      { title: 'Prendre du recul', text: 'Pas d’abstraction inutile.' }
    ],
    codes: [
      {
        title: 'App.vue final',
        code: `<script setup>
import { ref, computed } from 'vue'
import TaskForm from './components/TaskForm.vue'
import TaskList from './components/TaskList.vue'
import TaskCounter from './components/TaskCounter.vue'

const tasks = ref([])

const doneCount = computed(
  () => tasks.value.filter(t => t.done).length
)

function addTask(title) {
  tasks.value.push({ id: Date.now(), title, done: false })
}

function toggleTask(id) {
  const task = tasks.value.find(t => t.id === id)
  task.done = !task.done
}

function deleteTask(id) {
  tasks.value = tasks.value.filter(t => t.id !== id)
}
</script>

<template>
  <h1>Mes tâches</h1>
  <TaskForm @add-task="addTask" />
  <TaskList
    :tasks="tasks"
    @toggle-task="toggleTask"
    @delete-task="deleteTask"
  />
  <TaskCounter :total="tasks.length" :done="doneCount" />
</template>`
      }
    ]
  }
]
