import { useDispatch } from 'react-redux';
import { updateTask } from '../features/tasks/tasksSlice';
import { Edit, Trash2, CheckCircle, Circle, Clock } from 'lucide-react';

const TaskCard = ({ task, onEdit, onDelete }) => {
  const dispatch = useDispatch();

  const toggleStatus = () => {
    dispatch(
      updateTask({
        id: task.id,
        updates: {
          status: task.status === 'completed' ? 'pending' : 'completed',
        },
      })
    );
  };

  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy');
    } catch {
      return 'Invalid date';
    }
  };

  return (
    <div className="card hover:shadow-lg transition-all duration-200 animate-slide-up group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3 flex-1">
          <button
            onClick={toggleStatus}
            className={`mt-1 transition-all ${
              task.status === 'completed'
                ? 'text-green-600 hover:text-green-700'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            {task.status === 'completed' ? (
              <CheckCircle className="w-6 h-6" />
            ) : (
              <Circle className="w-6 h-6" />
            )}
          </button>
          <div className="flex-1">
            <h3
              className={`text-lg font-semibold mb-1 ${
                task.status === 'completed'
                  ? 'text-slate-500 line-through'
                  : 'text-slate-900'
              }`}
            >
              {task.title}
            </h3>
            <p
              className={`text-sm ${
                task.status === 'completed' ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {task.description}
            </p>
          </div>
        </div>
        
        <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(task)}
            className="p-2 rounded-lg text-primary-600 hover:bg-primary-50 transition-all"
            title="Edit"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(task)}
            className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-all"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
        <div className="flex items-center space-x-2 text-sm text-slate-500">
          <Clock className="w-4 h-4" />
          <span>{formatDate(task.timestamp)}</span>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            task.status === 'completed'
              ? 'bg-green-100 text-green-700'
              : 'bg-yellow-100 text-yellow-700'
          }`}
        >
          {task.status === 'completed' ? 'Completed' : 'Pending'}
        </span>
      </div>
    </div>
  );
};

export default TaskCard;

const formatDate = (date, formatStr) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = months[date.getMonth()];
  const day = date.getDate().toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${month} ${day}, ${year}`;
};
