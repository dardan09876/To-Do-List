const myToDoList = [];

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const task = taskInput.value.trim();
  if (task) {
    myToDoList.push(task);
    taskInput.value = "";
    renderTasks();
  }
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";
  myToDoList.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.onclick = () => {
      myToDoList.splice(index, 1);
      renderTasks();
    };

    li.appendChild(deleteButton);
    taskList.appendChild(li);
  });
}

document.getElementById("addTaskButton").onclick = addTask;
document.getElementById("taskInput").onkeypress = function (event) {
  if (event.key === "Enter") {
    addTask();
  }
};

// Initial render
renderTasks();
