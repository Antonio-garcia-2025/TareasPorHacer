// capturar elementos del DOM
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo_input');
const todoList = document.getElementById('todo-list');
const totalCountEl = document.getElementById('total-count');
const completedCountEl = document.getElementById('completed-count');
const pendingCountEl = document.getElementById('pending-count');
const filterAllBtn = document.getElementById('filter-all');
const filterPendingBtn = document.getElementById('filter-pending');
const filterCompletedBtn = document.getElementById('filter-completed');

// cargar tareas desde localStorage o iniciar con array vacío
let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'all';

filterAllBtn.addEventListener('click', () => setFilter('all'));
filterPendingBtn.addEventListener('click', () => setFilter('pending'));
filterCompletedBtn.addEventListener('click', () => setFilter('completed'));

// renderizar tareas al cargar la página
renderTodos();

todoForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const taskText = todoInput.value.trim();
  if (taskText === '') return;

  const newTask = {
    id: Date.now(),
    text: taskText,
    completed: false,
  };

  todos.push(newTask);
  saveToLocalStorage();
  renderTodos();
  todoInput.value = '';
});

function saveToLocalStorage() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function setFilter(filter) {
  currentFilter = filter;
  updateFilterButtons();
  renderTodos();
}

function updateFilterButtons() {
  filterAllBtn.classList.toggle('active', currentFilter === 'all');
  filterPendingBtn.classList.toggle('active', currentFilter === 'pending');
  filterCompletedBtn.classList.toggle('active', currentFilter === 'completed');
}

function getFilteredTodos() {
  if (currentFilter === 'completed') {
    return todos.filter((task) => task.completed);
  }

  if (currentFilter === 'pending') {
    return todos.filter((task) => !task.completed);
  }

  return todos;
}

function toggleTaskCompletion(taskId) {
  todos = todos.map((task) =>
    task.id === taskId ? { ...task, completed: !task.completed } : task
  );
  saveToLocalStorage();
  renderTodos();
}

function removeTask(taskId) {
  todos = todos.filter((task) => task.id !== taskId);
  saveToLocalStorage();
  renderTodos();
}

function renderDashboard() {
  const completedCount = todos.filter((task) => task.completed).length;
  const pendingCount = todos.length - completedCount;

  totalCountEl.textContent = todos.length;
  completedCountEl.textContent = completedCount;
  pendingCountEl.textContent = pendingCount;
}

function renderTodos() {
  const visibleTodos = getFilteredTodos();
  todoList.innerHTML = '';

  if (visibleTodos.length === 0) {
    const emptyMessage = document.createElement('li');
    emptyMessage.className = 'empty-state';
    emptyMessage.textContent = todos.length === 0 ? 'No hay tareas aún. Agrega una tarea.' : 'No hay tareas en este filtro.';
    todoList.appendChild(emptyMessage);
    renderDashboard();
    return;
  }

  visibleTodos.forEach((task) => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    if (task.completed) {
      li.classList.add('completed');
    }

    const textSpan = document.createElement('span');
    textSpan.textContent = task.text;
    textSpan.className = 'todo-text';
    li.appendChild(textSpan);

    const actions = document.createElement('div');
    actions.className = 'todo-actions';

    const completeButton = document.createElement('button');
    completeButton.type = 'button';
    completeButton.textContent = task.completed ? 'Desmarcar' : 'Completar';
    completeButton.className = 'btn-complete';
    completeButton.addEventListener('click', () => toggleTaskCompletion(task.id));

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.textContent = 'Eliminar';
    deleteButton.className = 'btn-delete';
    deleteButton.addEventListener('click', () => removeTask(task.id));

    actions.appendChild(completeButton);
    actions.appendChild(deleteButton);
    li.appendChild(actions);

    todoList.appendChild(li);
  });

  renderDashboard();
}
