import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';
import { HiOutlineClipboardList, HiOutlineCheckCircle, HiOutlineClock, HiOutlineExclamation } from 'react-icons/hi';
import PageTransition from '../../components/PageTransition';
import StatCard from '../../components/StatCard';
import api from '../../services/api';

const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444'];

export default function Analytics() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/admin/analytics').then(res => {
            setData(res.data.analytics);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);

    if (loading || !data) return <div style={{ padding: 40, textAlign: 'center', color: '#6b7280' }}>Loading analytics...</div>;

    const pieData = [
        { name: 'Completed', value: data.completedTasks },
        { name: 'In Progress', value: data.pendingTasks },
        { name: 'Not Started', value: data.notStartedTasks },
    ].filter(d => d.value > 0);

    return (
        <PageTransition>
            <div className="page-header">
                <div>
                    <h1>Analytics</h1>
                    <p>Detailed system performance insights</p>
                </div>
            </div>

            <div className="stats-grid">
                <StatCard icon={<HiOutlineClipboardList />} label="Total Tasks" value={data.totalTasks} color="green" delay={0} />
                <StatCard icon={<HiOutlineCheckCircle />} label="Completed" value={data.completedTasks} color="blue" delay={1} />
                <StatCard icon={<HiOutlineClock />} label="In Progress" value={data.pendingTasks} color="yellow" delay={2} />
                <StatCard icon={<HiOutlineExclamation />} label="Not Started" value={data.notStartedTasks} color="red" delay={3} />
            </div>

            <div className="charts-grid">
                <motion.div className="chart-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <h3>Task Status Overview</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={pieData} cx="50%" cy="50%" innerRadius={70} outerRadius={110} paddingAngle={5} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} animationDuration={1200}>
                                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </motion.div>

                <motion.div className="chart-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    <h3>Monthly Trend</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={data.monthlyTrend}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                            <YAxis tick={{ fontSize: 12 }} />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="created" stroke="#3b82f6" strokeWidth={2} name="Created" dot={{ fill: '#3b82f6', r: 5 }} animationDuration={1500} />
                            <Line type="monotone" dataKey="completed" stroke="#22c55e" strokeWidth={2} name="Completed" dot={{ fill: '#22c55e', r: 5 }} animationDuration={1500} />
                        </LineChart>
                    </ResponsiveContainer>
                </motion.div>

                <motion.div className="chart-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} style={{ gridColumn: 'span 1' }}>
                    <h3>Team Performance Comparison</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={data.teamPerformance}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                            <YAxis tick={{ fontSize: 12 }} />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="completed" fill="#22c55e" name="Completed" radius={[4, 4, 0, 0]} animationDuration={1200} />
                            <Bar dataKey="total" fill="#93c5fd" name="Total" radius={[4, 4, 0, 0]} animationDuration={1200} />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>

                <motion.div className="chart-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                    <h3>Employee Performance Ranking</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={data.employeePerformance} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} />
                            <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 11 }} />
                            <Tooltip formatter={(v) => `${v}%`} />
                            <Bar dataKey="performance" fill="#22c55e" name="Performance %" radius={[0, 4, 4, 0]} animationDuration={1200} />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>
            </div>
        </PageTransition>
    );
}
