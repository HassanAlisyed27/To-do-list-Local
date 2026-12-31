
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







//   // Import the functions you need from the SDKs you need
//   import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
//   // TODO: Add SDKs for Firebase products that you want to use
//   // https://firebase.google.com/docs/web/setup#available-libraries


//   import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";
//   // Your web app's Firebase configuration


//   const firebaseConfig = {
//     apiKey: "AIzaSyDQetaBrtq9Ss-GeMEEr0WhX6TUABbSqr0",
//     authDomain: "my-auth-a6130.firebaseapp.com",
//     projectId: "my-auth-a6130",
//     storageBucket: "my-auth-a6130.firebasestorage.app",
//     messagingSenderId: "419045794520",
//     appId: "1:419045794520:web:89d58b19fe40f3afc9adad"
//   };

//   const app = initializeApp(firebaseConfig);
//   const auth= getAuth(firebaseConfig)


// let input = document.getElementById('input')
// let btn = document.getElementById('btn')
// let output = document.getElementById('output')
// let reset = document.getElementById("reset")
// let todos = []

// btn.addEventListener('click', () => {
//     let task = input.value;
//     if (!task) {
//         alert("Please enter a task")
//         return;
//     }

//     let obj = {
//         task: task,
//         id: todos.length + 1
//     }
//     todos.push(obj)
//     showTasks()
//     input.value = ""
// })


// let editId;
// let showTasks = () => {
//     console.log(todos);
//     output.innerHTML = ""
//     todos.map((item, index) => {
//         console.log("item", item);
//         const todoDiv = document.createElement("div")
//         todoDiv.setAttribute("id", "todo-item")
//         const todoTitle = document.createElement("h4")
//         const editBtn = document.createElement("button")
//         editBtn.innerText = "Edit" + item.id

//         editId = item.id;
//         const deleteBtn = document.createElement("button")
//         deleteBtn.innerText = "Delete"


//          editBtn.addEventListener("click", () => {
//             editId = item.id;
//             input.value = item.task;
//             input.focus();
//             btn.innerText = "Update";
//         });

//         deleteBtn.addEventListener("click", () => {
    
//             todos = todos.filter(todo => todo.id !== item.id);

//             showTasks();
//         });

//         todoTitle.innerText = item.task;
//         todoDiv.appendChild(todoTitle)
//         todoDiv.appendChild(editBtn)
//         todoDiv.appendChild(deleteBtn)



//         output.append(todoDiv)
//     })
// }

// reset.addEventListener("click", () => {
//     todos = [];
//     editId = null;

//     input.value = "";
//     btn.innerText = "Add";

//     showTasks();
// });
// localStorage.setItem("userData", JSON.stringify());


// logic for edit and delete buttons
// edit button -> click event
// edit button -> get id of that specific todo-item
// edit click -> pr input focus
// retype kr k update
// 