import { createSlice } from '@reduxjs/toolkit';

const loadTasksFromLocalStorage = (userId) => {
  if (!userId) return [];
  const tasksKey = `tasks_${userId}`;
  const tasks = localStorage.getItem(tasksKey);
  return tasks ? JSON.parse(tasks) : [];
};

const saveTasksToLocalStorage = (userId, tasks) => {
  if (!userId) return;
  const tasksKey = `tasks_${userId}`;
  localStorage.setItem(tasksKey, JSON.stringify(tasks));
};

const initialState = {
  tasks: [],
  filteredTasks: [],
  searchQuery: '',
  sortBy: 'newest',
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    loadTasks: (state, action) => {
      const userId = action.payload;
      state.tasks = loadTasksFromLocalStorage(userId);
      state.filteredTasks = state.tasks;
    },
    addTask: (state, action) => {
      const newTask = {
        id: Date.now().toString(),
        ...action.payload,
        timestamp: new Date().toISOString(),
      };
      state.tasks.unshift(newTask);
      state.filteredTasks = state.tasks;
      saveTasksToLocalStorage(action.payload.userId, state.tasks);
    },
    updateTask: (state, action) => {
      const { id, updates } = action.payload;
      const index = state.tasks.findIndex(task => task.id === id);
      if (index !== -1) {
        state.tasks[index] = { ...state.tasks[index], ...updates };
        state.filteredTasks = state.tasks;
        saveTasksToLocalStorage(state.tasks[index].userId, state.tasks);
      }
    },
    deleteTask: (state, action) => {
      const { id, userId } = action.payload;
      state.tasks = state.tasks.filter(task => task.id !== id);
      state.filteredTasks = state.tasks;
      saveTasksToLocalStorage(userId, state.tasks);
    },
    searchTasks: (state, action) => {
      state.searchQuery = action.payload;
      const query = action.payload.toLowerCase();
      state.filteredTasks = state.tasks.filter(task =>
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query)
      );
    },
    sortTasks: (state, action) => {
      state.sortBy = action.payload;
      const sorted = [...state.filteredTasks];
      
      switch (action.payload) {
        case 'a-z':
          sorted.sort((a, b) => a.title.localeCompare(b.title));
          break;
        case 'z-a':
          sorted.sort((a, b) => b.title.localeCompare(a.title));
          break;
        case 'newest':
          sorted.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
          break;
        case 'oldest':
          sorted.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
          break;
        default:
          break;
      }
      
      state.filteredTasks = sorted;
    },
    clearTasks: (state) => {
      state.tasks = [];
      state.filteredTasks = [];
      state.searchQuery = '';
    },
  },
});

export const {
  loadTasks,
  addTask,
  updateTask,
  deleteTask,
  searchTasks,
  sortTasks,
  clearTasks,
} = tasksSlice.actions;

export default tasksSlice.reducer;
