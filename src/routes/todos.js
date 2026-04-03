const express = require('express');
const router = express.Router();
const todoService = require('../services/todoService');

router.post('/', (req, res) => {
  try {
    const todo = todoService.createTodo(req.body.title);
    res.status(201).json(todo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/', (req, res) => {
  res.json(todoService.getTodos());
});

router.get('/:id', (req, res) => {
  const todo = todoService.getTodoById(Number(req.params.id));
  if (!todo) return res.status(404).json({ error: 'Todo not found' });
  res.json(todo);
});

router.put('/:id', (req, res) => {
  try {
    const updated = todoService.updateTodo(Number(req.params.id), req.body);
    res.json(updated);
  } catch (err) {
    if (err.message === 'Todo not found') res.status(404).json({ error: err.message });
    else res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', (req, res) => {
  try {
    const deleted = todoService.deleteTodo(Number(req.params.id));
    res.json(deleted); // 200 + deleted object
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

module.exports = router;
