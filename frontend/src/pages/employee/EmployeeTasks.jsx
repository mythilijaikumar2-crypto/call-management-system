import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../../components/PageTransition';
import api from '../../services/api';

const statusColors = { 'Not Started': 'badge-gray', 'In Progress': 'badge-blue', 'Completed': 'badge-green' };
const priorityColors = { low: 'badge-green', medium: 'badge-yellow', high: 'badge-orange', urgent: 'badge-red' };

export default function EmployeeTasks() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState('');

    useEffect(() => {
        const params = statusFilter ? `?status=${statusFilter}` : '';
        api.get(`/employee/tasks${params}`).then(res => {
            setTasks(res.data.tasks);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, [statusFilter]);

    if (loading) return <div style={{ padding: 40, textAlign: 'center', color: '#6b7280' }}>Loading...</div>;

    return (
        <PageTransition>
            <div className="page-header">
                <div>
                    <h1>My Tasks</h1>
                    <p>All tasks assigned to you</p>
                </div>
            </div>

            <div className="filter-bar">
                <select className="form-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                    <option value="">All Status</option>
                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>
                <span style={{ fontSize: '0.825rem', color: '#6b7280' }}>{tasks.length} tasks</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 16 }}>
                {tasks.map((task, i) => (
                    <motion.div key={task._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
                        <Link to={`/employee/tasks/${task._id}`} style={{ display: 'block' }}>
                            <div className="card" style={{ cursor: 'pointer', transition: 'all 0.2s' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                                    <h3 style={{ fontSize: '0.95rem', fontWeight: 600, flex: 1, marginRight: 8 }}>{task.title}</h3>
                                    <span className={`badge ${priorityColors[task.priority]}`}>{task.priority}</span>
                                </div>
                                {task.description && <p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: 12, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{task.description}</p>}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span className={`badge ${statusColors[task.status]}`}>{task.status}</span>
                                    <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{task.deadline ? `Due: ${new Date(task.deadline).toLocaleDateString()}` : 'No deadline'}</span>
                                </div>
                                {task.customer?.name && (
                                    <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid #f3f4f6', fontSize: '0.8rem', color: '#6b7280' }}>
                                        👤 {task.customer.name} {task.customer.phone && `• ${task.customer.phone}`}
                                    </div>
                                )}
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>

            {tasks.length === 0 && (
                <div className="empty-state">
                    <div className="empty-state-icon">📋</div>
                    <h3>No Tasks Found</h3>
                    <p>No tasks match your current filter</p>
                </div>
            )}
        </PageTransition>
    );
}
