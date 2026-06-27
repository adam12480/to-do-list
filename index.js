function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") {
        alert("Vazifa kiriting!");
        return;
    }

    let li = document.createElement("li");
    let span = document.createElement("span");
    span.className = "task";
    span.textContent = task;

    let button = document.createElement("button");
    button.textContent = "O'chirish";

    button.onclick = function () {
        li.remove();
    };

    li.appendChild(span);
    li.appendChild(button);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}