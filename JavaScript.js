
// Factory Pattern
function TaskFactory(description) {
  return {description: description,
    completed: false
  };
}

// Module Pattern
const TaskApp = (function () {
  const taskList = [];

  function render() {
    const ul = document.getElementById("taskList");
    ul.innerHTML = "";
    taskList.forEach((task, index) => {
      const li = document.createElement("li");
      li.textContent = task.description;
      ul.appendChild(li);
    });
  }

  return {
    addTask: function () {
      const input = document.getElementById("taskInput");
      if (input.value.trim() !== "") {
        const task = TaskFactory(input.value.trim());
        taskList.push(task);
        input.value = "";
        render();
      }
    }
  };
})();


