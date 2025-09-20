# Rapport de Développement

## Défis rencontrés
Lors du développement de l'application To-Do, plusieurs défis ont été identifiés :
- **Gestion de l'état** : Maintenir la synchronisation entre l'interface utilisateur et les données internes s'est avéré complexe, notamment lors de la modification ou suppression de tâches.
- **Validation des entrées** : Assurer que les utilisateurs ne puissent pas ajouter de tâches vides ou en double a nécessité une logique supplémentaire.
- **Responsivité** : Adapter l'application à différents formats d'écran pour une expérience utilisateur optimale a demandé des ajustements CSS.

## Solutions apportées
Pour surmonter ces défis :
- **Utilisation d'un framework** : L'adoption de React a facilité la gestion de l'état et la mise à jour dynamique de l'interface.
- **Implémentation de contrôles de saisie** : Des vérifications ont été ajoutées pour empêcher l'ajout de tâches invalides.
- **Flexbox et Media Queries** : Ces outils CSS ont permis d'améliorer la responsivité de l'application.

## Apprentissages clés
Ce projet a permis de :
- Mieux comprendre la gestion de l'état dans les applications web.
- Apprendre à structurer un projet en composants réutilisables.
- Approfondir les techniques de validation et de gestion des erreurs côté client.

## Améliorations potentielles
Plusieurs pistes d'amélioration sont envisageables :
- **Ajout de la persistance des données** : Sauvegarder les tâches localement ou sur un serveur.
- **Gestion des utilisateurs** : Permettre à plusieurs utilisateurs de gérer leurs propres listes.
- **Notifications** : Ajouter des rappels ou des alertes pour les tâches importantes.
- **Interface améliorée** : Intégrer des animations et une meilleure ergonomie.

![Image du projet](todo.png)
