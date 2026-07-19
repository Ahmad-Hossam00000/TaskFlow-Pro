// ==========================
// ELEMENTS
// ==========================

const input = document.querySelector(".input");
const addBtn = document.querySelector(".add");

const tasksContainer = document.querySelector(".tasks-container");

const searchInput = document.querySelector(".search");

const filterButtons = document.querySelectorAll(".filter");

const themeBtn = document.querySelector(".theme-btn");

const totalTasks = document.getElementById("allTasks");
const completedTasks = document.getElementById("completed");
const pendingTasks = document.getElementById("pending");
const importantTasks = document.getElementById("important");

const deleteAllBtn = document.querySelector(".delete-all");
const clearCompletedBtn = document.querySelector(".clear-completed");

const emptyState = document.querySelector(".empty-state");

const prioritySelect =
document.querySelector(".priority-select");


const progressText =
document.getElementById("progressText");


const progressBar =
document.getElementById("progressBar");

const toastContainer =
document.querySelector(".toast-container");

const editModal =
document.querySelector(".edit-modal");


const editInput =
document.querySelector(".edit-input");


const saveEdit =
document.querySelector(".save-edit");


const cancelEdit =
document.querySelector(".cancel-edit");


let editingTask = null;

// ==========================
// VARIABLES
// ==========================

let tasks = [];

let currentFilter = "all";

let searchValue = "";


// ==========================
// LOAD TASKS
// ==========================

if(localStorage.getItem("tasks")){

    tasks = JSON.parse(
        localStorage.getItem("tasks")
    );

}


// Load Theme

if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark");

}



// ==========================
// SAVE TASKS
// ==========================

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}



// ==========================
// CREATE TASK
// ==========================

function createTask(title){

    return {

        id: Date.now(),

        title: title,

        completed:false,

        important:false,

        priority:prioritySelect.value,

        date:new Date().toLocaleDateString()

    };

}



// ==========================
// ADD TASK
// ==========================

addBtn.onclick = function(){


    let value = input.value.trim();


    if(value === "") return;



    tasks.push(
        createTask(value)
    );



    saveTasks();


    renderTasks();

    showToast(
    "Task Added Successfully ✅",
    "success"
);



    input.value = "";

    input.focus();


};



// ==========================
// ENTER TO ADD
// ==========================

input.addEventListener(
"keydown",
function(e){


    if(e.key === "Enter"){

        addBtn.click();

    }


});



// ==========================
// RENDER TASKS
// ==========================

function renderTasks(){


    tasksContainer.innerHTML = "";



    let completed = tasks.filter(
        task => task.completed
    ).length;
    let progress = 0;


if(tasks.length > 0){

    progress =
    Math.round(
        (completed / tasks.length) * 100
    );

}


progressText.textContent =
progress + "%";


progressBar.style.width =
progress + "%";



    let important = tasks.filter(
        task => task.important
    ).length;



    let filteredTasks = tasks.filter(task=>{


        let filterMatch = true;



        if(currentFilter === "active"){

            filterMatch = !task.completed;

        }



        if(currentFilter === "completed"){

            filterMatch = task.completed;

        }



        if(currentFilter === "important"){

            filterMatch = task.important;

        }



        let searchMatch =
        task.title
        .toLowerCase()
        .includes(searchValue);



        return filterMatch && searchMatch;


    });




    filteredTasks.forEach(task=>{


        let taskDiv = document.createElement("div");


        taskDiv.className = "task";

        taskDiv.draggable = true;


        if(task.completed){

            taskDiv.classList.add("completed");

        }



        taskDiv.innerHTML = `


        <div class="task-left">


            <div class="check ${task.completed ? "active":""}">

                <i class="fa-solid fa-check"></i>

            </div>



            <div class="task-content">


                <h3 class="task-title">

                    ${task.title}

                </h3>



                <span class="task-date">

                    ${task.date}

                </span>


            </div>


        </div>



        <div class="task-actions">


            <button class="icon-btn star-btn">

                <i class="fa-solid ${
                    task.important 
                    ? "fa-star"
                    : "fa-regular fa-star"
                }"></i>

            </button>



            <button class="icon-btn edit-btn">

                <i class="fa-solid fa-pen"></i>

            </button>



            <button class="icon-btn delete-btn">

                <i class="fa-solid fa-trash"></i>

            </button>


        </div>


        `;



        tasksContainer.appendChild(taskDiv);

        // ==========================
        // DRAG & DROP
        // ==========================

        taskDiv.addEventListener(
        "dragstart",
        function(){

            taskDiv.classList.add("dragging");

        });


        taskDiv.addEventListener(
        "dragend",
        function(){

            taskDiv.classList.remove("dragging");

            updateTaskOrder();

        });

        // COMPLETE TASK

        taskDiv.querySelector(".check").onclick = function(){

            task.completed = !task.completed;

            showToast(
            task.completed 
            ?
            "Task Completed 🎉"
            :
            "Task Reopened",
            "success"
            );

            saveTasks();

            renderTasks();

        };



        // IMPORTANT TASK

        taskDiv.querySelector(".star-btn").onclick = function(){

            task.important = !task.important;

            showToast(
            task.important
            ?
            "Marked Important ⭐"
            :
            "Removed From Important",
            "info"
            );

            saveTasks();

            renderTasks();

        };



        // DELETE TASK

        taskDiv.querySelector(".delete-btn").onclick = function(){

            showToast(
            "Task Deleted 🗑️",
            "delete"
            );


            tasks = tasks.filter(
                t => t.id !== task.id
            );


            saveTasks();

            renderTasks();


        };



        // EDIT TASK

        taskDiv.querySelector(".edit-btn").onclick = function(){


            taskDiv.querySelector(".edit-btn").onclick = function(){


                editingTask = task;


                editInput.value = task.title;


                editModal.classList.add("show");


                editInput.focus();


            };


            if(
                newTitle &&
                newTitle.trim() !== ""
            ){

                task.title = newTitle.trim();

                saveTasks();
                saveEdit.onclick = function(){


    if(
        editInput.value.trim() !== ""
    ){


        editingTask.title =
        editInput.value.trim();


        saveTasks();


        renderTasks();


        showToast(
        "Task Updated ✨",
        "success"
        );


    }


    editModal.classList.remove("show");


};

cancelEdit.onclick=function(){

    editModal.classList.remove("show");

};

                renderTasks();

            }


        };



    });



    // UPDATE DASHBOARD NUMBERS

    totalTasks.textContent = tasks.length;

    completedTasks.textContent = completed;

    pendingTasks.textContent =
    tasks.length - completed;

    importantTasks.textContent = important;



    // EMPTY STATE

    if(tasks.length === 0){

        emptyState.style.display = "block";

    }
    else{

        emptyState.style.display = "none";

    }


}



