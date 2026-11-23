import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { getEmployees, deleteEmployee } from '../api/employee';

function Home() {
  const [employees, setEmployees] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const storedUser = localStorage.getItem('user');
  const currentUser = storedUser ? JSON.parse(storedUser) : null;

  useEffect(() => {
    fetchEmployees();
  }, []);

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

  async function handleDelete(id) {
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
    <div
      style={{
        maxWidth: '900px',
        margin: '40px auto',
        padding: '0 20px',
        textAlign: 'center',
        fontFamily: 'sans-serif',
      }}
    >
      <h1>Employee Management</h1>
      {currentUser && (
        <p>
          Logged in as{' '}
          <strong>{currentUser.username || currentUser.email}</strong>{' '}
          <button
            type="button"
            onClick={handleLogout}
            style={{ marginLeft: '8px', cursor: 'pointer' }}
          >
            Logout
          </button>
        </p>
      )}

      <div
        style={{
          marginBottom: '16px',
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        <input
          type="text"
          placeholder="Search by name, position, or department..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            padding: '8px 12px',
            width: '320px',
            maxWidth: '100%',
          }}
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            style={{ padding: '8px 12px', cursor: 'pointer' }}
          >
            Clear
          </button>
        )}
        <button
          type="button"
          onClick={() => navigate('/emp/add')}
          style={{ padding: '8px 16px', cursor: 'pointer' }}
        >
          + Add Employee
        </button>
      </div>

      {error && (
        <p role="alert" style={{ color: 'crimson' }}>
          {error}
        </p>
      )}

      {loading ? (
        <p>Loading employees...</p>
      ) : filteredEmployees.length === 0 ? (
        <p>
          {employees.length === 0
            ? 'No employees found for your account.'
            : 'No employees match your search.'}
        </p>
      ) : (
        <table
          border="1"
          cellPadding="10"
          cellSpacing="0"
          style={{
            margin: '0 auto',
            width: '100%',
            borderCollapse: 'collapse',
            textAlign: 'center',
          }}
        >
          <thead>
            <tr style={{ backgroundColor: '#f4f4f4' }}>
              <th>Profile Picture</th>
              <th>Name</th>
              <th>Position</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map((emp) => {
              const fullName =
                `${emp.first_name || ''} ${emp.last_name || ''}`.trim() ||
                'Unnamed';
              const fallbackAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                fullName,
              )}&background=random`;

              return (
                <tr key={emp._id}>
                  <td>
                    <img
                      src={emp.profile_picture || fallbackAvatar}
                      alt={fullName}
                      width="44"
                      height="44"
                      style={{
                        borderRadius: '50%',
                        objectFit: 'cover',
                        verticalAlign: 'middle',
                      }}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = fallbackAvatar;
                      }}
                    />
                  </td>
                  <td>{fullName}</td>
                  <td>{emp.position || '-'}</td>
                  <td>{emp.department || '-'}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => navigate(`/emp/${emp._id}`)}
                      style={{ marginRight: '6px', cursor: 'pointer' }}
                    >
                      View
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(`/emp/${emp._id}/edit`)}
                      style={{ marginRight: '6px', cursor: 'pointer' }}
                    >
                      Update
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(emp._id)}
                      style={{ cursor: 'pointer' }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Home;
