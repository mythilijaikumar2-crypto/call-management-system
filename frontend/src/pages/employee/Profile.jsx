import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineMail, HiOutlinePhone, HiOutlineUserGroup, HiOutlineCalendar, HiOutlineShieldCheck, HiOutlinePencil } from 'react-icons/hi';
import PageTransition from '../../components/PageTransition';
import api from '../../services/api';
import './Profile.css';

const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3, ease: 'easeInOut' } },
    exit: { opacity: 0, transition: { duration: 0.2, ease: 'easeInOut' } }
};

const modalVariants = {
    hidden: { opacity: 0, scale: 0.85, y: 12 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } },
    exit: { opacity: 0, scale: 0.9, y: 8, transition: { duration: 0.2, ease: 'easeInOut' } }
};

export default function Profile() {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({ name: '', phone: '' });
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        api.get('/employee/profile').then(res => {
            setProfile(res.data.profile);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);

    // ESC key to close edit modal
    const handleKeyDown = useCallback((e) => {
        if (e.key === 'Escape') setEditing(false);
    }, []);

    useEffect(() => {
        if (editing) {
            document.body.style.overflow = 'hidden';
            document.addEventListener('keydown', handleKeyDown);
        }
        return () => {
            document.body.style.overflow = '';
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [editing, handleKeyDown]);

    const openEdit = () => {
        setForm({ name: profile.name || '', phone: profile.phone || '' });
        setEditing(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        if (!form.name.trim()) return;
        setSaving(true);
        try {
            const res = await api.put('/auth/profile', { name: form.name.trim(), phone: form.phone.trim() });
            setProfile(prev => ({ ...prev, ...res.data.user }));
            setEditing(false);
        } catch (err) {
            console.error('Failed to update profile', err);
        }
        setSaving(false);
    };

    if (loading || !profile) {
        return <div className="profile-page"><p style={{ color: '#6b7280' }}>Loading profile...</p></div>;
    }

    const initials = profile.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U';
    const joinedDate = profile.createdAt ? new Date(profile.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }) : '—';

    return (
        <PageTransition>
            <div className="profile-page">
                <motion.div
                    className="profile-card"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                    {/* Accent header + avatar */}
                    <div className="profile-card-accent">
                        <div className="profile-card-avatar">{initials}</div>
                    </div>

                    {/* Card body */}
                    <div className="profile-card-body">
                        <h2 className="profile-card-name">{profile.name}</h2>
                        <span className="profile-card-role">{profile.role}</span>

                        <div className="profile-card-divider" />

                        <div className="profile-info-list">
                            <div className="profile-info-row">
                                <div className="profile-info-icon"><HiOutlineMail /></div>
                                <div className="profile-info-text">
                                    <div className="profile-info-label">Email</div>
                                    <div className="profile-info-value">{profile.email}</div>
                                </div>
                            </div>

                            <div className="profile-info-row">
                                <div className="profile-info-icon"><HiOutlinePhone /></div>
                                <div className="profile-info-text">
                                    <div className="profile-info-label">Phone</div>
                                    <div className="profile-info-value">{profile.phone || 'Not provided'}</div>
                                </div>
                            </div>

                            <div className="profile-info-row">
                                <div className="profile-info-icon"><HiOutlineUserGroup /></div>
                                <div className="profile-info-text">
                                    <div className="profile-info-label">Team</div>
                                    <div className="profile-info-value">{profile.team?.name || 'Unassigned'}</div>
                                </div>
                            </div>

                            <div className="profile-info-row">
                                <div className="profile-info-icon"><HiOutlineShieldCheck /></div>
                                <div className="profile-info-text">
                                    <div className="profile-info-label">Role</div>
                                    <div className="profile-info-value" style={{ textTransform: 'capitalize' }}>{profile.role}</div>
                                </div>
                            </div>

                            <div className="profile-info-row">
                                <div className="profile-info-icon"><HiOutlineCalendar /></div>
                                <div className="profile-info-text">
                                    <div className="profile-info-label">Date Joined</div>
                                    <div className="profile-info-value">{joinedDate}</div>
                                </div>
                            </div>
                        </div>

                        <motion.button
                            className="profile-edit-btn"
                            onClick={openEdit}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <HiOutlinePencil /> Edit Profile
                        </motion.button>
                    </div>
                </motion.div>
            </div>

            {/* Edit Modal */}
            <AnimatePresence>
                {editing && (
                    <motion.div
                        className="profile-edit-overlay"
                        variants={overlayVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        onClick={() => setEditing(false)}
                    >
                        <motion.div
                            className="profile-edit-modal"
                            variants={modalVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="profile-edit-modal-accent" />
                            <div className="profile-edit-modal-header">
                                <h3 className="profile-edit-modal-title">Edit Profile</h3>
                                <p className="profile-edit-modal-subtitle">Update your personal information</p>
                            </div>

                            <form className="profile-edit-form" onSubmit={handleSave}>
                                <div className="profile-edit-field">
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        value={form.name}
                                        onChange={e => setForm({ ...form, name: e.target.value })}
                                        placeholder="Enter your name"
                                        required
                                    />
                                </div>

                                <div className="profile-edit-field">
                                    <label>Phone Number</label>
                                    <input
                                        type="text"
                                        value={form.phone}
                                        onChange={e => setForm({ ...form, phone: e.target.value })}
                                        placeholder="Enter phone number"
                                    />
                                </div>

                                <div className="profile-edit-field">
                                    <label>Email (read-only)</label>
                                    <input type="email" value={profile.email} readOnly />
                                </div>

                                <div className="profile-edit-field">
                                    <label>Role (read-only)</label>
                                    <input type="text" value={profile.role} readOnly style={{ textTransform: 'capitalize' }} />
                                </div>

                                <div className="profile-edit-field">
                                    <label>Team (read-only)</label>
                                    <input type="text" value={profile.team?.name || 'Unassigned'} readOnly />
                                </div>

                                <div className="profile-edit-actions">
                                    <motion.button
                                        type="button"
                                        className="profile-edit-btn-cancel"
                                        onClick={() => setEditing(false)}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.97 }}
                                    >
                                        Cancel
                                    </motion.button>
                                    <motion.button
                                        type="submit"
                                        className="profile-edit-btn-save"
                                        disabled={saving}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.97 }}
                                    >
                                        {saving ? 'Saving...' : 'Save Changes'}
                                    </motion.button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </PageTransition>
    );
}
