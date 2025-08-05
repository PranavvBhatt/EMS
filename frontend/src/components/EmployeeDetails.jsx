/*import React from 'react';

function EmployeeDetails() {
  return (
   <div>EmployeeDetails</div> 
  );
}

export default EmployeeDetails;
*/
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { GetEmployeeDetailsById } from '../api';

const EmployeeDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [employee, setEmployee] = useState({});

    const fetchEmployeeDetails = async () => {
        try {
            const data = await GetEmployeeDetailsById(id);
            setEmployee(data);
        } catch (err) {
            alert('Error', err);
        }
    }
    useEffect(() => {
        fetchEmployeeDetails();
    }, [id])

    if (!employee) {
        return <div>Employee not found</div>;
    }

    return (
        <div className="container mt-5">
  <div className="card border-0 shadow-lg rounded-4">
    <div
      className="card-header text-white"
      style={{
        background: 'linear-gradient(to right, #667eea, #764ba2)',
        borderTopLeftRadius: '1rem',
        borderTopRightRadius: '1rem',
      }}
    >
      <h2 className="fw-bold mb-0">Employee Details</h2>
    </div>

    <div className="card-body p-4">
      <div className="row align-items-center mb-4">
        <div className="col-md-4 ">
          
        </div>
        <div className="col-md-8">
          <h3 className="mb-3">{employee.name}</h3>
          <p><strong>Email:</strong> {employee.email}</p>
          <p><strong>Phone:</strong> {employee.phone}</p>
          <p><strong>Department:</strong> {employee.department}</p>
          <p><strong>Salary:</strong> ₹{employee.salary}</p>
        </div>
      </div>

      <div className="text-end">
        <button
          className="btn btn-outline-primary px-4 py-2 fw-semibold rounded-pill"
          onClick={() => navigate('/employee')}
        >
          ← Back to List
        </button>
      </div>
    </div>
  </div>
</div>

    );
};

export default EmployeeDetails;