var tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function showTasks() {
    var list = document.getElementById("taskList");
    list.innerHTML = "";
    for (var i = 0; i < tasks.length; i++) {
        var task = tasks[i];
        if (!task)
            continue;
        var li = document.createElement("li");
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
function addTask() {
    var input = document.getElementById("taskInput");
    if (input.value === "") {
        alert("you need to enter something");
        return;
    }
    var newTask = {
        text: input.value,
        done: false,
    };
    tasks.push(newTask);
    input.value = "";
    save();
    showTasks();
}
function finishTask(i) {
    if (!tasks[i])
        return;
    tasks[i].done = true;
    save();
    showTasks();
}
function deleteTask(i) {
    if (!tasks[i])
        return;
    tasks.splice(i, 1);
    save();
    showTasks();
}
showTasks();
