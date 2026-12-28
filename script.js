
document.addEventListener("DOMContentLoaded", function () {

    const addTaskButton = document.getElementById("add-task-btn");
    const taskForm = document.getElementById("task-form");
    const saveTaskButton = document.getElementById("save-task-btn");
    
    const taskList = document.getElementById("task-list");
    const todayCount = document.getElementById("today-count");
    const upcomingCount = document.getElementById("upcoming-count");
    const completedCount = document.getElementById("completed-count");
    const overdueCount = document.getElementById("overdue-count");
    let editingTask = null;


    taskList.addEventListener("click", function (event) {
    const taskCard = event.target.closest(".stat-card");

    if (!taskCard) return;

    if (event.target.textContent === "Edit") {
    editingTask = taskCard;

    const taskTitle = taskCard.querySelector("h3");
    const taskDetails = taskCard.querySelector("p");

    const details = taskDetails.textContent.split(" | ");

    document.getElementById("task-title").value = taskTitle.textContent;
    document.getElementById("task-subject").value = details[0];
    document.getElementById("task-deadline").value = details[1];
    document.getElementById("task-priority").value = details[2];

    taskForm.hidden = false;
}

   if (event.target.textContent === "Delete") {
    taskCard.remove();

    if (taskList.querySelectorAll(".stat-card").length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.classList.add("empty-message");
        emptyMessage.textContent = "No tasks yet. Add your first task!";
        taskList.appendChild(emptyMessage);
    }

    saveTasks();
    updateStats();
}


    if (event.target.textContent === "Mark Completed") {
        const taskTitle = taskCard.querySelector("h3");
        taskTitle.textContent += " (Completed)";
        event.target.disabled = true;
        saveTasks();
        updateStats();
    }
});

    function saveTasks() {
        localStorage.setItem("tasks", taskList.innerHTML);
        sortTasks();
    }
    function sortTasks() {
    const taskCards = Array.from(taskList.querySelectorAll(".stat-card"));

    taskCards.sort(function (a, b) {
        const dateA = a.querySelector("p").textContent.split(" | ")[1];
        const dateB = b.querySelector("p").textContent.split(" | ")[1];

        return dateA.localeCompare(dateB);
    });

    taskCards.forEach(function (taskCard) {
        taskList.appendChild(taskCard);
    });
}

   function loadTasks() {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        taskList.innerHTML = savedTasks;
            sortTasks();

    } else {
        taskList.innerHTML = '<p class="empty-message">No tasks yet. Add your first task!</p>';
    }
}

    loadTasks();

    function updateStats() {
    const taskCards = taskList.querySelectorAll(".stat-card");

    let today = 0;
    let upcoming = 0;
    let completed = 0;
    let overdue = 0;

const now = new Date();

const currentDate = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
].join("-");

    taskCards.forEach(function (taskCard) {
        const details = taskCard.querySelector("p");
        const title = taskCard.querySelector("h3");

        if (title.textContent.includes("(Completed)")) {
            completed++;
        } else {
            const deadline = details.textContent.split(" | ")[1];

           if (deadline === currentDate) {
                today++;
        } else if (deadline > currentDate) {
               upcoming++;
        } else if (deadline < currentDate) {
                overdue++;
        }
        }
        
    });

    todayCount.textContent = today;
    upcomingCount.textContent = upcoming;
    completedCount.textContent = completed;
    overdueCount.textContent = overdue;
}

    updateStats();

addTaskButton.addEventListener("click", function () {
    taskForm.hidden = false;
});
    



    saveTaskButton.addEventListener("click", function () {

        const title = document.getElementById("task-title").value.trim();
        const subject = document.getElementById("task-subject").value.trim();
        const deadline = document.getElementById("task-deadline").value;
        const priority = document.getElementById("task-priority").value;

        if (!title || !subject || !deadline) {
            alert("Please fill in all task fields!");
            return;
        }


        if (editingTask) {
    editingTask.querySelector("h3").textContent = title;
    editingTask.querySelector("p").textContent = subject + " | " + deadline + " | " + priority;

    editingTask = null;

    sortTasks();
    saveTasks();
    updateStats();

    document.getElementById("task-title").value = "";
    document.getElementById("task-subject").value = "";
    document.getElementById("task-deadline").value = "";

    taskForm.hidden = true;
    return;
}
        const emptyMessage = taskList.querySelector(".empty-message");

        if (emptyMessage) {
            emptyMessage.remove();
        }

        const taskCard = document.createElement("div");
        taskCard.classList.add("stat-card");

        const taskTitle = document.createElement("h3");
        taskTitle.textContent = title;

        const taskDetails = document.createElement("p");
        taskDetails.textContent = subject + " | " + deadline + " | " + priority;

        taskCard.appendChild(taskTitle);
        taskCard.appendChild(taskDetails);

        const completeButton = document.createElement("button");
        completeButton.textContent = "Mark Completed";

        

        taskCard.appendChild(completeButton);
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        taskCard.appendChild(editButton);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

      
        taskCard.appendChild(deleteButton);

        taskList.appendChild(taskCard);

        sortTasks();
        saveTasks();
        updateStats();

        document.getElementById("task-title").value = "";
        document.getElementById("task-subject").value = "";
        document.getElementById("task-deadline").value = "";

        taskForm.hidden = true;

    });

});
