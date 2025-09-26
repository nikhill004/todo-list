// to remove chances of failure
document.addEventListener('DOMContentLoaded', () => { 

    //getElementByClassName("add-btn") returns an HTMLCollection, not a single element

    const todoInput = document.querySelector(".add-task");  //input box
    const addBtn = document.querySelector(".add-btn");
    const todoList = document.querySelector(".pending-tasks")  // unordered list 

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    tasks.forEach((task) => renderTask(task));   

    addBtn.addEventListener('click', () => {
        const task = todoInput.value.trim()
        if (task === "") return;

        const newTask = {
            id: Date.now(),
            text: task,
            completed: false
        }
        tasks.push(newTask);
        saveTask();
        renderTask(newTask);
        task.value = "" //clear input
        console.log(tasks)
    })

    // Handling local storage

    function saveTask() {
        localStorage.setItem('tasks', JSON.stringify(tasks))
    }


    function renderTask(task) {  // task-->object    tasks-->array of tasks(iterate to get task)
        console.log(task)
        
        const li=document.createElement("li");
        li.setAttribute("data-id",task.id);

        li.innerHTML=`
        <span> ${task.text} </span>
        <button> Delete </button>
        `;

        
        li.addEventListener('click', (e) => {
            // Agar button pe click hua hai, to kuch mat karo
            // target batata hai exactly kis element pe user ne click kiya
            if (e.target.tagName === 'BUTTON') return;

            // Warna (matlab text ya li pe click hua) to kaam karo
            task.completed = !task.completed;
            li.classList.toggle('completed');
            saveTask();
        });


        li.querySelector("button").addEventListener("click",(e)=>{
            e.stopPropagation(); // prevent event bubbling
            tasks=tasks.filter(t=>t.id !== task.id)  //if true it passes
            li.remove();
            saveTask();
        })

        todoList.appendChild(li);  //adding to DOM
    }
})