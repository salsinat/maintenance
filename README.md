TodoList

Application de gestion de taches.

Installation
- Node.js requis

Usage

Lancer:
```
node cli.js
```

Tests:
```
node todo.test.js
```

Exemples:
```
node examples.js
```

Code

- todo.js: Classe TodoList
- cli.js: Interface menu
- examples.js: Exemples
- todo.test.js: 5 tests

Methodes

- addTask(desc): ajouter tache
- listTasks(): recuperer taches
- displayTasks(): afficher taches
- completeTask(id): marquer complete
- deleteTask(id): supprimer tache
- reset(): reinitialiser liste

Tests

5 tests unitaires (100% passes):
- Ajouter tache valide
- Ajouter tache vide (erreur)
- Completer tache
- Completer tache inexistante (erreur)
- Lister taches

