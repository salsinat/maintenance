const { TodoList } = require("./todo.js");

console.log("Exemples d'utilisation\n");

const todo = new TodoList();

console.log("--- Ajouter des taches ---");
todo.addTask("Faire les courses");
todo.addTask("Etudier JS");
todo.addTask("Appeler maman");
console.log("3 taches ajoutees\n");

console.log("--- Afficher les taches ---");
todo.displayTasks();

console.log("--- Completer la tache 1 ---");
todo.completeTask(1);
todo.displayTasks();

console.log("--- Supprimer la tache 2 ---");
todo.deleteTask(2);
todo.displayTasks();

console.log("--- Lister en JSON ---");
console.log(JSON.stringify(todo.listTasks(), null, 2));

console.log("--- Gestion des erreurs ---");
try {
    todo.addTask("");
} catch (e) {
    console.log("Erreur: " + e.message);
}

try {
    todo.completeTask(999);
} catch (e) {
    console.log("Erreur: " + e.message);
}
