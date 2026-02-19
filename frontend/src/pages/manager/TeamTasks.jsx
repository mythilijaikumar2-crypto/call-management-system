import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../../components/PageTransition';
import api from '../../services/api';

const statusColors = { 'Not Started': 'badge-gray', 'In Progress': 'badge-blue', 'Completed': 'badge-green' };
const priorityColors = { low: 'badge-green', medium: 'badge-yellow', high: 'badge-orange', urgent: 'badge-red' };

export default function TeamTasks() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState('');

    useEffect(() => {
        const params = statusFilter ? `?status=${statusFilter}` : '';
        api.get(`/manager/tasks${params}`).then(res => {
            setTasks(res.data.tasks);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, [statusFilter]);

    if (loading) return <div style={{ padding: 40, textAlign: 'center', color: '#6b7280' }}>Loading...</div>;

    return (
        <PageTransition>
            <div className="page-header">
                <div>
                    <h1>Team Tasks</h1>
                    <p>Monitor all tasks assigned to your team</p>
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

            <motion.div className="table-container" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <table className="table">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Assigned To</th>
                            <th>Priority</th>
                            <th>Status</th>
                            <th>Customer Result</th>
                            <th>Deadline</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.map((task, i) => (
                            <motion.tr key={task._id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}>
                                <td style={{ fontWeight: 500 }}>{task.title}</td>
                                <td>{task.assignedTo?.name || '-'}</td>
                                <td><span className={`badge ${priorityColors[task.priority]}`}>{task.priority}</span></td>
                                <td><span className={`badge ${statusColors[task.status]}`}>{task.status}</span></td>
                                <td>{task.customerResult || <span style={{ color: '#9ca3af' }}>—</span>}</td>
                                <td>{task.deadline ? new Date(task.deadline).toLocaleDateString() : '-'}</td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
                {tasks.length === 0 && (
                    <div className="empty-state">
                        <h3>No Tasks Found</h3>
                    </div>
                )}
            </motion.div>
        </PageTransition>
    );
}
