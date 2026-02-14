class TodoList {
    constructor() {
        this.tasks = [];
        this.nextId = 1;
    }

    addTask(description) {
        if (!description || description.trim().length === 0) {
            throw new Error("La description ne peut pas être vide");
        }

        const task = {
            id: this.nextId++,
            description: description.trim(),
            completed: false
        };
        this.tasks.push(task);
        return task;
    }

    listTasks() {
        return [...this.tasks];
    }

    displayTasks() {
        if (this.tasks.length === 0) {
            console.log("Aucune tâche.");
            return;
        }
        console.log("\nListe des tâches:");
        this.tasks.forEach(task => {
            const status = task.completed ? "[x]" : "[ ]";
            console.log(`${status} ${task.id}. ${task.description}`);
        });
        console.log("");
    }

    completeTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (!task) {
            throw new Error(`non trouvee`);
        }
        task.completed = true;
        return task;
    }

    deleteTask(id) {
        const index = this.tasks.findIndex(t => t.id === id);
        if (index === -1) {
            throw new Error(`non trouvee`);
        }
        this.tasks.splice(index, 1);
    }

    reset() {
        this.tasks = [];
        this.nextId = 1;
    }
}

// Instance unique
const todoList = new TodoList();

// Exports pour les tests
module.exports = { TodoList, todoList };
