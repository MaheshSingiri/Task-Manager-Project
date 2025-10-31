const db = require('../db/connection');

function createTask({ title, description, priority, due_date, status }) {
  const stmt = db.prepare(`INSERT INTO tasks (title, description, priority, due_date, status) VALUES (?, ?, ?, ?, ?)`);
  const info = stmt.run(title, description || '', priority || 'Medium', due_date, status || 'Open');
  return getTaskById(info.lastInsertRowid);
}

function getTaskById(id) {
  const stmt = db.prepare('SELECT * FROM tasks WHERE id = ?');
  return stmt.get(id);
}

function getTasks({ status, priority, sort } = {}) {
  let base = 'SELECT * FROM tasks';
  const where = [];
  const params = [];
  if (status) { where.push('status = ?'); params.push(status); }
  if (priority) { where.push('priority = ?'); params.push(priority); }
  if (where.length) base += ' WHERE ' + where.join(' AND ');
  if (sort === 'due_date') base += ' ORDER BY due_date ASC';
  else base += ' ORDER BY created_at DESC';
  const stmt = db.prepare(base);
  return stmt.all(...params);
}

function updateTask(id, { status, priority }) {
  const current = getTaskById(id);
  if (!current) return null;
  const newStatus = status || current.status;
  const newPriority = priority || current.priority;
  const stmt = db.prepare('UPDATE tasks SET status = ?, priority = ? WHERE id = ?');
  stmt.run(newStatus, newPriority, id);
  return getTaskById(id);
}

module.exports = { createTask, getTasks, updateTask, getTaskById };
