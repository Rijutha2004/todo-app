const taskInput =
document.getElementById("taskInput");

const addBtn =
document.getElementById("addBtn");

const taskList =
document.getElementById("taskList");
let tasks = [];
function addTask(){

    const taskText =
    taskInput.value.trim();

    if(taskText === "")
        return;

    const task = {

        text: taskText,

        completed:false
    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    taskInput.value = "";
}
addBtn.addEventListener(
"click",
addTask
);
function renderTasks(){

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        const li =
        document.createElement("li");

        if(task.completed){

            li.classList.add(
                "completed"
            );
        }

        li.innerHTML = `

            <span>${task.text}</span>

            <div>

                <button onclick="toggleTask(${index})">
                    ✓
                </button>

                <button
                class="delete-btn"
                onclick="deleteTask(${index})">

                    X

                </button>

            </div>
        `;

        taskList.appendChild(li);

    });

}
function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    renderTasks();
}
function toggleTask(index){

    tasks[index].completed =
    !tasks[index].completed;

    saveTasks();

    renderTasks();
}
function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}
function loadTasks(){

    const savedTasks =

    localStorage.getItem(
        "tasks"
    );

    if(savedTasks){

        tasks =
        JSON.parse(savedTasks);

        renderTasks();
    }

}
Study JavaScript
loadTasks();
