const tasks = [
  { id: 16, description: 'Hacer mercado', completed: true },
  { id: 60, description: 'Estudiar para la prueba', completed: false },
  { id: 24, description: 'Sacar a pasear a Toby', completed: false },
];

const taskForm = document.querySelector('#task-form');
const taskInput = document.querySelector('#task-input');
const taskList = document.querySelector('#task-list');
const totalCount = document.querySelector('#total-count');
const completedCount = document.querySelector('#completed-count');
const pendingCount = document.querySelector('#pending-count');
const formMessage = document.querySelector('#form-message');
const emptyState = document.querySelector('#empty-state');
const progressBar = document.querySelector('#progress-bar');
const progressText = document.querySelector('#progress-text');

let nextId = Math.max(...tasks.map((task) => task.id)) + 1;

taskForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const description = taskInput.value.trim();

  if (!description) {
    formMessage.textContent = 'Escribe una descripción antes de agregar la tarea.';
    taskInput.focus();
    return;
  }

  tasks.push({
    id: nextId,
    description,
    completed: false,
  });

  nextId += 1;
  taskForm.reset();
  formMessage.textContent = '';
  renderTasks();
  taskInput.focus();
});

taskList.addEventListener('change', (event) => {
  if (!event.target.matches('.complete-checkbox')) return;

  const taskId = Number(event.target.dataset.id);
  const task = tasks.find((item) => item.id === taskId);

  if (task) {
    task.completed = event.target.checked;
    renderTasks();
  }
});

taskList.addEventListener('click', (event) => {
  const deleteButton = event.target.closest('.delete-button');
  if (!deleteButton) return;

  const taskId = Number(deleteButton.dataset.id);
  const taskIndex = tasks.findIndex((task) => task.id === taskId);

  if (taskIndex !== -1) {
    tasks.splice(taskIndex, 1);
    renderTasks();
  }
});

function renderTasks() {
  taskList.innerHTML = '';

  tasks.forEach((task) => {
    const row = document.createElement('tr');
    row.className = task.completed ? 'task-completed' : '';

    const idCell = document.createElement('td');
    idCell.textContent = task.id;

    const descriptionCell = document.createElement('td');
    descriptionCell.className = 'task-description';
    descriptionCell.textContent = task.description;

    const completedCell = document.createElement('td');
    completedCell.className = 'center';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'complete-checkbox';
    checkbox.checked = task.completed;
    checkbox.dataset.id = task.id;
    checkbox.setAttribute('aria-label', `Marcar ${task.description} como realizada`);
    completedCell.appendChild(checkbox);

    const deleteCell = document.createElement('td');
    deleteCell.className = 'center';
    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'delete-button';
    deleteButton.dataset.id = task.id;
    deleteButton.textContent = '×';
    deleteButton.setAttribute('aria-label', `Eliminar ${task.description}`);
    deleteCell.appendChild(deleteButton);

    row.append(idCell, descriptionCell, completedCell, deleteCell);
    taskList.appendChild(row);
  });

  updateSummary();
}

function updateSummary() {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  totalCount.textContent = total;
  completedCount.textContent = completed;
  pendingCount.textContent = pending;
  progressText.textContent = `${percentage}% completado`;
  progressBar.style.width = `${percentage}%`;
  emptyState.hidden = total !== 0;
}

renderTasks();
