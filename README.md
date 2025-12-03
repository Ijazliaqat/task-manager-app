# Task & User Manager

A modern, full-featured task management and user directory application built with React, Redux Toolkit, Firebase Authentication, and Tailwind CSS.

## Features

### Authentication
- Firebase Authentication (Email/Password)
- User signup and login
- Persistent authentication (stays logged in after refresh)
- Protected routes
- Automatic redirect to Tasks Dashboard after login

### Task Management
- Full CRUD operations (Create, Read, Update, Delete)
- User-specific tasks stored in localStorage
- Task properties: Title, Description, Status, Timestamp
- Search tasks by title or description
- Sort tasks (A-Z, Z-A, Newest, Oldest)
- Toggle task completion status
- Beautiful modal for creating/editing tasks
- Delete confirmation dialog
- Form validation with React Hook Form + Yup
- Toast notifications for all actions

### User Directory
- Browse users from DummyJSON API
- Server-side pagination (10 users per page)
- Search users by name or email
- Sort users alphabetically (A-Z, Z-A)
- Detailed user profile pages
- Redux Toolkit Query (RTK Query) for data fetching
- Loading states and error handling

### UI/UX
- Beautiful, modern design with Tailwind CSS
- Fully responsive (mobile, tablet, desktop)
- Smooth animations and transitions
- Loading spinners
- Toast notifications
- Professional navigation with mobile menu
- Clean and intuitive interface

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16 or higher)
- npm or yarn
- A Firebase account (for authentication)

## 🔧 Installation

### 1. Clone or Download the Project

If you're starting fresh, navigate to the project directory:

```bash
cd task-user-manager
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use an existing one
3. Enable Authentication with Email/Password:
   - Go to Authentication → Sign-in method
   - Enable Email/Password provider
4. Get your Firebase configuration:
   - Go to Project Settings → General
   - Scroll down to "Your apps" section
   - Copy the Firebase configuration

5. Update `src/services/firebase.js` with your Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 4. Start the Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

## 📁 Project Structure

```
task-user-manager/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── LoadingSpinner.jsx
│   │   ├── TaskCard.jsx
│   │   ├── TaskModal.jsx
│   │   └── DeleteConfirmModal.jsx
│   ├── features/            # Redux features
│   │   ├── auth/
│   │   │   └── authSlice.js
│   │   ├── tasks/
│   │   │   └── tasksSlice.js
│   │   └── users/
│   │       └── usersApi.js
│   ├── hooks/              # Custom hooks
│   │   └── useAuth.js
│   ├── pages/              # Page components
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Tasks.jsx
│   │   ├── Users.jsx
│   │   └── UserDetail.jsx
│   ├── routes/             # Route configuration
│   │   └── ProtectedRoute.jsx
│   ├── services/           # External services
│   │   └── firebase.js
│   ├── store/              # Redux store
│   │   └── store.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 🎯 Usage

### Authentication

1. **Sign Up**: Create a new account with email and password
2. **Login**: Sign in with your credentials
3. **Auto-redirect**: After login, you'll be redirected to the Tasks Dashboard
4. **Logout**: Click the logout button in the navbar

### Task Management

1. **Create Task**: Click "Add Task" button
2. **Edit Task**: Click the edit icon on any task card
3. **Delete Task**: Click the delete icon and confirm
4. **Toggle Status**: Click the circle/checkmark icon to mark as complete/pending
5. **Search**: Use the search bar to filter tasks
6. **Sort**: Use the dropdown to sort tasks by different criteria

### User Directory

1. **Browse Users**: Navigate to the Users page
2. **Search**: Use the search bar to find specific users
3. **Sort**: Toggle between A-Z and Z-A sorting
4. **View Details**: Click on any user card to see full profile
5. **Pagination**: Use Previous/Next buttons to navigate pages

## Security Features

- Firebase Authentication for secure user management
- Protected routes prevent unauthorized access
- User-specific task storage (tasks are isolated per user)
- Persistent sessions with automatic token refresh

## Tech Stack

- **Frontend Framework**: React 18
- **State Management**: Redux Toolkit + RTK Query
- **Routing**: React Router v6
- **Authentication**: Firebase Authentication
- **Styling**: Tailwind CSS
- **Form Validation**: React Hook Form + Yup
- **Notifications**: React Hot Toast
- **Icons**: Lucide React
- **Build Tool**: Vite
- **API**: DummyJSON (for user data)

## Key Dependencies

```json
{
  "react": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "@reduxjs/toolkit": "^2.0.1",
  "firebase": "^10.7.1",
  "react-hook-form": "^7.49.2",
  "yup": "^1.3.3",
  "react-hot-toast": "^2.4.1",
  "lucide-react": "^0.263.1",
  "tailwindcss": "^3.4.0"
}
```

## Build for Production

```bash
npm run build
```

The optimized files will be in the `dist` folder.


### Fonts
Change fonts in `tailwind.config.js` and update the Google Fonts link in `index.html`.

## Environment Variables

For production, consider using environment variables for Firebase config:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
```