// ==========================
// SEARCH
// ==========================

searchInput.addEventListener(
"input",
function(){


    searchValue =
    this.value
    .toLowerCase()
    .trim();


    renderTasks();


});



// ==========================
// FILTER BUTTONS
// ==========================

filterButtons.forEach(button=>{


    button.onclick = function(){


        filterButtons.forEach(btn=>{

            btn.classList.remove("active");

        });



        this.classList.add("active");



        currentFilter =
        this.textContent
        .trim()
        .toLowerCase();



        renderTasks();


    };


});



// ==========================
// DELETE ALL
// ==========================

deleteAllBtn.onclick = function(){


    if(tasks.length === 0) return;



    let confirmDelete = confirm(
        "Are you sure you want to delete all tasks?"
    );



    if(confirmDelete){


        tasks = [];


        saveTasks();


        renderTasks();


    }


};



// ==========================
// CLEAR COMPLETED
// ==========================

clearCompletedBtn.onclick = function(){


    tasks = tasks.filter(
        task => !task.completed
    );



    saveTasks();


    renderTasks();


};



// ==========================
// DARK MODE
// ==========================

themeBtn.onclick = function(){


    document.body.classList.toggle("dark");



    if(
        document.body.classList.contains("dark")
    ){

        localStorage.setItem(
            "theme",
            "dark"
        );

    }
    else{

        localStorage.setItem(
            "theme",
            "light"
        );

    }


};



// ==========================
// START APP
// ==========================

renderTasks();

// ==========================
// TASK SORTING
// ==========================

tasksContainer.addEventListener(
"dragover",
function(e){

    e.preventDefault();


    const dragging =
    document.querySelector(".dragging");


    const afterElement =
    getDragAfterElement(
        tasksContainer,
        e.clientY
    );


    if(afterElement == null){

        tasksContainer.appendChild(
            dragging
        );

    }
    else{

        tasksContainer.insertBefore(
            dragging,
            afterElement
        );

    }


});


function getDragAfterElement(container,y){


    const elements =
    [
        ...container.querySelectorAll(
            ".task:not(.dragging)"
        )
    ];


    return elements.reduce(
    (closest,child)=>{


        const box =
        child.getBoundingClientRect();


        const offset =
        y - box.top - box.height / 2;



        if(
            offset < 0 &&
            offset > closest.offset
        ){

            return {
                offset:offset,
                element:child
            };

        }
        else{

            return closest;

        }


    },
    {
        offset:Number.NEGATIVE_INFINITY
    }
    ).element;


}



function updateTaskOrder(){


    const taskElements =
    document.querySelectorAll(".task");


    let newOrder = [];


    taskElements.forEach(element=>{


        let title =
        element
        .querySelector(".task-title")
        .textContent;



        let task =
        tasks.find(
        t=>t.title===title
        );


        if(task){

            newOrder.push(task);

        }


    });



    tasks = newOrder;


    saveTasks();


}

// ==========================
// TOAST FUNCTION
// ==========================

function showToast(message,type="info"){


    let toast =
    document.createElement("div");


    toast.className =
    `toast ${type}`;


    toast.innerHTML = `

    <i class="fa-solid fa-bell"></i>

    <span>${message}</span>

    `;


    toastContainer.appendChild(toast);



    setTimeout(()=>{


        toast.classList.add("hide");


        setTimeout(()=>{

            toast.remove();

        },400);



    },2500);


}

saveEdit.onclick = function(){
    alert("SAVE WORKS");
};


cancelEdit.onclick = function(){
    alert("CANCEL WORKS");
};