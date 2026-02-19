import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineClipboardList, HiOutlineCheckCircle, HiOutlineClock, HiOutlineExclamation } from 'react-icons/hi';
import PageTransition from '../../components/PageTransition';
import StatCard from '../../components/StatCard';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const statusColors = { 'Not Started': 'badge-gray', 'In Progress': 'badge-blue', 'Completed': 'badge-green' };
const priorityColors = { low: 'badge-green', medium: 'badge-yellow', high: 'badge-orange', urgent: 'badge-red' };

export default function EmployeeDashboard() {
    const { user } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    // Typing welcome animation — all hooks MUST be above any early return
    const [typedText, setTypedText] = useState('');
    const welcomeMsg = `Welcome, ${user?.name?.split(' ')[0] || 'User'}!`;

    useEffect(() => {
        api.get('/employee/tasks').then(res => {
            setTasks(res.data.tasks);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);

    useEffect(() => {
        if (loading) return;
        let i = 0;
        const interval = setInterval(() => {
            setTypedText(welcomeMsg.slice(0, i + 1));
            i++;
            if (i >= welcomeMsg.length) clearInterval(interval);
        }, 60);
        return () => clearInterval(interval);
    }, [loading]);

    if (loading) return <div style={{ padding: 40, textAlign: 'center', color: '#6b7280' }}>Loading...</div>;

    const completed = tasks.filter(t => t.status === 'Completed').length;
    const inProgress = tasks.filter(t => t.status === 'In Progress').length;
    const notStarted = tasks.filter(t => t.status === 'Not Started').length;

    return (
        <PageTransition>
            <div className="page-header">
                <div>
                    <h1>{typedText}<motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.8, repeat: Infinity }} style={{ fontWeight: 200 }}>|</motion.span></h1>
                    <p>Here's your task overview for today</p>
                </div>
            </div>

            <div className="stats-grid">
                <StatCard icon={<HiOutlineClipboardList />} label="Total Tasks" value={tasks.length} color="green" delay={0} />
                <StatCard icon={<HiOutlineCheckCircle />} label="Completed" value={completed} color="blue" delay={1} />
                <StatCard icon={<HiOutlineClock />} label="In Progress" value={inProgress} color="yellow" delay={2} />
                <StatCard icon={<HiOutlineExclamation />} label="Not Started" value={notStarted} color="red" delay={3} />
            </div>

            <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <div className="card-header">
                    <h3 className="card-title">Recent Tasks</h3>
                    <Link to="/employee/tasks" className="btn btn-secondary btn-sm">View All</Link>
                </div>
                <div className="table-container">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Priority</th>
                                <th>Status</th>
                                <th>Customer</th>
                                <th>Deadline</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tasks.slice(0, 5).map((task, i) => (
                                <motion.tr key={task._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 + i * 0.06 }}>
                                    <td style={{ fontWeight: 500 }}>{task.title}</td>
                                    <td><span className={`badge ${priorityColors[task.priority]}`}>{task.priority}</span></td>
                                    <td><span className={`badge ${statusColors[task.status]}`}>{task.status}</span></td>
                                    <td>{task.customer?.name || '-'}</td>
                                    <td>{task.deadline ? new Date(task.deadline).toLocaleDateString() : '-'}</td>
                                    <td><Link to={`/employee/tasks/${task._id}`} className="btn btn-primary btn-sm">View</Link></td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                    {tasks.length === 0 && (
                        <div className="empty-state">
                            <h3>No tasks assigned yet</h3>
                        </div>
                    )}
                </div>
            </motion.div>
        </PageTransition>
    );
}
