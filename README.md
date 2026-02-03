# CJPN - Creuset des Jeunes de Porto-Novo

Site web officiel du **Creuset des Jeunes de Porto-Novo (CJPN)**, une association de jeunesse béninoise œuvrant pour le développement local, la culture et l'environnement.

![Nuxt 3](https://img.shields.io/badge/Nuxt-3.x-00DC82?logo=nuxt.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-06B6D4?logo=tailwindcss)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)

## 🚀 Fonctionnalités

- **Page d'accueil** : Présentation du CJPN, actualités récentes, événements à venir
- **À propos** : Mission, vision, valeurs, équipe et historique
- **Actualités** : Liste paginée d'articles avec pages individuelles
- **Événements** : Calendrier des événements avec filtres par catégorie
- **Galerie** : Photos des activités avec lightbox interactive
- **Contact** : Formulaire de contact avec validation

## 📋 Prérequis

- [Node.js](https://nodejs.org/) version 18 ou supérieure
- npm ou yarn

## ⚡ Installation

1. **Cloner le projet** (ou télécharger le code) :
```bash
git clone <url-du-repo>
cd CJPN_Front
```

2. **Installer les dépendances** :
```bash
npm install
```

3. **Lancer le serveur de développement** :
```bash
npm run dev
```

4. Ouvrez votre navigateur à l'adresse : [http://localhost:3000](http://localhost:3000)

## 🛠️ Commandes disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Lance le serveur de développement |
| `npm run build` | Compile l'application pour la production |
| `npm run generate` | Génère un site statique |
| `npm run preview` | Prévisualise la version de production |

## 📁 Structure du projet

```
CJPN_Front/
├── assets/
│   └── css/
│       └── main.css           # Styles Tailwind personnalisés
├── components/
│   ├── cards/                 # Composants de cartes (Article, Event)
│   ├── home/                  # Sections de la page d'accueil
│   ├── layout/                # Header et Footer
│   └── ui/                    # Composants réutilisables (Button, Input)
├── data/
│   ├── events.json            # Données des événements
│   ├── gallery.json           # Données de la galerie
│   ├── news.json              # Données des actualités
│   └── team.json              # Données de l'équipe
├── layouts/
│   └── default.vue            # Layout principal
├── pages/
│   ├── about.vue              # Page À propos
│   ├── contact.vue            # Page Contact
│   ├── gallery.vue            # Page Galerie
│   ├── index.vue              # Page d'accueil
│   ├── events/                # Pages événements
│   └── news/                  # Pages actualités
├── nuxt.config.ts             # Configuration Nuxt
├── tailwind.config.js         # Configuration Tailwind CSS
└── package.json               # Dépendances du projet
```

## 🎨 Personnalisation

### Modifier le contenu

Les données du site sont stockées dans des fichiers JSON dans le dossier `data/` :

- **`news.json`** : Actualités (slug, titre, date, contenu, image)
- **`events.json`** : Événements (id, titre, date, lieu, description)
- **`team.json`** : Membres de l'équipe
- **`gallery.json`** : Photos de la galerie

### Modifier les couleurs

Éditez le fichier `tailwind.config.js` pour changer la palette de couleurs :

```js
colors: {
  primary: { ... },    // Vert - couleur principale
  secondary: { ... },  // Jaune - couleur secondaire
  accent: { ... }      // Bleu - couleur d'accent
}
```

### Ajouter des images

Placez vos images dans le dossier `public/images/` :
- `/public/images/news/` pour les actualités
- `/public/images/events/` pour les événements
- `/public/images/team/` pour l'équipe
- `/public/images/gallery/` pour la galerie

## 🌐 Déploiement

### Vercel (recommandé)

1. Connectez votre dépôt GitHub à [Vercel](https://vercel.com)
2. Vercel détecte automatiquement Nuxt 3
3. Cliquez sur "Deploy"

### Netlify

1. Connectez votre dépôt à [Netlify](https://netlify.com)
2. Commande de build : `npm run generate`
3. Dossier de publication : `.output/public`

### Hébergement traditionnel (OVH, etc.)

1. Générez le site statique :
```bash
npm run generate
```

2. Uploadez le contenu du dossier `.output/public/` sur votre serveur

## 📚 Formation rapide pour l'administrateur

### Comment ajouter une actualité ?

1. Ouvrez le fichier `data/news.json`
2. Ajoutez un nouvel objet avec les champs :
```json
{
  "slug": "mon-article",
  "title": "Titre de l'article",
  "date": "2026-02-01",
  "excerpt": "Résumé court...",
  "content": "Contenu complet...",
  "image": "/images/news/mon-image.jpg",
  "author": "Équipe CJPN"
}
```
3. Ajoutez l'image correspondante dans `public/images/news/`

### Comment ajouter un événement ?

1. Ouvrez le fichier `data/events.json`
2. Ajoutez un nouvel objet :
```json
{
  "id": 6,
  "title": "Nom de l'événement",
  "date": "2026-03-15",
  "time": "10:00",
  "location": "Lieu de l'événement",
  "description": "Description...",
  "category": "Environnement"
}
```

### Catégories disponibles

- Environnement
- Culture
- Formation
- Emploi
- Santé
- Institutionnel

## 🤝 Support

Pour toute question technique, contactez le développeur ou consultez la documentation :
- [Nuxt 3 Documentation](https://nuxt.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

**© 2026 CJPN - Creuset des Jeunes de Porto-Novo**  
*Fait avec ❤️ pour la jeunesse béninoise*
