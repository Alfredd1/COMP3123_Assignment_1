import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { getEmployeeById } from '../api/employee';

function ViewEmployee() {
  const { eid } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadEmployee() {
      setLoading(true);
      setError('');
      try {
        const data = await getEmployeeById(eid);
        setEmployee(data);
      } catch (err) {
        setError(err.message || 'Failed to load employee');
      } finally {
        setLoading(false);
      }
    }
    loadEmployee();
  }, [eid]);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <p>Loading employee details...</p>
      </div>
    );
  }

  if (error || !employee) {
    return (
      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <p style={{ color: 'crimson' }}>{error || 'Employee not found.'}</p>
        <button type="button" onClick={() => navigate('/emp')}>
          Back to Employees
        </button>
      </div>
    );
  }

  const fullName =
    `${employee.first_name || ''} ${employee.last_name || ''}`.trim() ||
    'Unnamed';
  const fallbackAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    fullName,
  )}&background=random`;
  const formattedDate = employee.date_of_joining
    ? new Date(employee.date_of_joining).toLocaleDateString()
    : '-';

  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <h2>View Employee</h2>

      <div>
        <img
          src={employee.profile_picture || fallbackAvatar}
          alt={fullName}
          width="100"
          height="100"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = fallbackAvatar;
          }}
        />
      </div>

      <p>
        <strong>Name:</strong> {fullName}
      </p>
      <p>
        <strong>Position:</strong> {employee.position || '-'}
      </p>
      <p>
        <strong>Department:</strong> {employee.department || '-'}
      </p>
      <p>
        <strong>Email:</strong> {employee.email || '-'}
      </p>
      <p>
        <strong>Salary:</strong>{' '}
        {employee.salary != null ? `$${employee.salary}` : '-'}
      </p>
      <p>
        <strong>Date of Joining:</strong> {formattedDate}
      </p>

      <div>
        <button type="button" onClick={() => navigate('/emp')}>
          Back
        </button>
      </div>
    </div>
  );
}

export default ViewEmployee;
