const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');
const protect = require('../middleware/auth');

// ✅ CREATE — Add new todo
router.post('/', protect, async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Todo text required' });
  const todo = new Todo({ userId: req.user._id, text });
  await todo.save();
  res.json(todo);
});

// ✅ READ — Get all todos for user
router.get('/', protect, async (req, res) => {
  const todos = await Todo.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.json(todos);
});

// ✅ UPDATE — Edit todo text
router.put('/:id', protect, async (req, res) => {
  const { id } = req.params;
  const { text } = req.body;
  const todo = await Todo.findOneAndUpdate(
    { _id: id, userId: req.user._id },
    { text },
    { new: true }
  );
  if (!todo) return res.status(404).json({ error: 'Todo not found' });
  res.json(todo);
});

// ✅ DELETE — Remove todo
router.delete('/:id', protect, async (req, res) => {
  const { id } = req.params;
  const todo = await Todo.findOneAndDelete({ _id: id, userId: req.user._id });
  if (!todo) return res.status(404).json({ error: 'Todo not found' });
  res.json({ message: 'Todo deleted' });
});

module.exports = router;
