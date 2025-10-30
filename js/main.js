// DOM Element

const todoForm = document.querySelector('#todo-form')
const mainInput = document.querySelector('#todo-form input')

const todoList = document.querySelector('.todos')

const remainingTask = document.querySelector('#remaining-tasks')
const completedTasks = document.querySelector('#completed-tasks')
const totalTask = document.querySelector('#total-tasks')

let tasks = JSON.parse(localStorage.getItem('tasks')) || []

if (localStorage.getItem('tasks')) {
    tasks.map((task) => {
        createTask(task);
    })
}

// Add Task From Form And Add All Tasks To Local Storage
todoForm.addEventListener('submit' , (e) => {
    e.preventDefault();
    
    const inputValue = mainInput.value;

    if (inputValue === ''){
        return;
    }

    const task = {
        id: new Date().getTime(),
        name: inputValue,
        isCompleted: false
    }
    
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));

    createTask(task);
    todoForm.reset();
    mainInput.focus();
});

// Remove Task
todoList.addEventListener ('click', (e) => {
    if (e.target.closest('.remove-task')) {
        const taskId = e.target.closest('li').id;

        removeTask(taskId);
    }
});

// Update Task 
todoList.addEventListener ('input', (e)=> {
    const taskId = e.target.closest('li').id;

    updateTask(taskId, e.target);
})
// Hit Enter After Update 
todoList.addEventListener('keydown', (e) => {
    if (e.keyCode === 13) {
        e.preventDefault();
        e.target.blur();
    }
});

// Create Task Function
function createTask(task) {
    const taskElement = document.createElement('li');

    taskElement.setAttribute('id', task.id);

    if (task.isCompleted) {
        taskElement.classList.add('complete')
    }

    const taskMarkup = `
        <div>
            <input type="checkbox" name="tasks" id="${task.id}" ${task.isCompleted ? 'checked' : ''}>
            <span ${task.isCompleted ? '' : 'contenteditable'}>${task.name}</span>
        </div> 
        <button title="Remove the "${task.name}" task" class="remove-task"><i class="fa-solid fa-xmark"></i></button>
    `

    taskElement.innerHTML = taskMarkup;

    todoList.appendChild(taskElement);

    countTasks();
}

// Count Total Tasks 
function countTasks(){
    const completedTasksArray = tasks.filter ((task) => task.isCompleted === true)

    totalTask.textContent = tasks.length;
    completedTasks.textContent = completedTasksArray.length;
    remainingTask.textContent = tasks.length - completedTasksArray.length;
}; 

// Remove Task function
function removeTask(taskId){
    tasks = tasks.filter((task) => task.id !== parseInt(taskId));

    localStorage.setItem('tasks', JSON.stringify(tasks));

    document.getElementById(taskId).remove();

    countTasks();
}

// Update Task function
function updateTask(taskId, el) {
    const task = tasks.find((task) => task.id === parseInt(taskId));

    if(el.hasAttribute('contenteditable')) {
        task.name = el.textContent;
    }
    else {
        const span = el.nextElementSibling;
        const parent = el.closest('li');

        task.isCompleted = !task.isCompleted;
        
        if(task.isCompleted){
            span.removeAttribute('contenteditable');
            parent.classList.add('complete');
        }
        else{
            span.setAttribute('contenteditable', 'true');
            parent.classList.remove('complete');
        }
    }

    localStorage.setItem('tasks', JSON.stringify(tasks));
    countTasks();
}
