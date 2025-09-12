const myToDoList = [];

function addTask() {
    const title = document.getElementById('taskTitle').value.trim();
    const description = document.getElementById('taskDescription').value.trim();
    const dueDate = document.getElementById('taskDueDate').value;
    const priority = document.getElementById('taskPriority').value;

    if (title) {
        const task = {
            title,
            description,
            dueDate,
            priority
        };
        myToDoList.push(task);

        document.getElementById('taskTitle').value = '';
        document.getElementById('taskDescription').value = '';
        document.getElementById('taskDueDate').value = '';
        document.getElementById('taskPriority').value = 'Medium';

        renderTasks();
    } else {
        alert("Please enter a task title!");
    }
}

function renderTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';

    myToDoList.forEach((task, index) => {
        const li = document.createElement('li');
        li.classList.add('task-card', task.priority.toLowerCase());

        li.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.description || "No description"}</p>
            <p><strong>Due:</strong> ${task.dueDate || "No date"}</p>
            <p><strong>Priority:</strong> ${task.priority}</p>
        `;

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.onclick = () => {
            myToDoList.splice(index, 1);
            renderTasks();
        };

        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });
}

document.getElementById('addTaskButton').onclick = addTask;
