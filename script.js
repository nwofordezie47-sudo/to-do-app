 var todolist = [];

        function addTodo() {
            var todovalue = todoinput.value.trim();
            if (todovalue === "") {
                alert("Please enter a task!");
                return;
            }
            todolist.push(todovalue);
            todoinput.value = "";
            displayalltodo();
        }

        todoinput.addEventListener("keypress", function(event) {
            if (event.key === "Enter") {
                addTodo();
            }
        });

        function displayalltodo() {
            if (todolist.length === 0) {
                todoOutput.innerHTML = '<div class="empty-state">No tasks yet. Add one above!</div>';
                return;
            }

            todoOutput.innerHTML = "";
            for (i = 0; i < todolist.length; i++) {
                todoOutput.innerHTML += `
                    <div class="todo-item">
                        <div class="todo-content">
                            <span class="todo-number">${i + 1}.</span>
                            <span class="todo-text">${todolist[i]}</span>
                        </div>
                        <div class="todo-actions">
                            <button class="edit-btn" onclick="editTodo(${i})">Edit</button>
                            <button class="delete-btn" onclick="deleteTodo(${i})">Delete</button>
                        </div>
                    </div>
                `;
            }
        }

        function editTodo(index) {
            var currentTask = todolist[index];
            var newTask = prompt("Edit your task:", currentTask);
            
            if (newTask !== null && newTask.trim() !== "") {
                todolist[index] = newTask.trim();
                displayalltodo();
            }
        }

        function deleteTodo(index) {
            if (confirm("Are you sure you want to delete this task?")) {
                todolist.splice(index, 1);
                displayalltodo();
            }
        }