import { useDispatch } from 'react-redux';
import { deleteTask } from '../features/tasks/tasksSlice';
import toast from 'react-hot-toast';
import { AlertTriangle } from 'lucide-react';

const DeleteConfirmModal = ({ task, onClose, userId }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(deleteTask({ id: task.id, userId }));
    toast.success('Task deleted successfully');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md animate-slide-up">
        <div className="p-6">
          <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-full mb-4">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          
          <h2 className="text-2xl font-display font-bold text-slate-900 mb-2">
            Delete Task
          </h2>
          <p className="text-slate-600 mb-6">
            Are you sure you want to delete "<span className="font-semibold">{task.title}</span>"? 
            This action cannot be undone.
          </p>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 btn btn-secondary py-3"
            >
              Cancel
            </button>
            <button
              onClick={handleDelete}
              className="flex-1 btn btn-danger py-3"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;
