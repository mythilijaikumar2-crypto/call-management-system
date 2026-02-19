import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineArrowLeft, HiOutlinePhone, HiOutlineMail, HiOutlineLocationMarker, HiOutlineUser, HiOutlineDocumentDownload } from 'react-icons/hi';
import PageTransition from '../../components/PageTransition';
import api from '../../services/api';

const statusColors = { 'Not Started': 'badge-gray', 'In Progress': 'badge-blue', 'Completed': 'badge-green' };

export default function TaskDetail() {
    const { id } = useParams();
    const [task, setTask] = useState(null);
    const [discussions, setDiscussions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [updating, setUpdating] = useState(false);

    const fetchTask = async () => {
        try {
            const res = await api.get(`/employee/tasks/${id}`);
            setTask(res.data.task);
            setDiscussions(res.data.discussions);
        } catch (err) { console.error(err); }
        setLoading(false);
    };

    useEffect(() => { fetchTask(); }, [id]);

    const updateStatus = async (status) => {
        setUpdating(true);
        try {
            const res = await api.put(`/employee/tasks/${id}/status`, { status });
            setTask(res.data.task);
        } catch (err) { alert('Error updating status'); }
        setUpdating(false);
    };

    const updateResult = async (customerResult) => {
        setUpdating(true);
        try {
            const res = await api.put(`/employee/tasks/${id}/result`, { customerResult });
            setTask(res.data.task);
        } catch (err) { alert('Error updating result'); }
        setUpdating(false);
    };

    const sendMessage = async (e) => {
        e.preventDefault();
        if (!message.trim()) return;
        try {
            const res = await api.post(`/employee/tasks/${id}/discussions`, { message });
            setDiscussions([...discussions, res.data.discussion]);
            setMessage('');
        } catch (err) { alert('Error posting message'); }
    };

    if (loading) return <div style={{ padding: 40, textAlign: 'center', color: '#6b7280' }}>Loading...</div>;
    if (!task) return <div style={{ padding: 40, textAlign: 'center', color: '#6b7280' }}>Task not found</div>;

    return (
        <PageTransition>
            <div className="page-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Link to="/employee/tasks" className="btn-icon"><HiOutlineArrowLeft /></Link>
                    <div>
                        <h1>{task.title}</h1>
                        <p>{task.description}</p>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                {/* Left: Task Info & Customer */}
                <div>
                    {/* Status & Priority */}
                    <motion.div className="card" style={{ marginBottom: 20 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <h3 className="card-title" style={{ marginBottom: 16 }}>Task Details</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
                            <div>
                                <span style={{ fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>Status</span>
                                <div style={{ marginTop: 4 }}><span className={`badge ${statusColors[task.status]}`}>{task.status}</span></div>
                            </div>
                            <div>
                                <span style={{ fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>Priority</span>
                                <div style={{ marginTop: 4 }}><span className={`badge badge-${task.priority === 'urgent' ? 'red' : task.priority === 'high' ? 'orange' : task.priority === 'medium' ? 'yellow' : 'green'}`}>{task.priority}</span></div>
                            </div>
                            <div>
                                <span style={{ fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>Deadline</span>
                                <div style={{ marginTop: 4, fontSize: '0.875rem' }}>{task.deadline ? new Date(task.deadline).toLocaleDateString() : 'No deadline'}</div>
                            </div>
                            <div>
                                <span style={{ fontSize: '0.75rem', color: '#6b7280', fontWeight: 600 }}>Customer Result</span>
                                <div style={{ marginTop: 4 }}>{task.customerResult ? <span className="badge badge-blue">{task.customerResult}</span> : <span style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Not set</span>}</div>
                            </div>
                        </div>

                        {task.requirementFile && (
                            <a href={`/uploads/${task.requirementFile}`} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm" style={{ marginTop: 8 }}>
                                <HiOutlineDocumentDownload /> Download Requirement File
                            </a>
                        )}
                    </motion.div>

                    {/* Customer Info */}
                    <motion.div className="card" style={{ marginBottom: 20 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                        <h3 className="card-title" style={{ marginBottom: 16 }}>Customer Information</h3>
                        {task.customer?.name ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                    <HiOutlineUser style={{ color: '#22c55e', fontSize: '1.1rem' }} />
                                    <span style={{ fontSize: '0.875rem' }}>{task.customer.name}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                    <HiOutlinePhone style={{ color: '#3b82f6', fontSize: '1.1rem' }} />
                                    <span style={{ fontSize: '0.875rem' }}>{task.customer.phone || 'N/A'}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                    <HiOutlineMail style={{ color: '#f59e0b', fontSize: '1.1rem' }} />
                                    <span style={{ fontSize: '0.875rem' }}>{task.customer.email || 'N/A'}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                    <HiOutlineLocationMarker style={{ color: '#ef4444', fontSize: '1.1rem' }} />
                                    <span style={{ fontSize: '0.875rem' }}>{task.customer.address || 'N/A'}</span>
                                </div>
                            </div>
                        ) : (
                            <p style={{ color: '#9ca3af', fontSize: '0.85rem' }}>No customer information</p>
                        )}
                    </motion.div>

                    {/* Update Status */}
                    <motion.div className="card" style={{ marginBottom: 20 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                        <h3 className="card-title" style={{ marginBottom: 12 }}>Update Status</h3>
                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                            {['Not Started', 'In Progress', 'Completed'].map(s => (
                                <motion.button key={s} className={`btn btn-sm ${task.status === s ? 'btn-primary' : 'btn-secondary'}`}
                                    onClick={() => updateStatus(s)} disabled={updating}
                                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    {s}
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Update Customer Result */}
                    <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                        <h3 className="card-title" style={{ marginBottom: 12 }}>Customer Conversation Result</h3>
                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                            {['Interested', 'Not Interested', 'Call Later', 'No Response'].map(r => (
                                <motion.button key={r} className={`btn btn-sm ${task.customerResult === r ? 'btn-primary' : 'btn-secondary'}`}
                                    onClick={() => updateResult(r)} disabled={updating}
                                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    {r}
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Right: Discussion */}
                <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <h3 className="card-title" style={{ marginBottom: 16 }}>Team Discussion</h3>
                    <div className="discussion-thread">
                        {discussions.length === 0 && (
                            <div style={{ textAlign: 'center', padding: 30, color: '#9ca3af', fontSize: '0.85rem' }}>
                                No messages yet. Start the conversation!
                            </div>
                        )}
                        {discussions.map((d, i) => (
                            <motion.div key={d._id} className="discussion-msg" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                                <div className="discussion-avatar">
                                    {d.user?.name?.split(' ').map(n => n[0]).join('') || '?'}
                                </div>
                                <div className="discussion-content">
                                    <span className="name">{d.user?.name}</span>
                                    <span className="role">{d.user?.role}</span>
                                    <div className="text">{d.message}</div>
                                    <div className="time">{new Date(d.createdAt).toLocaleString()}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    <form className="discussion-input" onSubmit={sendMessage}>
                        <input className="form-input" placeholder="Type a message..." value={message} onChange={e => setMessage(e.target.value)} />
                        <motion.button type="submit" className="btn btn-primary btn-sm" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>Send</motion.button>
                    </form>
                </motion.div>
            </div>
        </PageTransition>
    );
}
