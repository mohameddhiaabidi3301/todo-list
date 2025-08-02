const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  if (taskText === '') {
    alert('Please enter a task!');
    return;
  }

  // Create list item
  const li = document.createElement('li');
  li.textContent = taskText;

  // Toggle done state on click
  li.addEventListener('click', () => {
    li.classList.toggle('done');
  });

  // Remove task on double-click
  li.addEventListener('dblclick', () => {
    taskList.removeChild(li);
  });

  // Add to the list
  taskList.appendChild(li);

  // Clear input
  taskInput.value = '';
  taskInput.focus();
});
