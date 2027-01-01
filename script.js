document.addEventListener("DOMContentLoaded", function () {

    const taskForm = document.getElementById("task-form");
const SUPABASE_URL = "https://chpvmcdmlmdhahpjpqtj.supabase.co";
const SUPABASE_KEY = "sb_publishable_I2RtUEmKek0XEWH2euBmHg_Vxbj5_vO";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

let currentUser = null;
let storageMode = "guest";

console.log("Supabase connected:", supabaseClient);
// Switch between Sign In and Sign Up
const authToggle = document.getElementById("auth-toggle");
const authHeading = document.querySelector(".auth-card h1");
const authSubtitle = document.querySelector(".auth-subtitle");
const authSubmit = document.getElementById("auth-submit");
// Guest Mode
const guestButton = document.getElementById("guest-button");

guestButton.addEventListener("click", async function () {    currentUser = null;
    storageMode = "guest";
loadSubjects();

document.getElementById("auth-container").style.display = "none";
document.querySelector(".app").style.display = "flex";

await loadTasks();
updateStats();
renderSubjects();
renderCalendar();
});
// Custom Logout Confirmation
const logoutButton = document.getElementById("logout-button");
const logoutModal = document.getElementById("logout-modal");
const cancelLogout = document.getElementById("cancel-logout");
const confirmLogout = document.getElementById("confirm-logout");

// Open confirmation modal
logoutButton.addEventListener("click", function () {
    logoutModal.classList.add("active");
});

// Cancel logout
cancelLogout.addEventListener("click", function () {
    logoutModal.classList.remove("active");
});

// Confirm logout
confirmLogout.addEventListener("click", async function () {
    confirmLogout.disabled = true;
    confirmLogout.textContent = "Signing out...";

    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        alert(error.message);
        confirmLogout.disabled = false;
        confirmLogout.textContent = "Sign Out";
        return;
    }
    currentUser = null;
storageMode = "guest";
loadSubjects();

    logoutModal.classList.remove("active");
    document.querySelector(".app").style.display = "none";
    document.getElementById("auth-container").style.display = "grid";

    confirmLogout.disabled = false;
    confirmLogout.textContent = "Sign Out";
});
const authForm = document.getElementById("auth-form");
const authEmail = document.getElementById("auth-email");
const authPassword = document.getElementById("auth-password");
const authMessage = document.querySelector(".auth-panel #auth-message");
const forgotPasswordButton = document.getElementById("forgot-password");

forgotPasswordButton.addEventListener("click", async function () {
    const email = authEmail.value.trim();

    if (!email) {
        authMessage.textContent = "Enter your email address first.";
        return;
    }

    forgotPasswordButton.disabled = true;
    forgotPasswordButton.textContent = "Sending...";

    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
redirectTo: `${window.location.origin}/reset-password.html`    });

    if (error) {
        authMessage.textContent = error.message;
    } else {
        authMessage.textContent = "Password reset email sent. Check your inbox.";
    }

    forgotPasswordButton.disabled = false;
    forgotPasswordButton.textContent = "Forgot password?";
});

let isSignUp = false;

// Supabase authentication
// Restore existing Supabase session
// Restore existing Supabase session
supabaseClient.auth.getSession().then(async ({ data, error }) => {    if (error) {
        console.error("Session error:", error.message);
        return;
    }

currentUser = data.session?.user || null;
storageMode = currentUser ? "account" : "guest";

loadSubjects();
await loadTasks();
updateStats();
renderCalendar();

    if (currentUser) {
        document.getElementById("auth-container").style.display = "none";
        document.querySelector(".app").style.display = "flex";
    }
});
authForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = authEmail.value.trim();
    const password = authPassword.value;

    authSubmit.disabled = true;
    authSubmit.textContent = "Please wait...";

    try {
        if (isSignUp) {
            const { data, error } = await supabaseClient.auth.signUp({
                email: email,
                password: password
            });

            if (error) throw error;

            authMessage.textContent = data.session
                ? "Account created successfully!"
                : "Account created. Check your email to confirm it.";

        } else {
            const { error } = await supabaseClient.auth.signInWithPassword({
                email: email,
                password: password
            });

            if (error) throw error;
authMessage.textContent = "Signed in successfully!";

const { data: sessionData } = await supabaseClient.auth.getSession();

currentUser = sessionData.session?.user || null;
storageMode = "account";

loadSubjects();
await loadTasks();
updateStats();
renderCalendar();

document.getElementById("auth-container").style.display = "none";
document.querySelector(".app").style.display = "flex";
        }

    } catch (error) {
        authMessage.textContent = error.message;

    } finally {
        authSubmit.disabled = false;
        authSubmit.textContent = isSignUp
            ? "Create Account →"
            : "Sign In →";
    }
});

