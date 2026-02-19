import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { HiOutlineClipboardList, HiOutlineCheckCircle, HiOutlineClock, HiOutlineExclamation } from 'react-icons/hi';
import PageTransition from '../../components/PageTransition';
import StatCard from '../../components/StatCard';
import api from '../../services/api';

const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444'];

export default function ManagerDashboard() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/manager/dashboard').then(res => {
            setData(res.data);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);

    if (loading || !data) return <div style={{ padding: 40, textAlign: 'center', color: '#6b7280' }}>Loading...</div>;

    const pieData = [
        { name: 'Completed', value: data.stats.completedTasks },
        { name: 'In Progress', value: data.stats.pendingTasks },
        { name: 'Not Started', value: data.stats.notStartedTasks },
    ].filter(d => d.value > 0);

    return (
        <PageTransition>
            <div className="page-header">
                <div>
                    <h1>Team Dashboard</h1>
                    <p>{data.team.name} — {data.members.length} members</p>
                </div>
            </div>

            <div className="stats-grid">
                <StatCard icon={<HiOutlineClipboardList />} label="Total Tasks" value={data.stats.totalTasks} color="green" delay={0} />
                <StatCard icon={<HiOutlineCheckCircle />} label="Completed" value={data.stats.completedTasks} color="blue" delay={1} />
                <StatCard icon={<HiOutlineClock />} label="In Progress" value={data.stats.pendingTasks} color="yellow" delay={2} />
                <StatCard icon={<HiOutlineExclamation />} label="Not Started" value={data.stats.notStartedTasks} color="red" delay={3} />
            </div>

            <div className="charts-grid">
                <motion.div className="chart-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    <h3>Task Status Distribution</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <PieChart>
                            <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value" animationDuration={1200}>
                                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </motion.div>

                <motion.div className="chart-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                    <h3>Employee Performance</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={data.employeePerformance}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                            <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                            <Tooltip formatter={(v) => `${v}%`} />
                            <Bar dataKey="performance" fill="#22c55e" name="Performance %" radius={[4, 4, 0, 0]} animationDuration={1200} />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>
            </div>

            <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                <h3 className="card-title" style={{ marginBottom: 16 }}>Team Members</h3>
                <div className="table-container">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Total Tasks</th>
                                <th>Completed</th>
                                <th>Pending</th>
                                <th>Performance</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.employeePerformance.map((emp, i) => (
                                <motion.tr key={emp.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + i * 0.05 }}>
                                    <td style={{ fontWeight: 500 }}>{emp.name}</td>
                                    <td>{emp.email}</td>
                                    <td>{emp.total}</td>
                                    <td><span className="badge badge-green">{emp.completed}</span></td>
                                    <td><span className="badge badge-yellow">{emp.pending}</span></td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                            <div style={{ flex: 1, height: 6, background: '#e5e7eb', borderRadius: 3, overflow: 'hidden' }}>
                                                <motion.div
                                                    style={{ height: '100%', background: emp.performance >= 70 ? '#22c55e' : emp.performance >= 40 ? '#f59e0b' : '#ef4444', borderRadius: 3 }}
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${emp.performance}%` }}
                                                    transition={{ duration: 1, delay: 0.6 + i * 0.1 }}
                                                />
                                            </div>
                                            <span style={{ fontSize: '0.8rem', fontWeight: 600, minWidth: 35 }}>{emp.performance}%</span>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </PageTransition>
    );
}
