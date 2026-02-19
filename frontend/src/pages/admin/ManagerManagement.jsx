import UserTable from '../../components/UserTable';

export default function ManagerManagement() {
    return (
        <UserTable
            role="manager"
            title="Manager Management"
            subtitle="Manage all managers in the system"
            createLabel="Create Manager"
            teamLabel="Assigned Team"
        />
    );
}
