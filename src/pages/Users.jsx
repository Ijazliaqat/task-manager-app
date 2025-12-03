import { useState, useEffect } from 'react';
import { useGetUsersQuery } from '../features/users/usersApi';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import { Search, ArrowUpDown, ChevronLeft, ChevronRight, User } from 'lucide-react';
import toast from 'react-hot-toast';

const Users = () => {
  const [page, setPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const limit = 10;

  const { data, isLoading, error } = useGetUsersQuery({
    limit,
    skip: page * limit,
    search: debouncedSearch,
    sortBy: 'firstName',
    order: sortOrder,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(0);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    if (error) {
      toast.error('Failed to load users');
    }
  }, [error]);

  const handlePrevPage = () => {
    if (page > 0) {
      setPage(page - 1);
    }
  };

  const handleNextPage = () => {
    if (data && (page + 1) * limit < data.total) {
      setPage(page + 1);
    }
  };

  const toggleSort = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-display font-bold text-slate-900 mb-2">Users Directory</h1>
          <p className="text-slate-600">Browse and search through all users</p>
        </div>

        <div className="mb-6 flex flex-col sm:flex-row gap-4 animate-slide-up">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-10 w-full"
            />
          </div>
          
          <button
            onClick={toggleSort}
            className="btn btn-secondary flex items-center gap-2 whitespace-nowrap"
          >
            <ArrowUpDown className="w-5 h-5" />
            <span>Sort {sortOrder === 'asc' ? 'A-Z' : 'Z-A'}</span>
          </button>
        </div>

        {isLoading && <LoadingSpinner />}

        {error && (
          <div className="text-center py-16">
            <div className="inline-block p-6 bg-red-100 rounded-full mb-4">
              <User className="w-12 h-12 text-red-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Failed to load users</h3>
            <p className="text-slate-600">Please try again later</p>
          </div>
        )}

        {!isLoading && !error && data && (
          <>
            {data.users && data.users.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {data.users.map((user) => (
                  <Link
                    key={user.id}
                    to={`/users/${user.id}`}
                    className="card hover:shadow-lg transition-all duration-200 group animate-slide-up"
                  >
                    <div className="flex items-start space-x-4">
                      <img
                        src={user.image}
                        alt={`${user.firstName} ${user.lastName}`}
                        className="w-16 h-16 rounded-full object-cover ring-2 ring-slate-200 group-hover:ring-primary-400 transition-all"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-slate-900 group-hover:text-primary-600 transition-colors truncate">
                          {user.firstName} {user.lastName}
                        </h3>
                        <p className="text-sm text-slate-600 truncate">{user.email}</p>
                        {user.company && (
                          <p className="text-xs text-slate-500 mt-1 truncate">
                            {user.company.name}
                          </p>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 animate-fade-in">
                <div className="inline-block p-6 bg-slate-100 rounded-full mb-4">
                  <Search className="w-12 h-12 text-slate-400" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">No users found</h3>
                <p className="text-slate-600">Try adjusting your search query</p>
              </div>
            )}

            {data.users && data.users.length > 0 && (
              <div className="flex items-center justify-between bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                <div className="text-sm text-slate-600">
                  Showing {page * limit + 1} to {Math.min((page + 1) * limit, data.total)} of {data.total} users
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handlePrevPage}
                    disabled={page === 0}
                    className="btn btn-secondary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </button>
                  <button
                    onClick={handleNextPage}
                    disabled={(page + 1) * limit >= data.total}
                    className="btn btn-secondary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Users;
