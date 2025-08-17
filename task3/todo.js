document.addEventListener('DOMContentLoaded', function() {
  const todoInput = document.getElementById('todo-input');
  const addBtn = document.getElementById('add-btn');
  const todoList = document.getElementById('todo-list');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const clearCompletedBtn = document.getElementById('clear-completed');
  const taskCount = document.getElementById('task-count');
  
  let todos = JSON.parse(localStorage.getItem('todos')) || [];
  let currentFilter = 'all';
  
  // Render todos based on current filter
  function renderTodos() {
    todoList.innerHTML = '';
    
    const filteredTodos = todos.filter(todo => {
      if (currentFilter === 'all') return true;
      if (currentFilter === 'active') return !todo.completed;
      if (currentFilter === 'completed') return todo.completed;
    });
    
    filteredTodos.forEach((todo, index) => {
      const li = document.createElement('li');
      if (todo.completed) li.classList.add('completed');
      
      li.innerHTML = `
        <span>${todo.text}</span>
        <button class="delete-btn">×</button>
      `;
      
      li.addEventListener('click', function() {
        toggleComplete(index);
      });
      
      li.querySelector('.delete-btn').addEventListener('click', function(e) {
        e.stopPropagation();
        deleteTodo(index);
      });
      
      todoList.appendChild(li);
    });
    
    updateTaskCount();
  }
  
  // Add new todo
  function addTodo() {
    const text = todoInput.value.trim();
    if (text) {
      todos.push({ text, completed: false });
      saveTodos();
      todoInput.value = '';
      renderTodos();
    }
  }
  
  // Toggle todo completion
  function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos();
  }
  
  // Delete todo
  function deleteTodo(index) {
    todos.splice(index, 1);
    saveTodos();
    renderTodos();
  }
  
  // Clear completed todos
  function clearCompleted() {
    todos = todos.filter(todo => !todo.completed);
    saveTodos();
    renderTodos();
  }
  
  // Update task counter
  function updateTaskCount() {
    const activeCount = todos.filter(todo => !todo.completed).length;
    taskCount.textContent = `${activeCount} ${activeCount === 1 ? 'task' : 'tasks'} left`;
  }
  
  // Save todos to localStorage
  function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
  }
  
  // Event listeners
  addBtn.addEventListener('click', addTodo);
  todoInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') addTodo();
  });
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      currentFilter = this.dataset.filter;
      renderTodos();
    });
  });
  
  clearCompletedBtn.addEventListener('click', clearCompleted);
  
  // Initial render
  renderTodos();
});