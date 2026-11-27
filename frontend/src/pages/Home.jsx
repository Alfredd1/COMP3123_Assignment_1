import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { getEmployees, deleteEmployee } from '../api/employee';
import flowLogo from '../assets/flow-logo.jpg';

function Home() {
  const [employees, setEmployees] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openMenuId, setOpenMenuId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    if (!openMenuId) return;

    function handleOutsideClick(event) {
      if (!event.target.closest('[data-action-menu]')) {
        setOpenMenuId(null);
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setOpenMenuId(null);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [openMenuId]);

  async function fetchEmployees() {
    setLoading(true);
    setError('');
    try {
      const data = await getEmployees();
      setEmployees(data);
    } catch (err) {
      setError(err.message || 'Failed to load employees');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id, name) {
    setOpenMenuId(null);
    const confirmed = window.confirm(
      `Are you sure you want to delete ${name || 'this employee'}?`,
    );
    if (!confirmed) return;

    try {
      await deleteEmployee(id);
      setEmployees((prev) => prev.filter((emp) => emp._id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete employee');
    }
  }

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login', { replace: true });
  }

  const filteredEmployees = employees.filter((emp) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    const fullName = `${emp.first_name || ''} ${emp.last_name || ''}`.toLowerCase();
    const position = (emp.position || '').toLowerCase();
    const department = (emp.department || '').toLowerCase();
    const email = (emp.email || '').toLowerCase();
    return (
      fullName.includes(query) ||
      position.includes(query) ||
      department.includes(query) ||
      email.includes(query)
    );
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#A1D2CE]/45 via-white to-[#78CAD2]/35 px-4 sm:px-8 py-8 flex items-center justify-center">
      <div className="w-full max-w-7xl rounded-2xl border-2 border-[#50858B] bg-white shadow-xl p-5 sm:p-8">
        {/* Top Navigation Bar */}
        <header className="rounded-xl border-2 border-[#50858B] bg-gradient-to-r from-[#A1D2CE]/25 via-white to-[#78CAD2]/20 px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 shrink-0">
            <img
              src={flowLogo}
              alt="Flow logo"
              className="w-9 h-9 rounded-full border-2 border-[#50858B] bg-white p-0.5 object-contain shadow-sm"
            />
            <span className="text-2xl font-bold tracking-tight text-[#50858B]">
              Flow
            </span>
          </div>

          <div className="relative w-full sm:max-w-md flex-1">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4 text-[#50858B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              placeholder="Search by name, position, or department"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search employees"
              className="w-full rounded-lg border-2 border-[#62A8AC] bg-white pl-9 pr-8 py-1.5 text-sm text-[#50858B] placeholder-[#62A8AC]/80 focus:outline-none focus:border-[#5497A7] focus:ring-2 focus:ring-[#78CAD2]/50 transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#62A8AC] hover:text-[#50858B] text-sm font-bold"
              >
                ×
              </button>
            )}
          </div>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Log out"
              title="Log out"
              className="w-10 h-10 rounded-full border-2 border-red-500 bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-red-300 transition cursor-pointer"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </button>
          </div>
        </header>

        {error && (
          <p
            role="alert"
            className="mt-4 text-sm text-red-600 text-center bg-red-50 border border-red-200 rounded-lg px-3 py-2"
          >
            {error}
          </p>
        )}

        {/* Column Labels Above Table Box */}
        <div className="mt-6 px-4 sm:px-6 pb-2 hidden md:grid md:grid-cols-[136px_1.2fr_1.4fr_1.1fr_72px] md:gap-6 items-center text-xs sm:text-sm font-bold text-[#50858B]">
          <span className="text-center">Profile Picture</span>
          <span>Name</span>
          <span>Position</span>
          <span>Department</span>
          <span className="text-center">Actions</span>
        </div>

        {/* Employees Container Box */}
        <div className="mt-2 md:mt-0 rounded-xl border-2 border-[#62A8AC] bg-white min-h-[300px] flex flex-col">
          {loading ? (
            <div className="flex-1 flex items-center justify-center p-8 text-sm font-medium text-[#50858B]">
              Loading employees...
            </div>
          ) : filteredEmployees.length === 0 ? (
            <div className="flex-1 flex items-center justify-center p-8 text-sm font-medium text-[#62A8AC]">
              {employees.length === 0
                ? 'No employees found for your account.'
                : 'No employees match your search.'}
            </div>
          ) : (
            <ul className="divide-y divide-[#A1D2CE]">
              {filteredEmployees.map((emp) => {
                const fullName =
                  `${emp.first_name || ''} ${emp.last_name || ''}`.trim() ||
                  'Unnamed';
                const fallbackAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  fullName,
                )}&background=A1D2CE&color=50858B`;
                const isMenuOpen = openMenuId === emp._id;

                return (
                  <li
                    key={emp._id}
                    className="px-4 sm:px-6 py-4 grid grid-cols-[56px_1fr_auto] md:grid-cols-[136px_1.2fr_1.4fr_1.1fr_72px] items-center gap-4 md:gap-6 hover:bg-[#A1D2CE]/15 transition"
                  >
                    <div className="flex items-center justify-center">
                      <img
                        src={emp.profile_picture || fallbackAvatar}
                        alt={fullName}
                        className="w-11 h-11 rounded-full object-cover border-2 border-[#62A8AC] bg-[#A1D2CE]/20"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = fallbackAvatar;
                        }}
                      />
                    </div>

                    <div className="min-w-0 space-y-0.5 md:space-y-0 md:contents">
                      <div className="font-semibold text-[#50858B] truncate">
                        {fullName}
                      </div>
                      <div className="text-sm text-[#50858B]/90 truncate">
                        {emp.position || '-'}
                      </div>
                      <div className="text-xs md:text-sm font-medium text-[#5497A7] truncate">
                        {emp.department || '-'}
                      </div>
                    </div>

                    <div
                      data-action-menu
                      className="relative flex justify-center"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenuId(isMenuOpen ? null : emp._id)
                        }
                        aria-label={`Actions for ${fullName}`}
                        aria-haspopup="menu"
                        aria-expanded={isMenuOpen}
                        className="w-8 h-8 rounded-full flex items-center justify-center text-[#50858B] hover:bg-[#A1D2CE]/40 focus:outline-none focus:ring-2 focus:ring-[#78CAD2] transition cursor-pointer"
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-5 h-5"
                        >
                          <circle cx="12" cy="5" r="2" />
                          <circle cx="12" cy="12" r="2" />
                          <circle cx="12" cy="19" r="2" />
                        </svg>
                      </button>

                      {isMenuOpen && (
                        <div
                          role="menu"
                          className="absolute right-0 top-9 w-36 rounded-lg border-2 border-[#50858B] bg-white shadow-lg py-1 z-30"
                        >
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setOpenMenuId(null);
                              navigate(`/emp/${emp._id}`);
                            }}
                            className="w-full text-left px-3.5 py-2 text-sm font-medium text-[#50858B] hover:bg-[#A1D2CE]/35 transition cursor-pointer"
                          >
                            View
                          </button>
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setOpenMenuId(null);
                              navigate(`/emp/${emp._id}/edit`);
                            }}
                            className="w-full text-left px-3.5 py-2 text-sm font-medium text-[#5497A7] hover:bg-[#A1D2CE]/35 transition cursor-pointer"
                          >
                            Update
                          </button>
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => handleDelete(emp._id, fullName)}
                            className="w-full text-left px-3.5 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Bottom-Right Add Employee Button */}
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={() => navigate('/emp/add')}
            className="inline-flex items-center gap-2 rounded-lg border-2 border-[#50858B] bg-[#5497A7] hover:bg-[#50858B] text-white font-semibold px-4 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#78CAD2] transition cursor-pointer"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="16" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
            <span>Add Employee</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
