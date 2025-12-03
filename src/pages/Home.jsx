import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { CheckSquare, Users, LogIn, UserPlus, ArrowRight } from 'lucide-react';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-slate-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block p-6 bg-primary-600 rounded-3xl mb-6">
            <CheckSquare className="w-16 h-16 text-white" />
          </div>
          <h1 className="text-5xl sm:text-6xl font-display font-bold text-slate-900 mb-6">
            Task & User Manager
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-8">
            A powerful and intuitive platform to manage your tasks and explore user directories. 
            Stay organized, productive, and connected.
          </p>
          
          {!isAuthenticated ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup" className="btn btn-primary text-lg px-8 py-4 flex items-center justify-center gap-2">
                <UserPlus className="w-5 h-5" />
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/login" className="btn btn-secondary text-lg px-8 py-4 flex items-center justify-center gap-2">
                <LogIn className="w-5 h-5" />
                Sign In
              </Link>
            </div>
          ) : (
            <Link to="/tasks" className="btn btn-primary text-lg px-8 py-4 inline-flex items-center gap-2">
              Go to My Tasks
              <ArrowRight className="w-5 h-5" />
            </Link>
          )}
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 gap-8 mt-20">
          <div className="card hover:shadow-xl transition-all duration-300 animate-slide-up">
            <div className="p-4 bg-primary-50 rounded-xl w-fit mb-4">
              <CheckSquare className="w-8 h-8 text-primary-600" />
            </div>
            <h3 className="text-2xl font-display font-bold text-slate-900 mb-3">Task Management</h3>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-primary-600 rounded-full mt-2"></div>
                <span>Create, edit, and delete tasks with ease</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-primary-600 rounded-full mt-2"></div>
                <span>Search and sort your tasks efficiently</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-primary-600 rounded-full mt-2"></div>
                <span>Track completion status and timestamps</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-primary-600 rounded-full mt-2"></div>
                <span>Secure user-specific task storage</span>
              </li>
            </ul>
          </div>

          <div className="card hover:shadow-xl transition-all duration-300 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="p-4 bg-primary-50 rounded-xl w-fit mb-4">
              <Users className="w-8 h-8 text-primary-600" />
            </div>
            <h3 className="text-2xl font-display font-bold text-slate-900 mb-3">User Directory</h3>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-primary-600 rounded-full mt-2"></div>
                <span>Browse comprehensive user profiles</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-primary-600 rounded-full mt-2"></div>
                <span>Search users by name or email</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-primary-600 rounded-full mt-2"></div>
                <span>Sort alphabetically for quick access</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-primary-600 rounded-full mt-2"></div>
                <span>View detailed contact information</span>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Home;
