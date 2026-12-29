document.addEventListener("DOMContentLoaded", function () {

    const taskForm = document.getElementById("task-form");
    const menuToggle = document.getElementById("menu-toggle");

    const taskSearch = document.getElementById("task-search");
    const priorityFilter = document.getElementById("priority-filter");
    const taskSort = document.getElementById("task-sort");
    function filterTasks() {
        const searchTerm = taskSearch.value.toLowerCase();
        const selectedPriority = priorityFilter.value;

        document.querySelectorAll("#task-list .stat-card").forEach(task => {
            const details = task.querySelector("p").textContent.split(" | ");
            const priority = details[2].toLowerCase();

            const matchesSearch = task.textContent.toLowerCase().includes(searchTerm);
            const matchesPriority = selectedPriority === "all" || priority === selectedPriority;

            task.hidden = !(matchesSearch && matchesPriority);
        });
    }

    taskSearch.addEventListener("input", filterTasks);
    priorityFilter.addEventListener("change", filterTasks);

    taskSort.addEventListener("change", function () {
    const sortOption = taskSort.value;
    const taskCards = Array.from(taskList.querySelectorAll(".stat-card"));

    taskCards.sort(function (a, b) {
        const detailsA = a.querySelector("p").textContent.split(" | ");
        const detailsB = b.querySelector("p").textContent.split(" | ");

        const dateA = detailsA[1];
        const dateB = detailsB[1];

        if (sortOption === "date-asc") {
            return dateA.localeCompare(dateB);
        }

        if (sortOption === "date-desc") {
            return dateB.localeCompare(dateA);
        }

        const priorities = { high: 3, medium: 2, low: 1 };

        return priorities[detailsB[2].toLowerCase()] -
               priorities[detailsA[2].toLowerCase()];

        const clearFilters = document.getElementById("clear-filters");

clearFilters.addEventListener("click", function () {
    taskSearch.value = "";
    priorityFilter.value = "all";
    taskSort.value = "date-asc";

    filterTasks();

    const taskCards = Array.from(taskList.querySelectorAll(".stat-card"));

    taskCards.sort((a, b) => {
        const dateA = a.querySelector("p").textContent.split(" | ")[1];
        const dateB = b.querySelector("p").textContent.split(" | ")[1];
        return dateA.localeCompare(dateB);
    });

    taskCards.forEach(task => taskList.appendChild(task));
});
    });

    taskCards.forEach(task => taskList.appendChild(task));
});

    menuToggle.addEventListener("click", function () {
        document.querySelector(".sidebar").classList.toggle("nav-open");
    });

    const calendarGrid = document.getElementById("calendar-grid");
    const calendarMonth = document.getElementById("calendar-month");
    const prevMonthButton = document.getElementById("prev-month");
    const nextMonthButton = document.getElementById("next-month");
    let currentCalendarDate = new Date();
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

    if (event.target.textContent === "Delete") {
        taskCard.remove();

        if (!taskList.querySelector(".stat-card")) {
            taskList.innerHTML = '<p class="empty-message">No tasks yet. Add your first task!</p>';
        }

        saveTasks();
        updateStats();
        renderCalendar();
    }

    if (event.target.textContent === "Edit") {
        editingTask = taskCard;

        document.getElementById("task-title").value =
            taskCard.querySelector("h3").textContent;

        const details = taskCard.querySelector("p").textContent.split(" | ");

        document.getElementById("task-subject").value = details[0];
        document.getElementById("task-deadline").value = details[1];
        document.getElementById("task-priority").value = details[2];

        taskForm.hidden = false;
    }

    if (event.target.textContent === "Mark Completed") {
        const taskTitle = taskCard.querySelector("h3");

        if (!taskTitle.textContent.includes("(Completed)")) {
            taskTitle.textContent += " (Completed)";
        }

        event.target.disabled = true;

        saveTasks();
        updateStats();
        renderCalendar();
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
    const totalTasks = taskCards.length;
const progress = totalTasks === 0
    ? 0
    : Math.round((completed / totalTasks) * 100);

document.getElementById("progress-text").textContent =
    `${progress}% Completed`;

document.getElementById("progress-fill").style.width =
    `${progress}%`;
}

    updateStats();


    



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
    renderCalendar();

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

        sortTasks()
        saveTasks();
        updateStats();
        renderCalendar();

        document.getElementById("task-title").value = "";
        document.getElementById("task-subject").value = "";
        document.getElementById("task-deadline").value = "";

        taskForm.hidden = true;

    });

    function renderCalendar() {
    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    calendarMonth.textContent = currentCalendarDate.toLocaleDateString(
        "en-US",
        { month: "long", year: "numeric" }
    );

    calendarGrid.innerHTML = "";

    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    weekdays.forEach(day => {
        const weekday = document.createElement("div");
        weekday.classList.add("calendar-weekday");
        weekday.textContent = day;
        calendarGrid.appendChild(weekday);
    });

    for (let i = 0; i < firstDay; i++) {
        calendarGrid.appendChild(document.createElement("div"));
    }

    const today = new Date();

    for (let day = 1; day <= daysInMonth; day++) {
        const dateCell = document.createElement("div");
        dateCell.classList.add("calendar-day");
        dateCell.textContent = day;

        if (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {
            dateCell.classList.add("today");
        }



const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

const tasksForDate = document.querySelectorAll("#task-list .stat-card");

tasksForDate.forEach(task => {
    const details = task.querySelector("p");
    const title = task.querySelector("h3");

    if (!details || !title) return;

    const taskDeadline = details.textContent.split(" | ")[1];

    const priority = details.textContent.split(" | ")[2].toLowerCase();

    if (taskDeadline === dateKey) {
        dateCell.classList.add("has-deadline");

        const taskLabel = document.createElement("div");
        taskLabel.classList.add("calendar-task", `priority-${priority}`);
        taskLabel.textContent = title.textContent;
        dateCell.appendChild(taskLabel);
    }
});

calendarGrid.appendChild(dateCell);

    }
}


prevMonthButton.addEventListener("click", function () {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
    renderCalendar();
});

nextMonthButton.addEventListener("click", function () {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
    renderCalendar();
});

renderCalendar();

});
