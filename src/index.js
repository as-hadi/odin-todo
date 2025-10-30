import './style.css';

const todoList = document.getElementById('todo-list')
const form = document.getElementById('todo-form')

const titleInput = document.getElementById('title')
const descInput = document.getElementById('description')
const dateInput = document.getElementById('dueDate')
const priorityInput = document.getElementById('priority')


const projectForm = document.getElementById('project-form');
const projectNameInput = document.getElementById('project-name');
const projectDetailInput = document.getElementById('project-detail');
const projectList = document.getElementById('project-list');
const projectContainer = document.getElementById('project-container');

const projects = [
  {
    name: "My Project",
    todos: []
  }
];

let currentProjectIndex = 0;

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const description = descInput.value.trim();
  const dueDate = dateInput.value;
  const priority = priorityInput.value;
  
  const newTodo = {
    title,
    description,
    dueDate,
    priority,
    done: false
  }

  projects[currentProjectIndex].todos.push(newTodo);
  saveTodos();
  renderTodo();
  form.reset();
})


function renderTodo() {
  todoList.innerHTML = "";

  if (projects.length === 0 || currentProjectIndex < 0) return

  projects[currentProjectIndex].todos.forEach((yu, index) => {
    const listTodo = document.createElement('div')
    listTodo.classList.add('todo-item')

    if (yu.done) listTodo.classList.add('done');

    listTodo.innerHTML = `
      <h2>${yu.title}</h2>
      <p>Description: ${yu.description}</p>
      <p>Due: ${yu.dueDate}</p>
      <p>Priority: ${yu.priority}</p>
      <button class="delete-btn" data-index="${index}">❌ Delete</button>
    `;

    todoList.appendChild(listTodo);
  })
}

todoList.addEventListener('click', (e) => {
  if (e.target.classList.contains('delete-btn')) {
    const index = e.target.getAttribute('data-index');
    projects[currentProjectIndex].todos.splice(index, 1);
    saveTodos();
    renderTodo();
    return;
  }

  const clickedList = e.target.closest('.todo-item');
  if (clickedList && !e.target.classList.contains('delete-btn')) {
    const idx = Array.from(todoList.children).indexOf(clickedList);
    projects[currentProjectIndex].todos[idx].done = !projects[currentProjectIndex].todos[idx].done;
    saveTodos();
    renderTodo();
  } 
})

function saveTodos() {
  localStorage.setItem('projects', JSON.stringify(projects));
}

function loadTodos() {
  const savedData = localStorage.getItem('projects');
  if (savedData) {
    const loadedProject = JSON.parse(savedData);
    projects.splice(0, projects.length, ...loadedProject);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  loadTodos();
  renderProjects();
  renderTodo();
})

projectForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const projectName = projectNameInput.value.trim();
  const projectDetail = projectDetailInput.value.trim();

  if (!projectName) return;

  const newProject = {
    name: projectName,
    detail: projectDetail,
    todos: [],
  }

  projects.push(newProject);
  saveTodos();
  renderProjects();
  projectForm.reset();
})

function renderProjects() {
  projectList.innerHTML = "";
  projectContainer.innerHTML = "";

  projects.forEach((proj, index) => {
    const projectBtn = document.createElement('button');
    projectBtn.textContent = proj.name;
    projectBtn.classList.add('project-btn');

    if (index === currentProjectIndex) {
      projectBtn.classList.add('project-active');
      const projName = document.createElement('h2');
      const projDetail = document.createElement('p');
      const delProj = document.createElement('button');
      const addTask = document.createElement('button')

      projName.textContent = proj.name;
      projDetail.textContent = proj.detail;
      delProj.textContent = '❌ Delete Project';
      addTask.textContent = '➕ Add Task';
      addTask.classList.add('open-task-form');
      
      delProj.addEventListener('click', () => {
        const confirmDel = confirm(`I wanna delete project "${proj.name}". Sure?`);
        if (!confirmDel) return;

        projects.splice(index, 1);
        if (currentProjectIndex >= projects.length) {
          currentProjectIndex = projects.length - 1
        }
        saveTodos();
        renderProjects();
        renderTodo();
      });

      const projectBox = document.createElement('div');
      projectBox.appendChild(projName);
      projectBox.appendChild(projDetail);
      projectBox.appendChild(addTask);
      projectBox.appendChild(delProj);

      projectList.appendChild(projectBtn);
      projectContainer.appendChild(projectBox);

    } else {
      projectList.appendChild(projectBtn);
    }

    projectBtn.addEventListener('click', () => {
      currentProjectIndex = index;
      saveTodos();
      renderProjects();
      renderTodo();
    });
  });
}

const todoPopup = document.getElementById('todo-popup');
const closeTodo = document.getElementById('close-todo');

document.addEventListener('click', (e) => {
  if (e.target && e.target.classList.contains('open-task-form')) {
    todoPopup.classList.remove('hidden');
  }
});

closeTodo.addEventListener('click', () => {
  todoPopup.classList.add('hidden');
});

todoPopup.addEventListener('click', (e) => {
  if (e.target === todoPopup) todoPopup.classList.add('hidden');
});

form.addEventListener('submit', () => {
  todoPopup.classList.add('hidden');
});