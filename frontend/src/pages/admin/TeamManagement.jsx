import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineX } from 'react-icons/hi';
import PageTransition from '../../components/PageTransition';
import api from '../../services/api';

export default function TeamManagement() {
    const [teams, setTeams] = useState([]);
    const [managers, setManagers] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editTeam, setEditTeam] = useState(null);
    const [form, setForm] = useState({ name: '', description: '', manager: '', members: [] });

    const fetchData = async () => {
        try {
            const [teamsRes, usersRes] = await Promise.all([
                api.get('/admin/teams'),
                api.get('/admin/users')
            ]);
            setTeams(teamsRes.data.teams);
            setManagers(usersRes.data.users.filter(u => u.role === 'manager'));
            setEmployees(usersRes.data.users.filter(u => u.role === 'employee'));
        } catch (err) { console.error(err); }
        setLoading(false);
    };

    useEffect(() => { fetchData(); }, []);

    const openCreate = () => {
        setEditTeam(null);
        setForm({ name: '', description: '', manager: '', members: [] });
        setShowModal(true);
    };

    const openEdit = (team) => {
        setEditTeam(team);
        setForm({
            name: team.name,
            description: team.description || '',
            manager: team.manager?._id || '',
            members: team.members?.map(m => m._id) || []
        });
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editTeam) {
                await api.put(`/admin/teams/${editTeam._id}`, form);
            } else {
                await api.post('/admin/teams', form);
            }
            setShowModal(false);
            fetchData();
        } catch (err) {
            alert(err.response?.data?.message || 'Error saving team');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this team?')) return;
        try {
            await api.delete(`/admin/teams/${id}`);
            fetchData();
        } catch (err) { alert('Error deleting team'); }
    };

    const toggleMember = (empId) => {
        setForm(f => ({
            ...f,
            members: f.members.includes(empId)
                ? f.members.filter(id => id !== empId)
                : [...f.members, empId]
        }));
    };

    if (loading) return <div style={{ padding: 40, textAlign: 'center', color: '#6b7280' }}>Loading...</div>;

    return (
        <PageTransition>
            <div className="page-header">
                <div>
                    <h1>Team Management</h1>
                    <p>Create and manage your teams</p>
                </div>
                <motion.button className="btn btn-primary" onClick={openCreate} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <HiOutlinePlus /> Create Team
                </motion.button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
                {teams.map((team, i) => (
                    <motion.div key={team._id} className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                        <div className="card-header">
                            <h3 className="card-title">{team.name}</h3>
                            <div style={{ display: 'flex', gap: 6 }}>
                                <button className="btn-icon" onClick={() => openEdit(team)}><HiOutlinePencil /></button>
                                <button className="btn-icon" onClick={() => handleDelete(team._id)} style={{ color: '#ef4444' }}><HiOutlineTrash /></button>
                            </div>
                        </div>
                        {team.description && <p style={{ fontSize: '0.825rem', color: '#6b7280', marginBottom: 12 }}>{team.description}</p>}
                        <div style={{ marginBottom: 12 }}>
                            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6b7280' }}>Manager: </span>
                            <span className="badge badge-green">{team.manager?.name || 'Unassigned'}</span>
                        </div>
                        <div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6b7280' }}>Members ({team.members?.length || 0}):</span>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                                {team.members?.map(m => (
                                    <span key={m._id} className="badge badge-blue">{m.name}</span>
                                ))}
                                {(!team.members || team.members.length === 0) && <span style={{ fontSize: '0.8rem', color: '#9ca3af' }}>No members</span>}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {teams.length === 0 && (
                <div className="empty-state">
                    <div className="empty-state-icon">📋</div>
                    <h3>No Teams Yet</h3>
                    <p>Create your first team to get started</p>
                </div>
            )}

            <AnimatePresence>
                {showModal && (
                    <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowModal(false)}>
                        <motion.div className="modal" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={e => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>{editTeam ? 'Edit Team' : 'Create Team'}</h2>
                                <button className="btn-icon" onClick={() => setShowModal(false)}><HiOutlineX /></button>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="modal-body">
                                    <div className="form-group">
                                        <label className="form-label">Team Name *</label>
                                        <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Description</label>
                                        <textarea className="form-textarea" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Manager</label>
                                        <select className="form-select" value={form.manager} onChange={e => setForm({ ...form, manager: e.target.value })}>
                                            <option value="">Select Manager</option>
                                            {managers.map(m => <option key={m._id} value={m._id}>{m.name}</option>)}
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Members</label>
                                        <div style={{ maxHeight: 160, overflowY: 'auto', border: '1px solid #e5e7eb', borderRadius: 8, padding: 8 }}>
                                            {employees.map(emp => (
                                                <label key={emp._id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 4px', cursor: 'pointer', fontSize: '0.85rem' }}>
                                                    <input type="checkbox" checked={form.members.includes(emp._id)} onChange={() => toggleMember(emp._id)} />
                                                    {emp.name} <span style={{ color: '#9ca3af', fontSize: '0.75rem' }}>({emp.email})</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                    <button type="submit" className="btn btn-primary">{editTeam ? 'Update' : 'Create'}</button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </PageTransition>
    );
}
