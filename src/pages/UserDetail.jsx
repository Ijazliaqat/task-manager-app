import { useParams, Link } from 'react-router-dom';
import { useGetUserByIdQuery } from '../features/users/usersApi';
import LoadingSpinner from '../components/LoadingSpinner';
import { ArrowLeft, Mail, Phone, MapPin, Briefcase, Building, Globe, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';
import { useEffect } from 'react';

const UserDetail = () => {
  const { id } = useParams();
  const { data: user, isLoading, error } = useGetUserByIdQuery(id);

  useEffect(() => {
    if (error) {
      toast.error('Failed to load user details');
    }
  }, [error]);

  if (isLoading) {
    return <LoadingSpinner fullScreen />;
  }

  if (error || !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <div className="inline-block p-6 bg-red-100 rounded-full mb-4">
              <Mail className="w-12 h-12 text-red-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">User not found</h3>
            <p className="text-slate-600 mb-6">The user you're looking for doesn't exist</p>
            <Link to="/users" className="btn btn-primary">
              Back to Users
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/users"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition-colors animate-fade-in"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Users</span>
        </Link>

        {/* User Profile Card */}
        <div className="card mb-6 animate-slide-up">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-6">
            <img
              src={user.image}
              alt={`${user.firstName} ${user.lastName}`}
              className="w-24 h-24 rounded-full object-cover ring-4 ring-primary-100"
            />
            <div className="flex-1">
              <h1 className="text-3xl font-display font-bold text-slate-900 mb-2">
                {user.firstName} {user.lastName}
              </h1>
              <p className="text-slate-600 text-lg">{user.email}</p>
              {user.age && (
                <p className="text-slate-500 mt-1">
                  {user.age} years old • {user.gender}
                </p>
              )}
            </div>
          </div>

          {/* Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary-50 rounded-lg">
                <Mail className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Email</p>
                <p className="text-sm font-medium text-slate-900">{user.email}</p>
              </div>
            </div>

            {user.phone && (
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-50 rounded-lg">
                  <Phone className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Phone</p>
                  <p className="text-sm font-medium text-slate-900">{user.phone}</p>
                </div>
              </div>
            )}

            {user.birthDate && (
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-50 rounded-lg">
                  <Calendar className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Birth Date</p>
                  <p className="text-sm font-medium text-slate-900">{user.birthDate}</p>
                </div>
              </div>
            )}

            {user.bloodGroup && (
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-50 rounded-lg">
                  <Briefcase className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Blood Group</p>
                  <p className="text-sm font-medium text-slate-900">{user.bloodGroup}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Address */}
        {user.address && (
          <div className="card mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-4 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-primary-600" />
              Address
            </h2>
            <div className="space-y-2 text-slate-600">
              <p>{user.address.address}</p>
              <p>
                {user.address.city}, {user.address.state} {user.address.postalCode}
              </p>
              <p>{user.address.country}</p>
            </div>
          </div>
        )}

        {/* Company */}
        {user.company && (
          <div className="card mb-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Building className="w-6 h-6 text-primary-600" />
              Company
            </h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-slate-500">Company Name</p>
                <p className="text-lg font-semibold text-slate-900">{user.company.name}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Department</p>
                <p className="text-slate-900">{user.company.department}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Title</p>
                <p className="text-slate-900">{user.company.title}</p>
              </div>
              {user.company.address && (
                <div>
                  <p className="text-sm text-slate-500">Address</p>
                  <p className="text-slate-900">{user.company.address.address}</p>
                  <p className="text-slate-600">
                    {user.company.address.city}, {user.company.address.state}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* University */}
        {user.university && (
          <div className="card animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <h2 className="text-xl font-display font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Globe className="w-6 h-6 text-primary-600" />
              Education
            </h2>
            <p className="text-slate-900">{user.university}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDetail;
