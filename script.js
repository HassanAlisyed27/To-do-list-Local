
let input = document.getElementById('input');
let btn = document.getElementById('btn');
let output = document.getElementById('output');
let reset = document.getElementById("reset");

// Load existing tasks
let todos = JSON.parse(localStorage.getItem("userData")) || [];

let editId;

// Save tasks
let saveTasks = () => {
    localStorage.setItem("userData", JSON.stringify(todos));
};

// Add task
btn.addEventListener('click', () => {
    let task = input.value.trim();

    if (!task) {
        alert("Please enter a task");
        return;
    }

    let obj = {
        task: task,
        id: Date.now()
    };

    todos.push(obj);

    saveTasks();
    showTasks();

    input.value = "";
});

// Display tasks
let showTasks = () => {
    output.innerHTML = "";

    todos.forEach((item) => {
        const todoDiv = document.createElement("div");
        todoDiv.classList.add("todo-item");

        const todoTitle = document.createElement("h4");
        todoTitle.innerText = item.task;

        const editBtn = document.createElement("button");
        editBtn.innerText = "Edit";

        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";

        editBtn.addEventListener("click", () => {
            editId = item.id;
            input.value = item.task;
            input.focus();
            btn.innerText = "Update";
        });

        deleteBtn.addEventListener("click", () => {
            todos = todos.filter(todo => todo.id !== item.id);

            saveTasks();
            showTasks();
        });

        todoDiv.appendChild(todoTitle);
        todoDiv.appendChild(editBtn);
        todoDiv.appendChild(deleteBtn);

        output.append(todoDiv);
    });
};

// Reset all tasks
reset.addEventListener("click", () => {
    todos = [];
    editId = null;

    input.value = "";
    btn.innerText = "Add";

    saveTasks();
    showTasks();
});

// Display saved tasks on page load
showTasks();
// edit button -> get id of that specific todo-item
// edit click -> pr input focus
// retype kr k update
// 
