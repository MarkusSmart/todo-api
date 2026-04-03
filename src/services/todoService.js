let todos = [];
let nextId = 1;

function createTodo(title) {
  if (!title || typeof title !== 'string' || title.trim() === '') {
    throw new Error('Title is required');
  }
  const todo = {
    id: nextId++,
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  };
  todos.push(todo);
  return todo;
}

function getTodos() {
  return todos;
}

function getTodoById(id) {
  return todos.find(t => t.id === id);
}

function updateTodo(id, { title, completed }) {
  const todo = getTodoById(id);
  if (!todo) throw new Error('Todo not found');
  if (!title || typeof title !== 'string' || title.trim() === '') {
    throw new Error('Title is required');
  }
  if (typeof completed !== 'boolean') {
    throw new Error('Completed must be boolean');
  }
  todo.title = title.trim();
  todo.completed = completed;
  return todo;
}

function deleteTodo(id) {
  const index = todos.findIndex(t => t.id === id);
  if (index === -1) throw new Error('Todo not found');
  const [deleted] = todos.splice(index, 1);
  return deleted;
}

function reset() {
  todos = [];
  nextId = 1;
}

module.exports = { createTodo, getTodos, getTodoById, updateTodo, deleteTodo, reset };
