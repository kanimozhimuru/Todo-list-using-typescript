interface Task {
  text: string;
  done: boolean;
}
let tasks: Task[] = JSON.parse(localStorage.getItem("tasks") || "[]");

function save(): void {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function showTasks(): void {
  const list = document.getElementById("taskList") as HTMLUListElement;
  list.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];

    if (!task) continue;

    const li = document.createElement("li");

    if (task.done) {
      li.className = "completed";
    }

    li.innerHTML =
      task.text +
      " <button class='finish' onclick='finishTask(" + i + ")'>Finish</button>" +
      " <button class='delete' onclick='deleteTask(" + i + ")'>Delete</button>";

    list.appendChild(li);
  }
}

function addTask(): void {
  const input = document.getElementById("taskInput") as HTMLInputElement;

  if (input.value === "") {
    alert("you need to enter something");
    return;
  }

  const newTask: Task = {
    text: input.value,
    done: false,
  };

  tasks.push(newTask);

  input.value = "";
  save();
  showTasks();
}

function finishTask(i: number): void {
  if (!tasks[i]) return;

  tasks[i].done = true;
  save();
  showTasks();
}

function deleteTask(i: number): void {
  if (!tasks[i]) return;

  tasks.splice(i, 1);
  save();
  showTasks();
}

showTasks();