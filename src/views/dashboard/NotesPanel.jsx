import React, { useEffect, useState } from 'react';
import { Card, Button, Form, ListGroup, InputGroup } from 'react-bootstrap';

const apiBase = import.meta.env.VITE_BASE_URL || '/api/v1';

const getToken = () => {
  try {
    return JSON.parse(sessionStorage.getItem('token'));
  } catch (e) {
    return null;
  }
};

const NotesPanel = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState('');

  const fetchNotes = async () => {
    setLoading(true);
    const token = getToken();
    try {
      const res = await fetch(`${apiBase}/notes`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) setNotes(data.notes || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchNotes(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title) return;
    const token = getToken();
    try {
      const res = await fetch(`${apiBase}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ title }),
      });
      const data = await res.json();
      if (data.success) {
        setTitle('');
        setNotes(prev => [data.note, ...prev]);
      }
    } catch (err) { console.error(err); }
  };

  return (
    <Card className="mt-4">
      <Card.Header>
        <h5 className="mb-0">Notes</h5>
      </Card.Header>
      <Card.Body>
        <Form onSubmit={handleCreate} className="mb-3">
          <InputGroup>
            <Form.Control placeholder="New note title" value={title} onChange={e => setTitle(e.target.value)} />
            <Button type="submit" variant="primary">Add</Button>
          </InputGroup>
        </Form>

        {loading ? <div>Loading...</div> : (
          <ListGroup>
            {notes.map(note => (
              <ListGroup.Item key={note.id} className="d-flex justify-content-between align-items-start">
                <div style={{ flex: 1 }}>
                  <strong>{note.title}</strong>
                  <div style={{ marginTop: 8 }}>
                    <TaskList noteId={note.id} />
                  </div>
                </div>
                <div>
                  <small className="text-muted">{new Date(note.createdAt).toLocaleString?.()}</small>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Card.Body>
    </Card>
  );
};

const TaskList = ({ noteId }) => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const token = getToken();

  const fetchTasks = async () => {
    try {
      const res = await fetch(`${apiBase}/tasks/${noteId}`, { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) setTasks(data.tasks || []);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchTasks(); }, [noteId]);

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTask) return;
    try {
      const res = await fetch(`${apiBase}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ title: newTask, noteId }),
      });
      const data = await res.json();
      if (data.success) {
        setTasks(prev => [data.task, ...prev]);
        setNewTask('');
      }
    } catch (err) { console.error(err); }
  };

  const toggleTask = async (id) => {
    try {
      const res = await fetch(`${apiBase}/tasks/${id}`, { method: 'PUT', headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) setTasks(prev => prev.map(t => t.id === id ? data.task : t));
    } catch (err) { console.error(err); }
  };

  const deleteTask = async (id) => {
    try {
      const res = await fetch(`${apiBase}/tasks/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) setTasks(prev => prev.filter(t => t.id !== id));
    } catch (err) { console.error(err); }
  };

  return (
    <div>
      <Form onSubmit={handleAddTask} className="d-flex mb-2">
        <Form.Control size="sm" placeholder="Add task" value={newTask} onChange={e => setNewTask(e.target.value)} />
        <Button size="sm" type="submit" className="ms-2">Add</Button>
      </Form>
      <ListGroup variant="flush">
        {tasks.map(task => (
          <ListGroup.Item key={task.id} className="d-flex justify-content-between align-items-center">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} />
              <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>{task.title}</span>
            </div>
            <div>
              <Button size="sm" variant="outline-danger" onClick={() => deleteTask(task.id)}>Delete</Button>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
};

export default NotesPanel;
