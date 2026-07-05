const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const errorMsg = document.getElementById("errorMsg");
const remainingCount = document.getElementById("remainingCount");
const clearBtn = document.getElementById("clearBtn");
const allDoneMsg = document.getElementById("allDoneMsg");
// Array to store tasks
let tasks = [];

addBtn.addEventListener("click", function () {

    let text = taskInput.value.trim();

    // Check if input is empty
    if (text === "") {
        errorMsg.textContent = "Please type a task first";
        return;
    }

    // Clear error message
    errorMsg.textContent = "";

    // Create task object
    let task = {
        text: text,
        done: false
    };

    tasks.push(task);

    taskInput.value = "";

    displayTasks();
});

// Display Tasks
function displayTasks() {
    taskList.innerHTML = "";
    for (let i = 0; i < tasks.length; i++) {
        let li = document.createElement("li");
        li.classList.add("task-item");
        if (tasks[i].done) {
            li.classList.add("done");
        }
        let span = document.createElement("span");
        span.classList.add("task-text");
        span.textContent = tasks[i].text;

        // Done button
        let doneBtn = document.createElement("button");
        doneBtn.textContent = "Done";
        doneBtn.classList.add("done-btn");

        // Delete button
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");

        doneBtn.addEventListener("click", function () {

            tasks[i].done = !tasks[i].done;

            displayTasks();
        });
        deleteBtn.addEventListener("click", function () {
            tasks.splice(i, 1);
            displayTasks();
        });

        // Add everything to list item
        li.appendChild(span);
        li.appendChild(doneBtn);
        li.appendChild(deleteBtn);

        // Add list item to page
        taskList.appendChild(li);
    }

    // Update counter
    updateCounter();

    // Show celebration message
    showAllDone();
}


// Update Counter
function updateCounter() {

    let count = 0;

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].done === false) {
            count++;
        }
    }

    remainingCount.textContent = count;
}

// Clear All Tasks

clearBtn.addEventListener("click", function () {

    tasks = [];

    displayTasks();
});

// Background Color Picker
const colors = document.querySelectorAll(".color-circle");

for (let i = 0; i < colors.length; i++) {

    colors[i].addEventListener("click", function () {

        // Change background color
        document.body.style.backgroundColor = colors[i].dataset.color;

        // Remove active class
        for (let j = 0; j < colors.length; j++) {
            colors[j].classList.remove("active");
        }

        // Add active class
        colors[i].classList.add("active");
    });
}

// All Done Message
function showAllDone() {

    if (tasks.length > 0) {

        let finished = true;

        for (let i = 0; i < tasks.length; i++) {

            if (tasks[i].done === false) {
                finished = false;
            }
        }

        if (finished) {
            allDoneMsg.classList.add("visible");
        } else {
            allDoneMsg.classList.remove("visible");
        }

    } else {
        allDoneMsg.classList.remove("visible");
    }
}