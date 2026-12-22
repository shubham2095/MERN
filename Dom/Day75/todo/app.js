// Get the elements we need from the page
const titleInput = document.getElementById("title");           // title box
const descriptionInput = document.getElementById("description"); // description box
const saveBtn = document.getElementById("saveBtn");            // save button
const taskList = document.getElementById("taskList");          // right-side list

// Run this code every time the Save Task button is clicked
saveBtn.addEventListener("click", () => {
    // Read the text and remove extra spaces from both ends
    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();

    // If both boxes are empty, do nothing
    if (!title && !description) return;

    // Create the card that holds one task
    const task = document.createElement("div");
    task.className = "task";

    // Create the title element (textContent keeps user text safe from HTML)
    const taskTitle = document.createElement("h3");
    taskTitle.className = "title";
    taskTitle.textContent = title;

    // Create the description element
    const taskDescription = document.createElement("p");
    taskDescription.textContent = description;

    // Create the checkbox on the left; ticking it marks the task as done
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.addEventListener("change", () => {
        task.classList.toggle("done", checkbox.checked);
    });

    // Create the X button on the right; clicking it removes the task
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete";
    deleteBtn.textContent = "✕";
    deleteBtn.addEventListener("click", () => {
        task.remove();
    });

    // Group the title and description so they sit together in the middle
    const taskText = document.createElement("div");
    taskText.className = "task-text";
    taskText.append(taskTitle, taskDescription);

    // Put the checkbox, text and X button inside the card
    task.append(checkbox, taskText, deleteBtn);

    // Add the card to the bottom of the task list on the right
    taskList.append(task);

    // Empty both boxes so the user can type a new task
    titleInput.value = "";
    descriptionInput.value = "";
});
