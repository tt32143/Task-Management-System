let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const title = document.getElementById("taskTitle").value.trim();
    const description = document.getElementById("taskDescription").value.trim();
    const date = document.getElementById("taskDate").value;

    if (title === "" || description === "" || date === "") {
        alert("Please fill in all fields.");
        return;
    }

    const task = {
        id: Date.now(),
        title: title,
        description: description,
        date: date,
        status: "pending"
    };

    tasks.push(task);
    saveTasks();
    clearForm();
    displayTasks();
}

function clearForm() {
    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDescription").value = "";
    document.getElementById("taskDate").value = "";
}

function displayTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "pending") {
        filteredTasks = tasks.filter(task => task.status === "pending");
    } else if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.status === "completed");
    }

    if (filteredTasks.length === 0) {
        taskList.innerHTML = "<p>No tasks found.</p>";
        return;
    }

    filteredTasks.forEach(task => {
        const taskDiv = document.createElement("div");
        taskDiv.className = "task";

        if (task.status === "completed") {
            taskDiv.classList.add("completed");
        }

        taskDiv.innerHTML = `
            <h3>${task.title}</h3>
            <p><strong>Description:</strong> ${task.description}</p>
            <p><strong>Due Date:</strong> ${task.date}</p>
            <p class="status"><strong>Status:</strong> ${task.status}</p>

            <div class="task-buttons">
                <button class="complete-btn" onclick="markCompleted(${task.id})">Complete</button>
                <button class="edit-btn" onclick="editTask(${task.id})">Edit</button>
                <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;

        taskList.appendChild(taskDiv);
    });
}

function markCompleted(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return {
                ...task,
                status: "completed"
            };
        }
        return task;
    });

    saveTasks();
    displayTasks();
}

function editTask(id) {
    const task = tasks.find(task => task.id === id);

    const newTitle = prompt("Enter new task title:", task.title);
    const newDescription = prompt("Enter new task description:", task.description);
    const newDate = prompt("Enter new due date YYYY-MM-DD:", task.date);

    if (newTitle && newDescription && newDate) {
        task.title = newTitle;
        task.description = newDescription;
        task.date = newDate;

        saveTasks();
        displayTasks();
    }
}

function deleteTask(id) {
    const confirmDelete = confirm("Are you sure you want to delete this task?");

    if (confirmDelete) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        displayTasks();
    }
}

function filterTasks(filter) {
    currentFilter = filter;
    displayTasks();
}

displayTasks();