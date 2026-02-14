TMA - Maintenance et Suivi

Type de Maintenance

Maintenance Corrective
- Correction des bugs dans les fonctionnalites existantes
- Exemple: erreur lors de la suppression d'une tache

Maintenance Evolutive
- Ajout de nouvelles fonctionnalites
- Exemple: sauvegarde des donnees dans un fichier

Maintenance Preventive
- Ameliorations du code pour la maintenabilite
- Refactorisation des fonctions
- Amelioration des tests

Processus de Traitement Incident

1. Detection
   - Utilisateur signale un bug
   - Test automatise echoue
   - Rapport d'erreur envoye

2. Analyse
   - Reproduire le bug
   - Identifier la cause
   - Evaluer l'impact
   - Estimer le temps de resolution

3. Resolution
   - Corriger le code
   - Executer les tests
   - Verifier qu'aucun autre bug ne s'est introduit

4. Test
   - Tester le correctif
   - Verifier que le bug est bien resolu
   - Lancer la suite de tests complete

5. Livraison
   - Mettre a jour la version
   - Documenter le changement
   - Creer un release notes

Exemple d'incident:
- Incident: L'application crash si on essaie de completer une tache avec un id invalide
- Resolution: Ajouter une verification et lancer une exception
- Test: Ajouter un test pour verifier le comportement

Gestion des Demandes d'Evolution

1. Enregistrement
   - Description de la fonctionnalite
   - Priorite (haute, normale, basse)
   - Qui demande et pourquoi

2. Analyse
   - Evaluer la complexite
   - Estimer le temps necessaire
   - Verifier qu'elle ne casse pas les fonctionnalites existantes

3. Planification
   - Ajouter a la liste des sprints
   - Assigner a un developpeur
   - Definir une deadline

4. Developpement
   - Coder la nouvelle fonctionnalite
   - Ecrire les tests associes
   - Respecter les conventions du code existant

5. Validation
   - Verifier que les tests passent
   - Verifier que ca ne casse rien d'autre
   - Revue de code si possible

6. Documentation
   - Mettre a jour le README
   - Documenter les nouvelles methodes
   - Ajouter des exemples si necessaire

Exemples d'evolution possible:

1. Persistance
   - Description: Sauvegarder les taches dans un fichier JSON
   - Priorite: normale
   - Effort: moyen

2. Filtre
   - Description: Pouvoir afficher que les taches completes ou incompletes
   - Priorite: basse
   - Effort: faible

3. Durees
   - Description: Ajouter une date limite a chaque tache
   - Priorite: haute
   - Effort: important

Metriques

Indicateurs de suivi

1. Nombre d'anomalies
   - Compte les bugs signales et en cours de correction
   - Objectif: < 5 anomalies ouvertes
   - Formule: nombre de tickets "bug" ouverts
   - Exemple: v1.0 = 0 anomalies

2. Taux de succes des tests
   - Pourcentage de tests qui passent
   - Objectif: 100%
   - Formule: (tests passes / total tests) * 100
   - Exemple: 5/5 = 100%

3. Couverture du code
   - Pourcentage du code teste
   - Objectif: > 80%
   - Formule: lignes de code testees / total lignes code
   - Exemple: 50/70 = 71%

Comment calculer la couverture:
- Compter les lignes de code (sans commentaires/vides)
- Compter les lignes testees par les tests unitaires
- (lignes testees / lignes totales) * 100

Exemple pour TodoList v1.0:
- Lignes totales: ~70
- Lignes testees: 50
- Couverture: 71%
- Tests: 5 passes
- Anomalies: 0

Versioning

v1.0.0 - Release initiale
v1.1.0 - Correction de bugs mineurs
v1.2.0 - Nouvelles fonctionnalites

Procedure Bug Critique

Priorites:
- Critique: Application ne fonctionne plus du tout
- Haute: Feature principale cassee
- Normale: Bug dans feature existante
- Basse: Amelioration mineure

Definition bug critique:
- Application crash au demarrage
- Perte de donnees
- Feature principale inutilisable

Procedure d'urgence (bug critique):

1. Isolation immediatement (5 min max)
   - Identifier exactement ce qui est casse
   - Faire un test rapide pour confirmer
   - Noter etapes pour reproduire le bug

2. Creer branche urgence (2 min)
   - git checkout -b bugfix/NOMDUPROBLEME
   - Exemple: bugfix/crash-suppression-tache

3. Corriger le bug (15-30 min)
   - Faire le minimum pour que ca marche
   - Ne pas refactoriser en meme temps
   - Ajouter un test pour verifier la correction

4. Tester immediatement (10 min)
   - Lancer tous les tests
   - Verifier que ca ne casse rien d'autre
   - Tester manuellement le scenario

5. Commit et merge (5 min)
   - git commit -m "fix: Description du bug"
   - git checkout master
   - git merge bugfix/NOMDUPROBLEME
   - git tag v1.0.1 (hotfix)

6. Documentation (5 min)
   - Ajouter au changelog
   - Noter la cause du bug
   - Proposer prevention pour l'avenir

Exemple de bug critique:

Symptome: deleteTask() crase si id est string

Correction rapide:
- Ajouter parseInt() dans deleteTask(id)
- Ajouter test deleteTask("999")
- Commit: "fix: Accepter string dans deleteTask"
- Tag: v1.0.1

Temps total: ~45 minutes max
