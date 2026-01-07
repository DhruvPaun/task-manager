import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../api';
import { X } from 'lucide-react';

const TaskModal = ({ isOpen, onClose, onTaskCreated }) => {
  const [users, setUsers] = useState([]);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  useEffect(() => {
    if (isOpen) {
      const fetchUsers = async () => {
        try {
          const { data } = await api.get('/auth/users');
          setUsers(data);
        } catch (err) {
          console.error("Failed to fetch users");
        }
      };
      fetchUsers();
    }
  }, [isOpen]);

  const onSubmit = async (data) => {
    try {
      await api.post('/tasks', data);
      onTaskCreated();
      handleClose();
    } catch (err) {
      alert("Error creating task");
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900/20 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl border border-gray-100">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-semibold tracking-tight">New Task</h2>
          <button onClick={handleClose} className="text-gray-400 hover:text-gray-900 transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <input 
              {...register('title', { required: 'Title is required' })}
              placeholder="Task title"
              className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-gray-200 transition-all"
            />
          </div>

          <div>
            <textarea 
              {...register('description')}
              placeholder="Description (optional)"
              rows="3"
              className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-gray-200 transition-all resize-none"
            />
          </div>

          <div>
            <select 
              {...register('assignedTo', { required: 'Please assign to a user' })}
              className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-gray-200 transition-all appearance-none"
            >
              <option value="">Assign to...</option>
              {users.map(u => (
                <option key={u._id} value={u._id}>{u.name}</option>
              ))}
            </select>
          </div>

          <button 
            disabled={isSubmitting}
            type="submit" 
            className="w-full py-3 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-all disabled:opacity-50 mt-2"
          >
            {isSubmitting ? 'Creating...' : 'Create Task'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;