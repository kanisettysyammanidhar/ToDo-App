const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if(currentFilter === "active"){
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if(currentFilter === "completed"){
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");
        li.className = "task";
        li.dataset.id = task.id;

        li.innerHTML = `
            <span class="${task.completed ? 'completed' : ''}">
                ${task.text}
            </span>

            <div class="actions">
                <button class="complete">✓</button>
                <button class="edit">Edit</button>
                <button class="delete">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

function addTask(){

    const text = taskInput.value.trim();

    if(text === "") return;

    tasks.push({
        id: Date.now(),
        text:text,
        completed:false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
}

addBtn.addEventListener("click", addTask);

taskList.addEventListener("click", (e)=>{

    const li = e.target.closest(".task");

    if(!li) return;

    const id = Number(li.dataset.id);

    if(e.target.classList.contains("delete")){

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();
        renderTasks();
    }

    if(e.target.classList.contains("edit")){

        const task = tasks.find(task => task.id === id);

        const newText = prompt("Edit Task", task.text);

        if(newText){

            task.text = newText;

            saveTasks();
            renderTasks();
        }
    }

    if(e.target.classList.contains("complete")){

        const task = tasks.find(task => task.id === id);

        task.completed = !task.completed;

        saveTasks();
        renderTasks();
    }
});

document.querySelectorAll("[data-filter]").forEach(btn=>{

    btn.addEventListener("click", ()=>{

        currentFilter = btn.dataset.filter;

        renderTasks();
    });

});

renderTasks();