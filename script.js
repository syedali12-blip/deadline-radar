document.addEventListener("DOMContentLoaded", function () {

    const addTaskButton = document.getElementById("add-task-btn");
    const taskForm = document.getElementById("task-form");
    const saveTaskButton = document.getElementById("save-task-btn");
    const taskList = document.getElementById("task-list");

    // Show the form
    addTaskButton.addEventListener("click", function () {
        taskForm.hidden = false;
    });

    // Save a new task
    saveTaskButton.addEventListener("click", function () {

        const title = document.getElementById("task-title").value.trim();
        const subject = document.getElementById("task-subject").value.trim();
        const deadline = document.getElementById("task-deadline").value;
        const priority = document.getElementById("task-priority").value;

        if (!title || !subject || !deadline) {
            alert("Please fill in all task fields!");
            return;
        }

        // Remove the empty message
        const emptyMessage = taskList.querySelector(".empty-message");

        if (emptyMessage) {
            emptyMessage.remove();
        }

        // Create the task card
        const taskCard = document.createElement("div");
        taskCard.classList.add("stat-card");

        const taskTitle = document.createElement("h3");
        taskTitle.textContent = title;

        const taskDetails = document.createElement("p");
        taskDetails.textContent = subject + " | " + deadline + " | " + priority;

        taskCard.appendChild(taskTitle);
        taskCard.appendChild(taskDetails);

        taskList.appendChild(taskCard);

        // Clear the form
        document.getElementById("task-title").value = "";
        document.getElementById("task-subject").value = "";
        document.getElementById("task-deadline").value = "";

        taskForm.hidden = true;

    });

});