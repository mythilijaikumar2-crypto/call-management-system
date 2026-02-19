import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineX, HiOutlineUpload } from 'react-icons/hi';
import PageTransition from '../../components/PageTransition';
import api from '../../services/api';

const priorityColors = { low: 'badge-green', medium: 'badge-yellow', high: 'badge-orange', urgent: 'badge-red' };
const statusColors = { 'Not Started': 'badge-gray', 'In Progress': 'badge-blue', 'Completed': 'badge-green' };

export default function TaskManagement() {
    const [tasks, setTasks] = useState([]);
    const [users, setUsers] = useState([]);
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editTask, setEditTask] = useState(null);
    const [statusFilter, setStatusFilter] = useState('');
    const [priorityFilter, setPriorityFilter] = useState('');
    const [file, setFile] = useState(null);
    const [form, setForm] = useState({
        title: '', description: '', assignedTo: '', team: '', priority: 'medium',
        deadline: '', customer: { name: '', phone: '', email: '', address: '' }
    });

    const fetchData = async () => {
        try {
            const [tasksRes, usersRes, teamsRes] = await Promise.all([
                api.get('/admin/tasks'),
                api.get('/admin/users?role=employee'),
                api.get('/admin/teams')
            ]);
            setTasks(tasksRes.data.tasks);
            setUsers(usersRes.data.users);
            setTeams(teamsRes.data.teams);
        } catch (err) { console.error(err); }
        setLoading(false);
    };

    useEffect(() => { fetchData(); }, []);

    const openCreate = () => {
        setEditTask(null);
        setFile(null);
        setForm({ title: '', description: '', assignedTo: '', team: '', priority: 'medium', deadline: '', customer: { name: '', phone: '', email: '', address: '' } });
        setShowModal(true);
    };

    const openEdit = (task) => {
        setEditTask(task);
        setFile(null);
        setForm({
            title: task.title,
            description: task.description || '',
            assignedTo: task.assignedTo?._id || '',
            team: task.team?._id || '',
            priority: task.priority,
            deadline: task.deadline ? task.deadline.slice(0, 10) : '',
            customer: task.customer || { name: '', phone: '', email: '', address: '' }
        });
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append('title', form.title);
            formData.append('description', form.description);
            formData.append('assignedTo', form.assignedTo);
            formData.append('team', form.team);
            formData.append('priority', form.priority);
            formData.append('deadline', form.deadline);
            formData.append('customer', JSON.stringify(form.customer));
            if (file) formData.append('requirementFile', file);

            const config = { headers: { 'Content-Type': 'multipart/form-data' } };
            if (editTask) {
                await api.put(`/admin/tasks/${editTask._id}`, formData, config);
            } else {
                await api.post('/admin/tasks', formData, config);
            }
            setShowModal(false);
            fetchData();
        } catch (err) {
            alert(err.response?.data?.message || 'Error saving task');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this task?')) return;
        try {
            await api.delete(`/admin/tasks/${id}`);
            fetchData();
        } catch (err) { alert('Error deleting task'); }
    };

    const filtered = tasks.filter(t => {
        if (statusFilter && t.status !== statusFilter) return false;
        if (priorityFilter && t.priority !== priorityFilter) return false;
        return true;
    });

    if (loading) return <div style={{ padding: 40, textAlign: 'center', color: '#6b7280' }}>Loading...</div>;

    return (
        <PageTransition>
            <div className="page-header">
                <div>
                    <h1>Task Management</h1>
                    <p>Create and manage customer call tasks</p>
                </div>
                <motion.button className="btn btn-primary" onClick={openCreate} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <HiOutlinePlus /> Create Task
                </motion.button>
            </div>

            <div className="filter-bar">
                <select className="form-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                    <option value="">All Status</option>
                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>
                <select className="form-select" value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}>
                    <option value="">All Priority</option>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                </select>
                <span style={{ fontSize: '0.825rem', color: '#6b7280' }}>{filtered.length} tasks</span>
            </div>

            <motion.div className="table-container" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <table className="table">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Assigned To</th>
                            <th>Team</th>
                            <th>Priority</th>
                            <th>Status</th>
                            <th>Deadline</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((task, i) => (
                            <motion.tr key={task._id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}>
                                <td style={{ fontWeight: 500, maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{task.title}</td>
                                <td>{task.assignedTo?.name || '-'}</td>
                                <td>{task.team?.name || '-'}</td>
                                <td><span className={`badge ${priorityColors[task.priority]}`}>{task.priority}</span></td>
                                <td><span className={`badge ${statusColors[task.status]}`}>{task.status}</span></td>
                                <td>{task.deadline ? new Date(task.deadline).toLocaleDateString() : '-'}</td>
                                <td>
                                    <div style={{ display: 'flex', gap: 6 }}>
                                        <button className="btn-icon" onClick={() => openEdit(task)}><HiOutlinePencil /></button>
                                        <button className="btn-icon" onClick={() => handleDelete(task._id)} style={{ color: '#ef4444' }}><HiOutlineTrash /></button>
                                    </div>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
                {filtered.length === 0 && (
                    <div className="empty-state">
                        <h3>No Tasks Found</h3>
                        <p>Create a new task or adjust filters</p>
                    </div>
                )}
            </motion.div>

            <AnimatePresence>
                {showModal && (
                    <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowModal(false)}>
                        <motion.div className="modal" style={{ maxWidth: 640 }} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={e => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>{editTask ? 'Edit Task' : 'Create Task'}</h2>
                                <button className="btn-icon" onClick={() => setShowModal(false)}><HiOutlineX /></button>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="modal-body">
                                    <div className="form-group">
                                        <label className="form-label">Task Title *</label>
                                        <input className="form-input" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Description</label>
                                        <textarea className="form-textarea" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
                                    </div>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">Assign To</label>
                                            <select className="form-select" value={form.assignedTo} onChange={e => setForm({ ...form, assignedTo: e.target.value })}>
                                                <option value="">Select Employee</option>
                                                {users.map(u => <option key={u._id} value={u._id}>{u.name}</option>)}
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Team</label>
                                            <select className="form-select" value={form.team} onChange={e => setForm({ ...form, team: e.target.value })}>
                                                <option value="">Select Team</option>
                                                {teams.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">Priority</label>
                                            <select className="form-select" value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
                                                <option value="low">Low</option>
                                                <option value="medium">Medium</option>
                                                <option value="high">High</option>
                                                <option value="urgent">Urgent</option>
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Deadline</label>
                                            <input type="date" className="form-input" value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })} />
                                        </div>
                                    </div>

                                    <div style={{ padding: '12px 0', borderTop: '1px solid #f3f4f6', marginTop: 8 }}>
                                        <h4 style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 12, color: '#374151' }}>Customer Information</h4>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label className="form-label">Customer Name</label>
                                                <input className="form-input" value={form.customer.name} onChange={e => setForm({ ...form, customer: { ...form.customer, name: e.target.value } })} />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Phone</label>
                                                <input className="form-input" value={form.customer.phone} onChange={e => setForm({ ...form, customer: { ...form.customer, phone: e.target.value } })} />
                                            </div>
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label className="form-label">Email</label>
                                                <input type="email" className="form-input" value={form.customer.email} onChange={e => setForm({ ...form, customer: { ...form.customer, email: e.target.value } })} />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Address</label>
                                                <input className="form-input" value={form.customer.address} onChange={e => setForm({ ...form, customer: { ...form.customer, address: e.target.value } })} />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Requirement File (pdf, docx, xlsx, txt)</label>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                            <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                                                <HiOutlineUpload /> Choose File
                                                <input type="file" accept=".pdf,.docx,.xlsx,.txt,.doc,.xls" onChange={e => setFile(e.target.files[0])} style={{ display: 'none' }} />
                                            </label>
                                            <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>{file?.name || (editTask?.requirementFile ? 'File attached' : 'No file')}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                    <button type="submit" className="btn btn-primary">{editTask ? 'Update' : 'Create'}</button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </PageTransition>
    );
}
