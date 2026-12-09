# Présentation interactive — Développement orienté composants

Projet Vue.js 3 qui présente les notions du développement orienté composants sous forme de diapositives navigables, comme un PowerPoint.

## Prérequis

- Node.js (version LTS recommandée)
- npm

## Installation

1. Décompresser le fichier ZIP.
2. Ouvrir le dossier `presentation-composants-vue` dans Visual Studio Code.
3. Ouvrir le terminal intégré.
4. Installer les dépendances :

```bash
npm install
```

5. Lancer le serveur de développement :

```bash
npm run dev
```

6. Ouvrir dans le navigateur l'adresse indiquée dans le terminal (généralement `http://localhost:5173`).

## Navigation

- Boutons « Précédent » et « Suivant ».
- Cliquer sur un chapitre dans la colonne de gauche pour accéder directement à une étape.
- Flèches gauche/droite du clavier pour naviguer.
- Barre de progression en haut de la présentation.

## Organisation

- `src/App.vue` : composant principal, état de navigation et composition de la page.
- `src/slides/presentation.js` : contenu des 12 diapositives.
- `src/components/Slide.vue` : affiche le contenu d'une diapositive.
- `src/components/Navigation.vue` : boutons précédent / suivant.
- `src/components/ProgressBar.vue` : barre de progression.
- `src/components/CodeExample.vue` : bloc de code.
- `src/style.css` : styles simples.

## Personnaliser le contenu

Modifie `src/slides/presentation.js`. Chaque entrée = une diapositive avec `title`, `lead`, `points`, `codes` (liste d'exemples) et `note`.

## Vérifier la compilation

```bash
npm run build
```

Le projet est un support pédagogique : adapte les exemples et ajoute tes propres captures/démonstrations de l'application Task Manager pour ton TOS.
