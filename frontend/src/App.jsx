import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './components/DashboardLayout';

// Lazy loaded pages
const Login = lazy(() => import('./pages/Login'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const TeamManagement = lazy(() => import('./pages/admin/TeamManagement'));
const EmployeeManagement = lazy(() => import('./pages/admin/EmployeeManagement'));
const ManagerManagement = lazy(() => import('./pages/admin/ManagerManagement'));
const TaskManagement = lazy(() => import('./pages/admin/TaskManagement'));
const Analytics = lazy(() => import('./pages/admin/Analytics'));
const ManagerDashboard = lazy(() => import('./pages/manager/ManagerDashboard'));
const TeamTasks = lazy(() => import('./pages/manager/TeamTasks'));
const EmployeePerformance = lazy(() => import('./pages/manager/EmployeePerformance'));
const EmployeeDashboard = lazy(() => import('./pages/employee/EmployeeDashboard'));
const EmployeeTasks = lazy(() => import('./pages/employee/EmployeeTasks'));
const TaskDetail = lazy(() => import('./pages/employee/TaskDetail'));
const Profile = lazy(() => import('./pages/employee/Profile'));

function LoadingFallback() {
    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
            <div style={{ textAlign: 'center' }}>
                <div className="login-logo" style={{ margin: '0 auto 12px' }}>CM</div>
                <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Loading...</p>
            </div>
        </div>
    );
}

function RootRedirect() {
    const { user } = useAuth();
    if (!user) return <Navigate to="/login" replace />;
    return <Navigate to={`/${user.role}`} replace />;
}

export default function App() {
    return (
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <AuthProvider>
                <Suspense fallback={<LoadingFallback />}>
                    <Routes>
                        <Route path="/login" element={<Login />} />
                        <Route path="/" element={<RootRedirect />} />

                        {/* Admin Routes */}
                        <Route path="/admin" element={
                            <ProtectedRoute roles={['admin']}>
                                <DashboardLayout />
                            </ProtectedRoute>
                        }>
                            <Route index element={<AdminDashboard />} />
                            <Route path="teams" element={<TeamManagement />} />
                            <Route path="employees" element={<EmployeeManagement />} />
                            <Route path="managers" element={<ManagerManagement />} />
                            <Route path="users" element={<Navigate to="/admin/employees" replace />} />
                            <Route path="tasks" element={<TaskManagement />} />
                            <Route path="analytics" element={<Analytics />} />
                        </Route>

                        {/* Manager Routes */}
                        <Route path="/manager" element={
                            <ProtectedRoute roles={['manager']}>
                                <DashboardLayout />
                            </ProtectedRoute>
                        }>
                            <Route index element={<ManagerDashboard />} />
                            <Route path="tasks" element={<TeamTasks />} />
                            <Route path="employees" element={<EmployeePerformance />} />
                        </Route>

                        {/* Employee Routes */}
                        <Route path="/employee" element={
                            <ProtectedRoute roles={['employee']}>
                                <DashboardLayout />
                            </ProtectedRoute>
                        }>
                            <Route index element={<EmployeeDashboard />} />
                            <Route path="tasks" element={<EmployeeTasks />} />
                            <Route path="tasks/:id" element={<TaskDetail />} />
                            <Route path="profile" element={<Profile />} />
                        </Route>

                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </Suspense>
            </AuthProvider>
        </BrowserRouter>
    );
}
