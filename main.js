const tasks = [];

function addTask() {
    const input = document.getElementById("taskInput");

    if (input.value.trim() === "") return;

    tasks.push({
        text: input.value,
        complete: false
    });

    input.value = "";
    renderTasks();
}

function toggleTask(index) {
    tasks[index].complete = !tasks[index].complete;
    renderTasks();
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    const filter = document.getElementById("filter").value;

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (filter === "completed") {
        filteredTasks = tasks.filter(task => task.complete);
    }

    if (filter === "notCompleted") {
        filteredTasks = tasks.filter(task => !task.complete);
    }

    filteredTasks.forEach(task => {
        const originalIndex = tasks.indexOf(task);

        const div = document.createElement("div");

        div.style.backgroundColor = task.complete ? "green" : "red";
        div.style.color = "white";
        div.style.padding = "10px";
        div.style.margin = "5px 0";
        div.style.cursor = "pointer";

        div.innerHTML = `
            ${task.text}
            <button onclick="toggleTask(${originalIndex})">
                ${task.complete ? "Отменить" : "Выполнить"}
            </button>
        `;

        taskList.appendChild(div);
    });
}

renderTasks();