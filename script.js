let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks(filter = "all") {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    if (
      (filter === "completed" && !task.completed) ||
      (filter === "pending" && task.completed)
    )
      return;

    const li = document.createElement("li");

    li.innerHTML = `
<span class="${task.completed ? "completed" : ""}"
onclick="toggleTask(${index})">
${task.name}
</span>

<button onclick="deleteTask(${index})">Delete</button>
`;

    taskList.appendChild(li);
  });
}

function addTask() {
  const input = document.getElementById("taskInput");

  if (input.value === "") return;

  tasks.push({
    name: input.value,
    completed: false,
  });

  saveTasks();
  displayTasks();
  input.value = "";
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  displayTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  displayTasks();
}

function filterTasks(type) {
  displayTasks(type);
}

function searchTask() {
  let search = document.getElementById("searchBox").value.toLowerCase();

  let items = document.querySelectorAll("#taskList li");

  items.forEach((item) => {
    item.style.display = item.innerText.toLowerCase().includes(search)
      ? "flex"
      : "none";
  });
}

displayTasks();