// Switch between Sign In and Sign Up
authToggle.addEventListener("click", function () {
    isSignUp = !isSignUp;

    if (isSignUp) {
        authHeading.textContent = "Create account";
        authSubtitle.textContent = "Sign up to start managing your deadlines";
        authSubmit.textContent = "Create Account →";
        authToggle.textContent = "Sign in →";
    } else {
        authHeading.textContent = "Welcome back";
        authSubtitle.textContent = "Sign in to continue to Deadline Radar";
        authSubmit.textContent = "Sign In →";
        authToggle.textContent = "Sign up →";
    }

    authMessage.textContent = "";
});
// Password visibility
const passwordInput = document.getElementById("auth-password");
const passwordToggle = document.getElementById("password-toggle");

passwordToggle.addEventListener("click", function () {
    const isHidden = passwordInput.type === "password";

    passwordInput.type = isHidden ? "text" : "password";
    passwordToggle.setAttribute(
        "aria-label",
        isHidden ? "Hide password" : "Show password"
    );

    passwordToggle.innerHTML = isHidden
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.2A10.8 10.8 0 0112 5c6.5 0 10 7 10 7a15 15 0 01-3.1 3.8M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7a10 10 0 004-.8"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
});
    const subjectNameInput = document.getElementById("subject-name");
const addSubjectButton = document.getElementById("add-subject-btn");
const subjectsGrid = document.getElementById("subjects-grid");
const deleteModal = document.getElementById("delete-modal");
const deleteMessage = document.getElementById("delete-message");
const cancelDeleteButton = document.getElementById("cancel-delete");
const confirmDeleteButton = document.getElementById("confirm-delete");

let pendingDeleteAction = null;

function showDeleteModal(message, action) {
    deleteMessage.textContent = message;
    pendingDeleteAction = action;
    deleteModal.classList.add("active");
}

function closeDeleteModal() {
    deleteModal.classList.remove("active");
    pendingDeleteAction = null;
}

cancelDeleteButton.addEventListener("click", closeDeleteModal);

confirmDeleteButton.addEventListener("click", async function() {
    if (pendingDeleteAction) {
        await pendingDeleteAction();
    }

    closeDeleteModal();
});
let subjects = [];

function getSubjectsStorageKey() {
    if (storageMode === "account" && currentUser) {
        return "accountSubjects_" + currentUser.id;
    }

    return "guestSubjects";
}

function loadSubjects() {
    const storageKey = getSubjectsStorageKey();

    // Preserve existing subjects for Guest Mode
    if (
        storageMode === "guest" &&
        !localStorage.getItem("guestSubjects") &&
        localStorage.getItem("deadlineRadarSubjects")
    ) {
        localStorage.setItem(
            "guestSubjects",
            localStorage.getItem("deadlineRadarSubjects")
        );
    }

    subjects = JSON.parse(localStorage.getItem(storageKey)) || [];
}

