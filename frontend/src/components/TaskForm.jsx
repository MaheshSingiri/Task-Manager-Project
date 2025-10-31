import React, { useState } from 'react';
import { API_BASE } from '../config';

export default function TaskForm({ onCreated }){
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');

  async function handleSubmit(e){
    e.preventDefault();
    if(!title || !dueDate || !priority) return alert('Title, due date and priority required');
    try {
      const res = await fetch(`${API_BASE}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, priority, due_date: dueDate })
      });
      if(!res.ok) throw new Error('Failed');
      setTitle(''); setDescription(''); setPriority('Medium'); setDueDate('');
      onCreated && onCreated();
    } catch (err) {
      console.error(err);
      alert('Create failed');
    }
  }

  return (
    <div className="card">
      <h2>Create Task</h2>
      <form onSubmit={handleSubmit}>
        <label>Title</label>
        <input value={title} onChange={e=>setTitle(e.target.value)} />
        <label>Description</label>
        <textarea value={description} onChange={e=>setDescription(e.target.value)} />
        <label>Priority</label>
        <select value={priority} onChange={e=>setPriority(e.target.value)}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <label>Due Date</label>
        <input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} />
        <button type="submit">Create</button>
      </form>
    </div>
  )
}
