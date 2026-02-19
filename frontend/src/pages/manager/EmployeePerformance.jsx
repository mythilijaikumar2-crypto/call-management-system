import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';
import PageTransition from '../../components/PageTransition';
import api from '../../services/api';

export default function EmployeePerformance() {
    const [data, setData] = useState(null);
    const [trend, setTrend] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            api.get('/manager/dashboard'),
            api.get('/manager/monthly-trend')
        ]).then(([dashRes, trendRes]) => {
            setData(dashRes.data);
            setTrend(trendRes.data.monthlyTrend);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);

    if (loading || !data) return <div style={{ padding: 40, textAlign: 'center', color: '#6b7280' }}>Loading...</div>;

    return (
        <PageTransition>
            <div className="page-header">
                <div>
                    <h1>Employee Performance</h1>
                    <p>{data.team.name} — Performance analytics</p>
                </div>
            </div>

            <div className="charts-grid">
                <motion.div className="chart-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <h3>Performance by Employee</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={data.employeePerformance}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                            <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                            <Tooltip formatter={(v) => `${v}%`} />
                            <Bar dataKey="performance" fill="#22c55e" name="Performance %" radius={[4, 4, 0, 0]} animationDuration={1200} />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>

                <motion.div className="chart-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    <h3>Monthly Trend</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={trend}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                            <YAxis tick={{ fontSize: 12 }} />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="created" stroke="#3b82f6" strokeWidth={2} name="Created" dot={{ r: 4 }} animationDuration={1500} />
                            <Line type="monotone" dataKey="completed" stroke="#22c55e" strokeWidth={2} name="Completed" dot={{ r: 4 }} animationDuration={1500} />
                        </LineChart>
                    </ResponsiveContainer>
                </motion.div>
            </div>

            <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <h3 className="card-title" style={{ marginBottom: 16 }}>Detailed Breakdown</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
                    {data.employeePerformance.map((emp, i) => (
                        <motion.div key={emp.id} className="card" style={{ border: '1px solid #e5e7eb' }} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 + i * 0.1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                                <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, #22c55e, #16a34a)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: '0.85rem' }}>
                                    {emp.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{emp.name}</div>
                                    <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>{emp.email}</div>
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, textAlign: 'center', marginBottom: 12 }}>
                                <div>
                                    <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#111827' }}>{emp.total}</div>
                                    <div style={{ fontSize: '0.7rem', color: '#6b7280' }}>Total</div>
                                </div>
                                <div>
                                    <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#22c55e' }}>{emp.completed}</div>
                                    <div style={{ fontSize: '0.7rem', color: '#6b7280' }}>Done</div>
                                </div>
                                <div>
                                    <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#f59e0b' }}>{emp.pending}</div>
                                    <div style={{ fontSize: '0.7rem', color: '#6b7280' }}>Pending</div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <div style={{ flex: 1, height: 8, background: '#e5e7eb', borderRadius: 4, overflow: 'hidden' }}>
                                    <motion.div
                                        style={{ height: '100%', background: emp.performance >= 70 ? '#22c55e' : emp.performance >= 40 ? '#f59e0b' : '#ef4444', borderRadius: 4 }}
                                        initial={{ width: 0 }}
                                        animate={{ width: `${emp.performance}%` }}
                                        transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                                    />
                                </div>
                                <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{emp.performance}%</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </PageTransition>
    );
}
