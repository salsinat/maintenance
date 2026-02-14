const { TodoList } = require("./todo.js");

let pass = 0;
let fail = 0;

function assert(cond, msg) {
    if (!cond) throw new Error(msg);
}

// Test 1
try {
    const todo = new TodoList();
    const task = todo.addTask("Acheter lait");
    assert(task.id === 1, "id devrait etre 1");
    assert(task.description === "Acheter lait", "description invalide");
    assert(todo.listTasks().length === 1, "devrait avoir 1 tache");
    console.log("Test 1 OK: Ajouter tache valide");
    pass++;
} catch (e) {
    console.log("Test 1 FAIL: " + e.message);
    fail++;
}

// Test 2
try {
    const todo = new TodoList();
    try {
        todo.addTask("");
        throw new Error("devrait lever erreur");
    } catch (e) {
        if (!e.message.includes("vide")) throw e;
    }
    console.log("Test 2 OK: Ajouter tache vide erreur");
    pass++;
} catch (e) {
    console.log("Test 2 FAIL: " + e.message);
    fail++;
}

// Test 3
try {
    const todo = new TodoList();
    todo.addTask("Faire devoirs");
    const completed = todo.completeTask(1);
    assert(completed.completed === true, "devrait etre complete");
    assert(todo.listTasks()[0].completed === true, "pas mis a jour");
    console.log("Test 3 OK: Completer tache");
    pass++;
} catch (e) {
    console.log("Test 3 FAIL: " + e.message);
    fail++;
}

// Test 4
try {
    const todo = new TodoList();
    try {
        todo.completeTask(999);
        throw new Error("devrait lever erreur");
    } catch (e) {
        if (!e.message.includes("non trouvee")) throw e;
    }
    console.log("Test 4 OK: Completer tache inexistante erreur");
    pass++;
} catch (e) {
    console.log("Test 4 FAIL: " + e.message);
    fail++;
}

// Test 5
try {
    const todo = new TodoList();
    todo.addTask("Tache 1");
    todo.addTask("Tache 2");
    todo.addTask("Tache 3");
    assert(todo.listTasks().length === 3, "devrait avoir 3 taches");
    console.log("Test 5 OK: Lister plusieurs taches");
    pass++;
} catch (e) {
    console.log("Test 5 FAIL: " + e.message);
    fail++;
}

console.log(`\nResultat: ${pass} passes, ${fail} echoues`);
if (fail > 0) process.exit(1);
