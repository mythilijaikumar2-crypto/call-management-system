import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { HiOutlineMenu } from 'react-icons/hi';
import LogoutModal from './LogoutModal';

export default function Navbar({ collapsed, pageTitle, onMobileToggle }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [showLogoutModal, setShowLogoutModal] = useState(false);

    const handleLogoutConfirm = () => {
        setShowLogoutModal(false);
        logout();
        navigate('/login');
    };

    const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U';

    return (
        <>
            <header className={`navbar ${collapsed ? 'collapsed' : ''}`}>
                <div className="navbar-left">
                    <button className="btn-icon" onClick={onMobileToggle} style={{ display: 'none' }}
                        id="mobile-menu-btn">
                        <HiOutlineMenu />
                    </button>
                    <h2>{pageTitle || 'Dashboard'}</h2>
                </div>
                <div className="navbar-right">
                    <div className="navbar-user">
                        <div className="navbar-user-avatar">{initials}</div>
                        <div className="navbar-user-info">
                            <div className="navbar-user-name">{user?.name}</div>
                            <div className="navbar-user-role">{user?.role}</div>
                        </div>
                    </div>
                    <button className="btn-logout" onClick={() => setShowLogoutModal(true)}>Logout</button>
                </div>
            </header>

            <LogoutModal
                isOpen={showLogoutModal}
                onCancel={() => setShowLogoutModal(false)}
                onConfirm={handleLogoutConfirm}
            />
        </>
    );
}
