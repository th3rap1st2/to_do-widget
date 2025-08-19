// const makes a variable

const today = new Date(); // gets today's date and time
const dayName = today.toLocaleDateString("en-US", {weekday: "long"});  // formats it
const dayNumber = today.getDate(); // gets the number day 
const monthName = today.toLocaleDateString("en-US", {month: "long"}); // gets the month

document.getElementById("dayName").textContent = dayName;
document.getElementById("dayNumber").textContent = dayNumber;
document.getElementById("monthName").textContent = monthName;
// puts all of the above information into HTML
// document.getElementById() is used to return an element w/ specified value 
// used to read or edit an HTML element and the ID should be unique

// this section shows today's date 

addBtn.addEventListener("click", (e) => {
    e.preventDefault(); // stops page from refreshing

    const taskText = newTask.value.trim();  // takes what you types in input box
    if (taskText !== "") {
        const task = document.createElement("div"); // creates empty <div>
        task.className = "task";  // gives <div> a CSS class so it's styled
    }
});
// addEventListener() method attaches event handler to document

// this section creates a new task when you click add task

const checkbox = document.createElement("input");  // creates an element node
checkbox.type = "checkbox";
checkbox.addEventListener("change", updateProgress)

const textSpan = document.createElement("span");
textSpan.textContent = taskText;
textSpan.class = "taskText";

const removeBtn = document.createElement("button");
const removeIcon = document.createElement("img");
removeBtn.appendChild(removeIcon);  // puts checkbox, text, and button into new <div class="task">

removeBtn.addEventListener("click", () => {
    task.remove();  // clears input box
    updateProgress();  // refreshes progress bar
});


function updateProgress() {
    const checkboxes = document.querySelectorAll('.task input[type="checkbox');
    const checked = Array.from(checkboxes).filter(cb => cb.checked).length;
    const total = checkboxes.length;

    const progressPercent = total === 0 ? 0 : (checked / total) * 100;
    document.querySelector(`.progress-fill').style.width = '${progressPercent}%`);
    
    const label = document.getElementById("progress-label");
    label.textContent = `${checked} / ${total} tasks done`;
}

