import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineX } from 'react-icons/hi';
import PageTransition from './PageTransition';
import api from '../services/api';

/**
 * Reusable user management table for a specific role.
 *
 * Props:
 *   role        – 'employee' | 'manager'
 *   title       – page heading, e.g. "Employee Management"
 *   subtitle    – small text below heading
 *   createLabel – button label, e.g. "Create Employee"
 *   teamLabel   – column header for the team column
 */
export default function UserTable({ role, title, subtitle, createLabel, teamLabel = 'Team' }) {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editUser, setEditUser] = useState(null);
    const [search, setSearch] = useState('');
    const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', role });

    const fetchUsers = async () => {
        try {
            const res = await api.get(`/admin/users?role=${role}`);
            setUsers(res.data.users);
        } catch (err) { console.error(err); }
        setLoading(false);
    };

    useEffect(() => { fetchUsers(); }, [role]);

    const openCreate = () => {
        setEditUser(null);
        setForm({ name: '', email: '', password: '', phone: '', role });
        setShowModal(true);
    };

    const openEdit = (user) => {
        setEditUser(user);
        setForm({ name: user.name, email: user.email, password: '', phone: user.phone || '', role: user.role });
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editUser) {
                const updateData = { name: form.name, email: form.email, phone: form.phone, role: form.role };
                if (form.password && form.password.length >= 6) {
                    updateData.password = form.password;
                }
                await api.put(`/admin/users/${editUser._id}`, updateData);
            } else {
                await api.post('/admin/users', form);
            }
            setShowModal(false);
            fetchUsers();
        } catch (err) {
            alert(err.response?.data?.message || `Error saving ${role}`);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm(`Delete this ${role}?`)) return;
        try {
            await api.delete(`/admin/users/${id}`);
            fetchUsers();
        } catch (err) { alert(`Error deleting ${role}`); }
    };

    const filtered = users.filter(u => {
        if (!search) return true;
        const q = search.toLowerCase();
        return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
    });

    const roleLabel = role === 'manager' ? 'Manager' : 'Employee';

    if (loading) return <div style={{ padding: 40, textAlign: 'center', color: '#6b7280' }}>Loading...</div>;

    return (
        <PageTransition>
            <div className="page-header">
                <div>
                    <h1>{title}</h1>
                    <p>{subtitle}</p>
                </div>
                <motion.button className="btn btn-primary" onClick={openCreate} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <HiOutlinePlus /> {createLabel}
                </motion.button>
            </div>

            <div className="filter-bar">
                <input
                    className="form-input"
                    placeholder={`Search ${role}s by name or email...`}
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    style={{ maxWidth: 300 }}
                />
                <span style={{ fontSize: '0.825rem', color: '#6b7280' }}>{filtered.length} {role}s</span>
            </div>

            <motion.div className="table-container" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <table className="table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>{teamLabel}</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((user, i) => (
                            <motion.tr key={user._id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                                <td style={{ fontWeight: 500 }}>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.phone || '-'}</td>
                                <td>{user.team?.name || <span style={{ color: '#9ca3af' }}>Unassigned</span>}</td>
                                <td>
                                    <div style={{ display: 'flex', gap: 6 }}>
                                        <button className="btn-icon" onClick={() => openEdit(user)}><HiOutlinePencil /></button>
                                        <button className="btn-icon" onClick={() => handleDelete(user._id)} style={{ color: '#ef4444' }}><HiOutlineTrash /></button>
                                    </div>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
                {filtered.length === 0 && (
                    <div className="empty-state">
                        <h3>No {roleLabel}s Found</h3>
                        <p>Create a new {role} or adjust your search</p>
                    </div>
                )}
            </motion.div>

            <AnimatePresence>
                {showModal && (
                    <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowModal(false)}>
                        <motion.div className="modal" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={e => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>{editUser ? `Edit ${roleLabel}` : `Create ${roleLabel}`}</h2>
                                <button className="btn-icon" onClick={() => setShowModal(false)}><HiOutlineX /></button>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="modal-body">
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">Full Name *</label>
                                            <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Email *</label>
                                            <input type="email" className="form-input" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                                        </div>
                                    </div>
                                    {!editUser && (
                                        <div className="form-group">
                                            <label className="form-label">Password *</label>
                                            <input type="password" className="form-input" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required minLength={6} />
                                        </div>
                                    )}
                                    {editUser && (
                                        <div className="form-group">
                                            <label className="form-label">Reset Password <span style={{ fontWeight: 400, color: '#9ca3af' }}>(leave blank to keep current)</span></label>
                                            <input type="password" className="form-input" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} minLength={6} placeholder="Enter new password (min 6 chars)" />
                                        </div>
                                    )}
                                    <div className="form-group">
                                        <label className="form-label">Phone</label>
                                        <input className="form-input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                    <button type="submit" className="btn btn-primary">{editUser ? 'Update' : 'Create'}</button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </PageTransition>
    );
}
