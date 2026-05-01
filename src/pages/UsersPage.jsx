import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DataTable } from '../components/DataTable';
import { UserModal } from '../components/UserModal';
import { Plus } from 'lucide-react';

export function UsersPage() {
  const { dashboardData, isLoading, addUser, updateUser, deleteUser, bulkDeleteUsers } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const handleAddClick = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleSaveUser = (userData) => {
    if (editingUser) {
      updateUser(userData);
    } else {
      addUser(userData);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary">Users Management</h1>
          <p className="text-secondary mt-1">Manage team members, roles, and access.</p>
        </div>
        <button 
          onClick={handleAddClick}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors shadow-sm font-medium"
        >
          <Plus size={18} />
          Add User
        </button>
      </div>

      <DataTable 
        data={dashboardData?.users || []} 
        isLoading={isLoading}
        onEdit={handleEditClick}
        onDelete={deleteUser}
        onBulkDelete={bulkDeleteUsers}
      />

      <UserModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        user={editingUser}
        onSave={handleSaveUser}
      />
    </div>
  );
}