function saveSubjects() {
    localStorage.setItem(
        getSubjectsStorageKey(),
        JSON.stringify(subjects)
    );
}
function renderSubjects() {
    subjectsGrid.innerHTML = "";

    const subjectDropdown = document.getElementById("task-subject");
    subjectDropdown.innerHTML = '<option value="">Select a subject</option>';

    subjects.forEach(function(subject) {
        const option = document.createElement("option");
        option.value = subject;
        option.textContent = subject;
        subjectDropdown.appendChild(option);
    });

    if (subjects.length === 0) {
        subjectsGrid.innerHTML = "<p>No subjects added yet.</p>";
        return;
    }

    subjects.forEach(function(subject) {
        const subjectTasks = Array.from(
            document.querySelectorAll("#task-list .stat-card")
        ).filter(function(task) {
            const details = task.querySelector("p").textContent.split(" | ");
            return details[0].trim().toLowerCase() === subject.toLowerCase();
        });

        const total = subjectTasks.length;

        const completed = subjectTasks.filter(function(task) {
            return task.querySelector("h3").textContent.includes("(Completed)");
        }).length;

        const pending = total - completed;
        const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

        const subjectCard = document.createElement("div");
        subjectCard.classList.add("subject-card");

        subjectCard.innerHTML = `
            <h3>${subject}</h3>
            <p>Total Tasks: ${total}</p>
            <p>Completed: ${completed}</p>
            <p>Pending: ${pending}</p>
            <p>${progress}% Completed</p>
            <div class="subject-progress-track">
                <div class="subject-progress-fill" style="width: ${progress}%"></div>
            </div>
        `;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
    showDeleteModal("Are you sure you want to delete " + subject + "?", function() {
        subjects = subjects.filter(function(item) {
            return item !== subject;
        });

        saveSubjects();
        renderSubjects();
    });
});

        subjectCard.appendChild(deleteButton);
        subjectsGrid.appendChild(subjectCard);
    });
}

addSubjectButton.addEventListener("click", function() {
    const subject = subjectNameInput.value.trim();

    if (subject === "") {
        alert("Please enter a subject name.");
        return;
    }

    if (subjects.some(item => item.toLowerCase() === subject.toLowerCase())) {
        alert("This subject already exists.");
        return;
    }

    subjects.push(subject);
    saveSubjects();
    renderSubjects();

    subjectNameInput.value = "";
});

loadSubjects();
renderSubjects();
    const menuToggle = document.getElementById("menu-toggle");

    const taskSearch = document.getElementById("task-search");
    const priorityFilter = document.getElementById("priority-filter");
    const categoryFilter = document.getElementById("category-filter");
    const taskSort = document.getElementById("task-sort");
    function filterTasks() {
    const searchTerm = taskSearch.value.toLowerCase();
    const selectedPriority = priorityFilter.value;
    const selectedCategory = categoryFilter.value.toLowerCase();

    document.querySelectorAll("#task-list .stat-card").forEach(task => {
        const details = task.querySelector("p").textContent.split(" | ");

        const priority = details[2].toLowerCase();
        const category = (details[3] || "Assignment").toLowerCase();

        const matchesSearch = task.textContent.toLowerCase().includes(searchTerm);
        const matchesPriority = selectedPriority === "all" || priority === selectedPriority;
        const matchesCategory = selectedCategory === "all" || category === selectedCategory;

        task.hidden = !(matchesSearch && matchesPriority && matchesCategory);
    });
}
    taskSearch.addEventListener("input", filterTasks);
    priorityFilter.addEventListener("change", filterTasks);
    categoryFilter.addEventListener("change", filterTasks);

 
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
    });

    taskCards.forEach(task => taskList.appendChild(task));
});

const clearFilters = document.getElementById("clear-filters");

