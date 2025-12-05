document.getElementById("taskForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let taskInput = document.getElementById("taskInput");
    let taskList = document.getElementById("taskList");

    if (taskInput.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    // Create List Item
    let li = document.createElement("li");

    let taskText = document.createElement("span");
    taskText.textContent = taskInput.value;

    // Edit & Delete buttons
    let btnBox = document.createElement("div");
    btnBox.classList.add("action-btns");

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.style.background = "#ff9800";
    editBtn.onclick = function () {
        let newText = prompt("Edit your task:", taskText.textContent);
        if (newText !== null && newText.trim() !== "") {
            taskText.textContent = newText;
        }
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.style.background = "#e53935";
    deleteBtn.onclick = function () {
        li.remove();
    };

    btnBox.appendChild(editBtn);
    btnBox.appendChild(deleteBtn);

    li.appendChild(taskText);
    li.appendChild(btnBox);

    taskList.appendChild(li);

    taskInput.value = "";
});
