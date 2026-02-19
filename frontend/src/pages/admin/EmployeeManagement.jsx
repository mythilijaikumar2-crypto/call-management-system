import UserTable from '../../components/UserTable';

export default function EmployeeManagement() {
    return (
        <UserTable
            role="employee"
            title="Employee Management"
            subtitle="Manage all employees in the system"
            createLabel="Create Employee"
            teamLabel="Team"
        />
    );
}
