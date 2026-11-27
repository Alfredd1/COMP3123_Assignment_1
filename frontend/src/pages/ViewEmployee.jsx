import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { getEmployeeById } from '../api/employee';
import PageLayout from '../components/PageLayout';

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

  const fullName = employee
    ? `${employee.first_name || ''} ${employee.last_name || ''}`.trim() ||
      'Unnamed'
    : '';
  const fallbackAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    fullName || 'Employee',
  )}&background=A1D2CE&color=50858B&size=256`;
  const formattedDate = employee?.date_of_joining
    ? new Date(employee.date_of_joining).toLocaleDateString()
    : '-';
  const formattedSalary =
    employee?.salary != null
      ? `$${Number(employee.salary).toLocaleString()}`
      : '-';

  return (
    <PageLayout title="View Employee" onBack={() => navigate('/emp')}>
      {loading ? (
        <div className="py-20 text-center text-sm font-medium text-[#50858B]">
          Loading employee details...
        </div>
      ) : error || !employee ? (
        <div className="py-16 text-center space-y-4">
          <p
            role="alert"
            className="inline-block text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2"
          >
            {error || 'Employee not found.'}
          </p>
          <div>
            <button
              type="button"
              onClick={() => navigate('/emp')}
              className="rounded-lg bg-[#5497A7] hover:bg-[#50858B] text-white font-semibold px-4 py-2 text-sm transition cursor-pointer"
            >
              Back to Employees
            </button>
          </div>
        </div>
      ) : (
        <div className="pt-2 pb-8 sm:pt-3 sm:pb-10 px-2 sm:px-6 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
          <div className="shrink-0">
            <img
              src={employee.profile_picture || fallbackAvatar}
              alt={fullName}
              className="w-48 h-48 sm:w-56 sm:h-56 rounded-full object-cover border-2 border-[#50858B] bg-[#A1D2CE]/20 shadow-md"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = fallbackAvatar;
              }}
            />
          </div>

          <dl className="w-full md:w-auto max-w-md space-y-3.5 text-sm sm:text-base">
            <div className="grid grid-cols-[140px_1fr] items-baseline gap-4">
              <dt className="font-bold text-[#50858B]">Name:</dt>
              <dd className="font-semibold text-[#50858B]">{fullName}</dd>
            </div>

            <div className="grid grid-cols-[140px_1fr] items-baseline gap-4">
              <dt className="font-bold text-[#50858B]">Position:</dt>
              <dd className="text-[#50858B]/90">{employee.position || '-'}</dd>
            </div>

            <div className="grid grid-cols-[140px_1fr] items-baseline gap-4">
              <dt className="font-bold text-[#50858B]">Department:</dt>
              <dd className="text-[#50858B]/90">
                {employee.department || '-'}
              </dd>
            </div>

            <div className="grid grid-cols-[140px_1fr] items-baseline gap-4">
              <dt className="font-bold text-[#50858B]">Email:</dt>
              <dd className="truncate">
                {employee.email ? (
                  <a
                    href={`mailto:${employee.email}`}
                    className="text-[#5497A7] hover:text-[#50858B] underline underline-offset-2 font-medium transition"
                  >
                    {employee.email}
                  </a>
                ) : (
                  '-'
                )}
              </dd>
            </div>

            <div className="grid grid-cols-[140px_1fr] items-baseline gap-4">
              <dt className="font-bold text-[#50858B]">Salary:</dt>
              <dd className="text-[#50858B]/90">{formattedSalary}</dd>
            </div>

            <div className="grid grid-cols-[140px_1fr] items-baseline gap-4">
              <dt className="font-bold text-[#50858B]">Date of Joining:</dt>
              <dd className="text-[#50858B]/90">{formattedDate}</dd>
            </div>
          </dl>
        </div>
      )}
    </PageLayout>
  );
}

export default ViewEmployee;
