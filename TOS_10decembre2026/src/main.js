import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

createApp(App).mount('#app')


/*
7. Ce que tu démontres avec Vue.js
Critère de ta grille	Démonstration dans le projet
Découpage en composants	Plusieurs fichiers .vue
Responsabilités	Chaque composant a une mission
Entrées	defineProps()
Sorties	defineEmits()
Parent/enfant	App.vue et ses enfants
Composants dynamiques	v-if, v-for, réactivité
Réutilisabilité	TaskItem.vue
Smart/Dumb	Logique dans App.vue, présentation dans les enfants
Couplage	Communication par Props et événements
Composition	Import et assemblage des composants

8. Préparation de ta vidéo de 3 à 5 minutes
Tu peux conserver le scénario de présentation précédent, mais remplacer les termes React par Vue.js.

Les éléments à montrer absolument :
1. Présentation : annonce la compétence et explique ton objectif.
2. Architecture : montre le dossier components et les fichiers .vue.
3. Démonstration : ajoute, termine et supprime des tâches.
4. Code : montre defineProps(), defineEmits(), ref() et computed().
5. Justification : explique pourquoi tu as séparé les responsabilités.
*/