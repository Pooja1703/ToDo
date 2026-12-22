
const itemName = document.getElementById("itemName");
const deadline = document.getElementById("deadline");
const priority = document.getElementById("priority");
const addItem = document.getElementById("addItem");

const todayTasks = document.getElementById("todayTasks");
const futureTasks = document.getElementById("futureTasks");
const completedTasks = document.getElementById("completedTasks");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function displayTodos() {
    todayTasks.innerHTML = "";
    futureTasks.innerHTML = "";
    completedTasks.innerHTML = "";

    const today = new Date();
    const currentDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    todos.forEach((todo, index) => {
        const task = document.createElement("div");
        task.className = todo.completed ? "task completed" : "task";

        const name = document.createElement("span");
        name.textContent = `${index + 1}. ${todo.name}`;

        const date = document.createElement("span");
        const [year, month, day] = todo.date.split("-");
        date.textContent = `${day}/${month}/${year}`;

        const taskPriority = document.createElement("span");
        taskPriority.textContent = `Priority: ${todo.priority}`;

        const actions = document.createElement("div");
        actions.className = "actions";

        if (!todo.completed) {
            const completeBtn = document.createElement("button");
            completeBtn.textContent = "✓";
            completeBtn.title = "Mark as completed";

            completeBtn.addEventListener("click", () => {
                todos[index].completed = true;
                saveTodos();
                displayTodos();
            });

            actions.appendChild(completeBtn);
        } else {
            const undoBtn = document.createElement("button");
            undoBtn.textContent = "↩";
            undoBtn.title = "Mark as incomplete";

            undoBtn.addEventListener("click", () => {
                todos[index].completed = false;
                saveTodos();
                displayTodos();
            });

            actions.appendChild(undoBtn);
        }

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "♧";
        deleteBtn.title = "Delete task";

        deleteBtn.addEventListener("click", () => {
            todos.splice(index, 1);
            saveTodos();
            displayTodos();
        });

        actions.appendChild(deleteBtn);

        task.append(name, date, taskPriority, actions);

        if (todo.completed) {
            completedTasks.appendChild(task);
        } else if (todo.date === currentDate) {
            todayTasks.appendChild(task);
        } else {
            futureTasks.appendChild(task);
        }
    });
}

addItem.addEventListener("click", () => {
    const name = itemName.value.trim();
    const date = deadline.value;
    const selectedPriority = priority.value;

    if (!name || !date || !selectedPriority) {
        alert("Please fill all the fields!");
        return;
    }

    todos.push({
        name: name,
        date: date,
        priority: selectedPriority,
        completed: false
    });

    saveTodos();
    displayTodos();

    itemName.value = "";
    deadline.value = "";
    priority.value = "";
});

displayTodos();
