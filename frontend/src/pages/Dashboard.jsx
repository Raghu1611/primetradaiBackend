import React, { useState, useEffect, useContext } from 'react';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';
import { Plus, Trash2, Edit2, AlertCircle, CheckCircle2, Clock, PlayCircle } from 'lucide-react';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [newTask, setNewTask] = useState({ title: '', description: '', status: 'pending' });
  const [editingId, setEditingId] = useState(null);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data.data);
    } catch (err) {
      setError('Could not fetch tasks. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/tasks/${editingId}`, newTask);
        setSuccess('Task updated!');
      } else {
        await api.post('/tasks', newTask);
        setSuccess('Task created!');
      }
      setNewTask({ title: '', description: '', status: 'pending' });
      setEditingId(null);
      fetchTasks();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Action failed.');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.delete(`/tasks/${id}`);
        setSuccess('Task deleted!');
        fetchTasks();
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        setError('Failed to delete.');
        setTimeout(() => setError(''), 3000);
      }
    }
  };

  const handleEdit = (task) => {
    setNewTask({ title: task.title, description: task.description, status: task.status });
    setEditingId(task._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle2 size={16} className="badge-completed" />;
      case 'in-progress': return <PlayCircle size={16} className="badge-in-progress" />;
      default: return <Clock size={16} className="badge-pending" />;
    }
  };

  return (
    <div className="container py-8" style={{ marginTop: '2rem' }}>
      <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
           <h2 style={{ fontSize: '2rem' }}>Welcome, {user?.name.split(' ')[0]} 👋</h2>
           <p style={{ color: 'var(--text-muted)' }}>You have {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'} remaining.</p>
        </div>
        {user?.role === 'admin' && (
          <div className="badge badge-pending" style={{ padding: '0.5rem 1rem' }}>Admin Access: View All Data</div>
        )}
      </header>

      <div className="glass-card" style={{ marginBottom: '3rem', border: 'none', background: 'white' }}>
        <h3 style={{ marginBottom: '1.5rem' }}>{editingId ? 'Edit Task' : 'Create New Task'}</h3>
        
        {success && <div className="message message-success"><CheckCircle2 size={18}/> {success}</div>}
        {error && <div className="message message-error"><AlertCircle size={18}/> {error}</div>}

        <form onSubmit={handleCreate} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', alignItems: 'end' }}>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label>Title</label>
            <input 
              type="text" 
              placeholder="Deploy project..." 
              value={newTask.title}
              onChange={(e) => setNewTask({...newTask, title: e.target.value})}
              required
            />
          </div>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label>Description</label>
            <input 
              type="text" 
              placeholder="Check repo environment..." 
              value={newTask.description}
              onChange={(e) => setNewTask({...newTask, description: e.target.value})}
              required
            />
          </div>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label>Status</label>
            <select 
              value={newTask.status}
              onChange={(e) => setNewTask({...newTask, status: e.target.value})}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In-Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              <Plus size={18} /> {editingId ? 'Update' : 'Add Task'}
            </button>
            {editingId && (
              <button 
                type="button" 
                onClick={() => { setEditingId(null); setNewTask({ title: '', description: '', status: 'pending' }); }} 
                className="btn btn-outline" 
                style={{ width: '100%', marginTop: '0.5rem' }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>Fetching your tasks...</div>
      ) : (
        <div className="task-grid">
          {tasks.map(task => (
            <div key={task._id} className="glass-card fade-in" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span className={`badge badge-${task.status}`}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {getStatusIcon(task.status)} {task.status.replace('-', ' ')}
                  </span>
                </span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button onClick={() => handleEdit(task)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><Edit2 size={16}/></button>
                    <button onClick={() => handleDelete(task._id)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#f87171' }}><Trash2 size={16}/></button>
                </div>
              </div>
              <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{task.title}</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>{task.description}</p>
              
              {user?.role === 'admin' && (
                  <div style={{ borderTop: '1px solid var(--border-color)', marginTop: '1rem', paddingTop: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Creator: <span style={{ fontWeight: '600' }}>{task.user?.name || 'Self'}</span>
                  </div>
              )}
            </div>
          ))}
          {tasks.length === 0 && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem', background: 'white', borderRadius: '1rem' }}>
              <p style={{ color: 'var(--text-muted)' }}>No tasks found. Create one above!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
