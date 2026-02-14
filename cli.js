const { todoList } = require("./todo.js");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function prompt(question) {
    return new Promise((resolve) => {
        rl.question(question, (answer) => {
            resolve(answer);
        });
    });
}

async function main() {
    console.log("\nTodoList");
    console.log("--------\n");

    let running = true;

    while (running) {
        console.log("Menu:");
        console.log("1. Ajouter une tache");
        console.log("2. Afficher les taches");
        console.log("3. Completer une tache");
        console.log("4. Supprimer une tache");
        console.log("5. Quitter");

        const input = await prompt("\nChoix: ");

        switch (input.trim()) {
            case "1":
                await addTaskPrompt();
                break;
            case "2":
                todoList.displayTasks();
                break;
            case "3":
                await completeTaskPrompt();
                break;
            case "4":
                await deleteTaskPrompt();
                break;
            case "5":
                console.log("\nAu revoir!\n");
                running = false;
                break;
            default:
                console.log("Option invalide\n");
        }
    }

    rl.close();
}

async function addTaskPrompt() {
    const description = await prompt("\nDescription: ");
    if (description) {
        try {
            const task = todoList.addTask(description);
            console.log(`Tache ajoutee (id: ${task.id})\n`);
        } catch (e) {
            console.log(`Erreur: ${e.message}\n`);
        }
    }
}

async function completeTaskPrompt() {
    todoList.displayTasks();
    const id = await prompt("Id de la tache a completer: ");
    if (id) {
        try {
            todoList.completeTask(parseInt(id, 10));
            console.log("Tache completee\n");
        } catch (e) {
            console.log(`Erreur: ${e.message}\n`);
        }
    }
}

async function deleteTaskPrompt() {
    todoList.displayTasks();
    const id = await prompt("Id de la tache a supprimer: ");
    if (id) {
        try {
            todoList.deleteTask(parseInt(id, 10));
            console.log("Tache supprimee\n");
        } catch (e) {
            console.log(`Erreur: ${e.message}\n`);
        }
    }
}

main().catch(console.error);
