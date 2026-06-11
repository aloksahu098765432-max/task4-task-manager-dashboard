let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {

    const input = document.getElementById("taskInput");

    if (input.value.trim() === "") {
        alert("Task cannot be empty!");
        return;
    }

    tasks.push({
        id: Date.now(),
        name: input.value
    });

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    input.value = "";

    displayTasks();
}

function displayTasks() {

    const list = document.getElementById("taskList");

    list.innerHTML = "";

    tasks.forEach(task => {

        list.innerHTML += `
        <li>
            ${task.name}

            <button onclick="editTask(${task.id})">
                Edit
            </button>

            <button onclick="deleteTask(${task.id})">
                Delete
            </button>
        </li>
        `;

    });
}

function deleteTask(id) {

    tasks = tasks.filter(
        task => task.id !== id
    );

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    displayTasks();
}

function editTask(id) {

    let task = tasks.find(
        task => task.id === id
    );

    let newTask = prompt(
        "Edit Task:",
        task.name
    );

    if (newTask && newTask.trim() !== "") {

        task.name = newTask;

        localStorage.setItem(
            "tasks",
            JSON.stringify(tasks)
        );

        displayTasks();
    }
}

function searchTasks() {

    const searchValue =
        document
        .getElementById("searchBox")
        .value
        .toLowerCase();

    const listItems =
        document.querySelectorAll("#taskList li");

    listItems.forEach(item => {

        if (
            item.textContent
            .toLowerCase()
            .includes(searchValue)
        ) {

            item.style.display = "block";

        } else {

            item.style.display = "none";

        }

    });
}

displayTasks();