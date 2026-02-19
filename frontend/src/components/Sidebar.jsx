import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import {
    HiOutlineHome, HiOutlineUsers, HiOutlineUserGroup,
    HiOutlineClipboardList, HiOutlineChartBar, HiOutlineUser,
    HiOutlineChatAlt2, HiOutlineChevronLeft, HiOutlineChevronRight
} from 'react-icons/hi';

const adminNav = [
    {
        label: 'Navigation', items: [
            { path: '/admin', icon: <HiOutlineHome />, text: 'Dashboard', exact: true },
            { path: '/admin/teams', icon: <HiOutlineUserGroup />, text: 'Teams' },
            { path: '/admin/employees', icon: <HiOutlineUsers />, text: 'Employees' },
            { path: '/admin/managers', icon: <HiOutlineUser />, text: 'Managers' },
            { path: '/admin/tasks', icon: <HiOutlineClipboardList />, text: 'Tasks' },
            { path: '/admin/analytics', icon: <HiOutlineChartBar />, text: 'Analytics' },
        ]
    }
];

const managerNav = [
    {
        label: 'Navigation', items: [
            { path: '/manager', icon: <HiOutlineHome />, text: 'Dashboard', exact: true },
            { path: '/manager/tasks', icon: <HiOutlineClipboardList />, text: 'Team Tasks' },
            { path: '/manager/employees', icon: <HiOutlineUsers />, text: 'Employees' },
        ]
    }
];

const employeeNav = [
    {
        label: 'Navigation', items: [
            { path: '/employee', icon: <HiOutlineHome />, text: 'Dashboard', exact: true },
            { path: '/employee/tasks', icon: <HiOutlineClipboardList />, text: 'My Tasks' },
            { path: '/employee/profile', icon: <HiOutlineUser />, text: 'Profile' },
        ]
    }
];

export default function Sidebar({ collapsed, setCollapsed }) {
    const { user } = useAuth();
    const location = useLocation();

    const navSections = user?.role === 'admin' ? adminNav
        : user?.role === 'manager' ? managerNav
            : employeeNav;

    return (
        <>
            <motion.aside
                className={`sidebar ${collapsed ? 'collapsed' : ''}`}
                initial={{ x: -260 }}
                animate={{ x: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
            >
                <div className="sidebar-header">
                    <div className="sidebar-logo">CM</div>
                    <span className="sidebar-title">Call Manager</span>
                </div>

                <nav className="sidebar-nav">
                    {navSections.map((section, si) => (
                        <div key={si}>
                            <div className="sidebar-section-label">{section.label}</div>
                            {section.items.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    end={item.exact}
                                    className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                                >
                                    <span className="nav-icon">{item.icon}</span>
                                    <span>{item.text}</span>
                                </NavLink>
                            ))}
                        </div>
                    ))}
                </nav>

                <div className="sidebar-toggle">
                    <button onClick={() => setCollapsed(!collapsed)}>
                        {collapsed ? <HiOutlineChevronRight /> : <HiOutlineChevronLeft />}
                    </button>
                </div>
            </motion.aside>
        </>
    );
}
