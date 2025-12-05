// Add Task Function
function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskList = document.getElementById("taskList");

    // If empty input, show alert
    if (taskInput.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    // Create list item
    let li = document.createElement("li");

    li.innerHTML = `
        ${taskInput.value}
        <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
    `;

    // Add task to list
    taskList.appendChild(li);

    // Clear input box
    taskInput.value = "";
}

// Delete Task Function
function deleteTask(button) {
    button.parentElement.remove();
}
