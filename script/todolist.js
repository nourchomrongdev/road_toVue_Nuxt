
const todoInput = document.getElementById("todo-input");
const addTodoButton = document.getElementById("add-todo");
const todoList = document.getElementById("todo-list");
const fileStatus = document.getElementById("file-status");
const openFileButton = document.getElementById("open-file");

let todos = [];
let fileHandle = null;

async function openFile() {
    try {
        [fileHandle] = await window.showOpenFilePicker({
            types: [{
                description: "JSON Files",
                accept: {
                    "application/json": [".json"]
                }
            }],
            multiple: false
        });

        const file = await fileHandle.getFile();
        const content = await file.text();

        todos = JSON.parse(content);

        if (!Array.isArray(todos)) {
            throw new Error("Invalid JSON format");
        }

        fileStatus.textContent = `Connected: ${file.name}`;

        displayTodos();

    } catch (error) {
        if (error.name !== "AbortError") {
            console.error(error);
            fileStatus.textContent = "Failed to open JSON file";
        }
    }
}


async function saveTodos() {
    if (!fileHandle) return;

    try {
        const writable = await fileHandle.createWritable();

        await writable.write(JSON.stringify(todos, null, 4));

        await writable.close();

        fileStatus.textContent = "Saved successfully!";
    } catch (error) {
        console.error("Save failed:", error);
        fileStatus.textContent = "Failed to save file";
    }
}

// Display todos
function displayTodos() {
    todoList.innerHTML = "";

    todos.forEach((todo, index) => {
        const li = document.createElement("li");

        li.textContent = todo.text;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className =
            "ml-2 bg-red-500 text-white px-2 py-1 rounded";

        deleteButton.addEventListener("click", async () => {
            todos.splice(index, 1);

            await saveTodos();
            displayTodos();
        });

        li.appendChild(deleteButton);
        todoList.appendChild(li);
    });
}

// Add todo
addTodoButton.addEventListener("click", async () => {
    const text = todoInput.value.trim();

    if (!text) {
        alert("Please enter a todo!");
        return;
    }

    if (!fileHandle) {
        alert("Please select a JSON file first!");
        return;
    }

    todos.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    await saveTodos();

    todoInput.value = "";
    displayTodos();
});

// Select file manually
openFileButton.addEventListener("click", openFile);

// Automatically request file selection on page load
window.addEventListener("DOMContentLoaded", openFile);