clearFilters.addEventListener("click", function () {
    taskSearch.value = "";
    priorityFilter.value = "all";
    categoryFilter.value = "all";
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


 
taskList.addEventListener("click", async function (event) {
    const taskCard = event.target.closest(".stat-card");
    if (!taskCard) return;

    const taskId = taskCard.dataset.taskId;

    if (event.target.textContent === "Delete") {
        showDeleteModal(
            "Are you sure you want to delete this task? This action cannot be undone.",
            async function () {
                if (storageMode === "account" && currentUser) {
                    const { error } = await supabaseClient
                        .from("tasks")
                        .delete()
                        .eq("id", taskId)
                        .eq("user_id", currentUser.id);

                    if (error) {
                        alert("Could not delete task: " + error.message);
                        return;
                    }
                }

                taskCard.remove();

                if (!taskList.querySelector(".stat-card")) {
                    taskList.innerHTML =
                        '<p class="empty-message">No tasks yet. Add your first task!</p>';
                }

                saveTasks();
                updateStats();
                renderCalendar();
            }
        );
    }

    if (event.target.textContent === "Edit") {
        editingTask = taskCard;

        document.getElementById("task-title").value =
            taskCard.querySelector("h3").textContent.replace(" (Completed)", "");

        const details = taskCard.querySelector("p").textContent.split(" | ");

        document.getElementById("task-subject").value = details[0];
        document.getElementById("task-deadline").value = details[1];
        document.getElementById("task-priority").value = details[2];
        document.getElementById("task-category").value = details[3] || "Assignment";

        taskForm.hidden = false;
    }

    if (event.target.textContent === "Mark Completed") {
        if (storageMode === "account" && currentUser) {
            const { error } = await supabaseClient
                .from("tasks")
                .update({ completed: true })
                .eq("id", taskId)
                .eq("user_id", currentUser.id);

            if (error) {
                alert("Could not complete task: " + error.message);
                return;
            }
        }

        const taskTitle = taskCard.querySelector("h3");
        taskTitle.textContent += " (Completed)";
        event.target.textContent = "Completed";
        event.target.disabled = true;

        saveTasks();
        updateStats();
        renderCalendar();
    }
});
 

    function getTasksStorageKey() {
    if (storageMode === "account" && currentUser) {
        return "accountTasks_" + currentUser.id;
    }

    return "guestTasks";
}

function saveTasks() {
    if (storageMode === "guest" || !currentUser) {
        localStorage.setItem(getTasksStorageKey(), taskList.innerHTML);
    }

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

async function loadTasks() {
    if (storageMode === "account" && currentUser) {
        const { data, error } = await supabaseClient
            .from("tasks")
            .select("*")
            .eq("user_id", currentUser.id)
            .order("deadline", { ascending: true });

        if (error) {
            console.error("Error loading account tasks:", error.message);
            alert("Could not load your tasks.");
            return;
        }

        taskList.innerHTML = "";

        data.forEach(task => {
            const priority = (task.priority || "low").toLowerCase();
            const category = task.category || "Assignment";

            const taskCard = document.createElement("div");
            taskCard.dataset.taskId = task.id;
            taskCard.classList.add("stat-card", "priority-" + priority);

            const title = document.createElement("h3");
            title.textContent = task.title + (task.completed ? " (Completed)" : "");

            const details = document.createElement("p");
            details.textContent =
                `${task.subject || ""} | ${task.deadline || ""} | ${task.priority || "low"} | ${category}`;

            const categoryBadge = document.createElement("span");
            categoryBadge.classList.add("category-badge");
            categoryBadge.textContent = category;

            const priorityBadge = document.createElement("span");
            priorityBadge.classList.add(
                "priority-badge",
                "priority-badge-" + priority
            );
            priorityBadge.textContent = task.priority || "low";

            const completeButton = document.createElement("button");
            completeButton.textContent = task.completed ? "Completed" : "Mark Completed";
            completeButton.disabled = task.completed;

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            taskCard.append(
                title,
                details,
                categoryBadge,
                priorityBadge,
                completeButton,
                editButton,
                deleteButton
            );

            taskList.appendChild(taskCard);
        });

        if (data.length === 0) {
            taskList.innerHTML =
                '<p class="empty-message">No tasks yet. Add your first task!</p>';
        }

        return;
    }

    const savedTasks = localStorage.getItem(getTasksStorageKey());

    if (savedTasks) {
        taskList.innerHTML = savedTasks;
        sortTasks();
    } else {
        taskList.innerHTML =
            '<p class="empty-message">No tasks yet. Add your first task!</p>';
    }
}

   

   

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

        const deadline = details.textContent.split(" | ")[1];
        const isCompleted = title.textContent.includes("(Completed)");

        if (isCompleted) {
            completed++;
            taskCard.classList.remove("overdue-task");

            const badge = taskCard.querySelector(".overdue-badge");
            if (badge) badge.remove();

            return;
        }

        const isOverdue = deadline < currentDate;

        taskCard.classList.toggle("overdue-task", isOverdue);

        let overdueBadge = taskCard.querySelector(".overdue-badge");

        if (isOverdue) {
            overdue++;

            if (!overdueBadge) {
                overdueBadge = document.createElement("span");
                overdueBadge.classList.add("overdue-badge");
                taskCard.appendChild(overdueBadge);
            }

            overdueBadge.textContent = "OVERDUE";
        } else {
            if (overdueBadge) overdueBadge.remove();

            if (deadline === currentDate) {
                today++;
            } else if (deadline > currentDate) {
                upcoming++;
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

    document.getElementById("analytics-total").textContent = totalTasks;
    document.getElementById("analytics-completion").textContent = progress + "%";
    document.getElementById("analytics-overdue").textContent = overdue;
    document.getElementById("analytics-pending").textContent = totalTasks - completed;

    renderSubjects();
}


    updateStats();


    



    
saveTaskButton.addEventListener("click", async function () {
    const title = document.getElementById("task-title").value.trim();
    const subject = document.getElementById("task-subject").value.trim();
    const deadline = document.getElementById("task-deadline").value;
    const priority = document.getElementById("task-priority").value;
    const category = document.getElementById("task-category").value;

    if (!title || !subject || !deadline) {
        alert("Please fill in all task fields!");
        return;
    }

    const taskData = {
        title,
        subject,
        deadline,
        priority,
        category
    };

    // Save account task changes to Supabase
    if (storageMode === "account" && currentUser) {
        saveTaskButton.disabled = true;

        try {
            if (editingTask) {
                const taskId = editingTask.dataset.taskId;

                const { error } = await supabaseClient
                    .from("tasks")
                    .update(taskData)
                    .eq("id", taskId)
                    .eq("user_id", currentUser.id);

                if (error) throw error;

            } else {
                const { data, error } = await supabaseClient
                    .from("tasks")
                    .insert({
                        ...taskData,
                        user_id: currentUser.id,
                        completed: false
                    })
                    .select()
                    .single();

                if (error) throw error;

                taskData.id = data.id;
            }
        } catch (error) {
            alert("Could not save task: " + error.message);
            return;
        } finally {
            saveTaskButton.disabled = false;
        }
    }

    if (editingTask) {
const wasCompleted =
    editingTask.querySelector("h3").textContent.includes("(Completed)");

editingTask.querySelector("h3").textContent =
    title + (wasCompleted ? " (Completed)" : "");        editingTask.querySelector("p").textContent =
            `${subject} | ${deadline} | ${priority} | ${category}`;

        editingTask.classList.remove(
            "priority-high", "priority-medium", "priority-low"
        );
        editingTask.classList.add("priority-" + priority.toLowerCase());

        let categoryBadge = editingTask.querySelector(".category-badge");
        if (!categoryBadge) {
            categoryBadge = document.createElement("span");
            categoryBadge.classList.add("category-badge");
            editingTask.appendChild(categoryBadge);
        }
        categoryBadge.textContent = category;

        let priorityBadge = editingTask.querySelector(".priority-badge");
        if (!priorityBadge) {
            priorityBadge = document.createElement("span");
            priorityBadge.classList.add("priority-badge");
            editingTask.appendChild(priorityBadge);
        }

        priorityBadge.textContent = priority;
        priorityBadge.classList.remove(
            "priority-badge-high",
            "priority-badge-medium",
            "priority-badge-low"
        );
        priorityBadge.classList.add("priority-badge-" + priority.toLowerCase());

        editingTask = null;

    } else {
        const emptyMessage = taskList.querySelector(".empty-message");
        if (emptyMessage) emptyMessage.remove();

        const taskCard = document.createElement("div");
        taskCard.classList.add("stat-card", "priority-" + priority.toLowerCase());

        if (taskData.id) {
            taskCard.dataset.taskId = taskData.id;
        }

        const taskTitle = document.createElement("h3");
        taskTitle.textContent = title;

        const taskDetails = document.createElement("p");
        taskDetails.textContent =
            `${subject} | ${deadline} | ${priority} | ${category}`;

        const categoryBadge = document.createElement("span");
        categoryBadge.classList.add("category-badge");
        categoryBadge.textContent = category;

        const priorityBadge = document.createElement("span");
        priorityBadge.classList.add(
            "priority-badge",
            "priority-badge-" + priority.toLowerCase()
        );
        priorityBadge.textContent = priority;

        const completeButton = document.createElement("button");
        completeButton.textContent = "Mark Completed";

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        taskCard.append(
            taskTitle,
            taskDetails,
            categoryBadge,
            priorityBadge,
            completeButton,
            editButton,
            deleteButton
        );

        taskList.appendChild(taskCard);
    }

    sortTasks();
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
