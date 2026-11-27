import { useState } from 'react';
import { useNavigate } from 'react-router';
import { createEmployee } from '../api/employee';
import PageLayout from '../components/PageLayout';
import EmployeeForm from '../components/EmployeeForm';

function AddEmployee() {
  const navigate = useNavigate();

  const [values, setValues] = useState({
    firstName: '',
    lastName: '',
    email: '',
    position: '',
    department: '',
    salary: '',
    dateOfJoining: '',
    profilePicture: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  function handleFieldChange(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        setValues((prev) => ({ ...prev, profilePicture: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await createEmployee({
        first_name: values.firstName.trim(),
        last_name: values.lastName.trim(),
        email: values.email.trim(),
        position: values.position.trim(),
        department: values.department.trim(),
        salary: values.salary !== '' ? Number(values.salary) : 0,
        date_of_joining: values.dateOfJoining || undefined,
        profile_picture: values.profilePicture.trim(),
      });
      navigate('/emp');
    } catch (err) {
      setError(err.message || 'Failed to add employee');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <PageLayout title="Add Employee" onBack={() => navigate('/emp')}>
      <EmployeeForm
        values={values}
        onChange={handleFieldChange}
        onFileChange={handleFileChange}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/emp')}
        isSubmitting={isSubmitting}
        error={error}
        submitLabel="Add Employee"
        submittingLabel="Adding..."
        requireAllFields
        useFillerAvatar
      />
    </PageLayout>
  );
}

export default AddEmployee;
