import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const pageTitles = {
    '/admin': 'Admin Dashboard',
    '/admin/teams': 'Team Management',
    '/admin/users': 'User Management',
    '/admin/tasks': 'Task Management',
    '/admin/analytics': 'Analytics',
    '/manager': 'Manager Dashboard',
    '/manager/tasks': 'Team Tasks',
    '/manager/employees': 'Employee Performance',
    '/employee': 'Employee Dashboard',
    '/employee/tasks': 'My Tasks',
    '/employee/profile': 'My Profile',
};

export default function DashboardLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();

    // Match current path to title
    const basePath = '/' + location.pathname.split('/').filter(Boolean).slice(0, 2).join('/');
    const pageTitle = pageTitles[basePath] || pageTitles[location.pathname] || 'Dashboard';

    return (
        <div className="app-layout">
            <div className="animated-bg" />
            <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
            <main className={`main-content ${collapsed ? 'collapsed' : ''}`}>
                <Navbar collapsed={collapsed} pageTitle={pageTitle} />
                <div className="page-content">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
