function addTask() {
    var taskInput = document.getElementById("taskInput");
    var taskText = taskInput.value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    var li = document.createElement("li");
    li.innerHTML = taskText + " <button onclick='removeTask(this)'>X</button>";

    document.getElementById("taskList").appendChild(li);
    taskInput.value = "";
}

function removeTask(button) {
    button.parentElement.remove();
}
