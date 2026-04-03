const todoService = require('../src/services/todoService');

beforeEach(() => {
  todoService.reset();
});

test('createTodo() rejects empty title', () => {
  expect(() => todoService.createTodo('')).toThrow('Title is required');
});

test('createTodo() rejects whitespace-only title', () => {
  expect(() => todoService.createTodo('   ')).toThrow('Title is required');
});

test('getTodoById() returns undefined for nonexistent ID', () => {
  expect(todoService.getTodoById(999)).toBeUndefined();
});

test('createTodo() increments ID correctly', () => {
  const t1 = todoService.createTodo('Task 1');
  const t2 = todoService.createTodo('Task 2');
  expect(t1.id).toBe(1);
  expect(t2.id).toBe(2);
});

test('createTodo() trims title whitespace', () => {
  const todo = todoService.createTodo('  Task  ');
  expect(todo.title).toBe('Task');
});

test('getTodos() returns array of all todos', () => {
  todoService.createTodo('Task 1');
  todoService.createTodo('Task 2');
  const todos = todoService.getTodos();
  expect(todos.length).toBe(2);
});

test('updateTodo() updates fields correctly', () => {
  const todo = todoService.createTodo('Task');
  const updated = todoService.updateTodo(todo.id, { title: 'New Task', completed: true });
  expect(updated.title).toBe('New Task');
  expect(updated.completed).toBe(true);
});

test('updateTodo() rejects invalid completed (not boolean)', () => {
  const todo = todoService.createTodo('Task');
  expect(() => todoService.updateTodo(todo.id, { title: 'New', completed: 'yes' })).toThrow('Completed must be boolean');
});

test('updateTodo() throws for nonexistent ID', () => {
  expect(() => todoService.updateTodo(999, { title: 'New', completed: false })).toThrow('Todo not found');
});

test('deleteTodo() removes todo and returns it', () => {
  const todo = todoService.createTodo('Task');
  const deleted = todoService.deleteTodo(todo.id);
  expect(deleted.id).toBe(todo.id);
  expect(todoService.getTodos().length).toBe(0);
});

test('deleteTodo() throws for nonexistent ID', () => {
  expect(() => todoService.deleteTodo(999)).toThrow('Todo not found');
});

test('reset() clears all todos and resets nextId', () => {
  todoService.createTodo('Task 1');
  todoService.createTodo('Task 2');
  todoService.reset();
  expect(todoService.getTodos().length).toBe(0);
  const newTodo = todoService.createTodo('New Task');
  expect(newTodo.id).toBe(1);
});
