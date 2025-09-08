# TaskManager React

Une application web moderne de gestion de tâches développée avec React.js et Tailwind CSS.

## 🚀 Fonctionnalités

- ✅ **CRUD complet** : Créer, lire, modifier et supprimer des tâches
- 🎯 **Système de priorités** : Haute, Moyenne, Basse
- 📅 **Dates d'échéance** avec alertes pour les tâches en retard
- 🔍 **Filtrage avancé** par statut et priorité
- 📊 **Statistiques détaillées** avec graphiques
- 💾 **Persistance locale** dans le navigateur
- 📱 **Interface responsive** pour tous les appareils
- ⚡ **Performance optimisée** avec React.memo, useCallback, useMemo

## 🛠️ Technologies utilisées

- **React.js 18** - Framework frontend
- **Tailwind CSS** - Framework CSS utilitaire
- **React Router** - Navigation côté client
- **Jest + React Testing Library** - Tests unitaires
- **LocalStorage API** - Persistance des données

## 📦 Installation

1. **Cloner le projet**
   ```bash
   git clone <url-du-repo>
   cd taskmanager-react
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Lancer l'application en développement**
   ```bash
   npm start
   ```

4. **Ouvrir dans le navigateur**
   ```
   http://localhost:3000
   ```

## 🧪 Tests

Lancer les tests unitaires :
```bash
npm test
```

Lancer les tests avec couverture :
```bash
npm test -- --coverage
```

## 🏗️ Build et déploiement

1. **Créer le build de production**
   ```bash
   npm run build
   ```

2. **Déployer sur Vercel**
   ```bash
   npm install -g vercel
   vercel --prod
   ```

3. **Déployer sur Netlify**
   - Glisser-déposer le dossier `build/` sur [netlify.com](https://netlify.com)
   - Ou utiliser la CLI Netlify

## 📁 Structure du projet

```
src/
├── components/          # Composants réutilisables
│   ├── Header.js       # Navigation principale
│   ├── Footer.js       # Pied de page
│   ├── TaskItem.js     # Affichage d'une tâche
│   ├── TaskList.js     # Liste des tâches avec filtres
│   └── TaskForm.js     # Formulaire de création/édition
├── pages/              # Pages de l'application
│   ├── Dashboard.js    # Page d'accueil avec statistiques
│   ├── AddTask.js      # Page d'ajout de tâche
│   ├── EditTask.js     # Page de modification
│   ├── Stats.js        # Page des statistiques
│   └── About.js        # Page à propos
├── hooks/              # Hooks personnalisés
│   └── useTasks.js     # Gestion d'état des tâches
├── utils/              # Utilitaires
│   └── localStorage.js # Gestion du stockage local
└── __tests__/          # Tests unitaires
    └── TaskManager.test.js
```

## 🎯 Utilisation

### Ajouter une tâche
1. Cliquer sur "Nouvelle tâche"
2. Remplir le formulaire (titre obligatoire)
3. Sélectionner la priorité et la date d'échéance
4. Cliquer sur "Créer la tâche"

### Gérer les tâches
- **Marquer comme terminée** : Cocher la case à côté de la tâche
- **Modifier** : Cliquer sur "Modifier" dans la tâche
- **Supprimer** : Cliquer sur "Supprimer" dans la tâche

### Filtrer et trier
- Utiliser les boutons de filtre : Toutes, En cours, Terminées
- Trier par : Date de création, Priorité, Date d'échéance, Titre

### Consulter les statistiques
- Aller dans l'onglet "Statistiques"
- Voir le taux de completion, les tâches en retard
- Analyser la répartition par priorité

## 🔧 Optimisations

- **React.memo** : Évite les re-rendus inutiles des composants
- **useCallback** : Mémorise les fonctions pour éviter les re-créations
- **useMemo** : Mémorise les calculs coûteux (filtres, statistiques)
- **Code splitting** : Chargement optimisé des composants
- **Responsive design** : Interface adaptée à tous les écrans

## 🧪 Tests inclus

- ✅ Ajouter une nouvelle tâche
- ✅ Marquer une tâche comme terminée
- ✅ Supprimer une tâche
- ✅ Filtrer les tâches par statut
- ✅ Afficher les statistiques correctement

## 🚀 Déploiement en ligne

L'application est déployée et accessible à l'adresse :
**[Lien de déploiement à ajouter]**

## 📸 Captures d'écran

### Dashboard
![Dashboard](./screenshots/dashboard.png)

### Formulaire d'ajout
![Add Task](./screenshots/add-task.png)

### Statistiques
![Stats](./screenshots/stats.png)

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

Développé avec ❤️ comme projet d'apprentissage React.js

---

**Note** : Cette application utilise le localStorage du navigateur pour persister les données. Les données sont stockées localement et ne sont pas partagées entre différents navigateurs ou appareils.