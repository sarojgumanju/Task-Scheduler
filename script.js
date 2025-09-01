const taskInput = document.getElementById("task");
const priorityInput = document.getElementById("priority");
const deadlineInput = document.getElementById("deadline");
const taskList = document.getElementById("task-list");
const addButton = document.getElementById("add-task");

addButton.addEventListener("click", () => {
  const task = taskInput.value;
  const priority = priorityInput.value;
  const deadline = deadlineInput.value;

  if (task.trim() === "" || deadline === "") {
    alert("Please select task and deadline for the task.");
    return; // don't add task if task or deadline is empty
  }

  const selectedDate = new Date(deadline);
  const currentDate = new Date();

  if (selectedDate <= currentDate) {
    alert("Please select an upcoming date.");
    return; // don't add task
  }

  const taskItem = document.createElement("div");
  taskItem.classList.add("task");
  taskItem.innerHTML = `<p>${task}</p>
    <p>priority: ${priority}</p>
    <p>deadline: ${deadline}</p>
    <button class="delete">Delete</button>
    `;

  taskList.appendChild(taskItem);

  taskInput.value = "";
  priorityInput.value = "";
  deadlineInput.value = "";

  const deleteBtn = taskItem.querySelector(".delete");
  deleteBtn.addEventListener("click", () => {
    taskItem.remove();
  });
});
