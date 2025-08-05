import React, { useEffect, useState } from 'react'
import { notify } from '../utils';
import { CreateEmployee, UpdateEmployeeById } from '../api';

function AddEmployee({
    showModal, setShowModal, fetchEmployees, employeeObj
}) {
    const [employee, setEmployee] = useState({
        name: '',
        email: '',
        phone: '',
        department: '',
        salary: '',
        
    });
    const [updateMode, setUpdateMode] = useState(false);

    useEffect(() => {
        if (employeeObj) {
            setEmployee(employeeObj);
            setUpdateMode(true);
        }
    }, [employeeObj]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEmployee({ ...employee, [name]: value });
    };

   
    const resetEmployeeStates = () => {
        setEmployee({
            name: '',
            email: '',
            phone: '',
            department: '',
            salary: '',
            
        })
    }

    const handleAddEmployee = async (e) => {
        e.preventDefault();
        try {
            const { success, message } = updateMode ?
                await UpdateEmployeeById(employee, employee._id)
                : await CreateEmployee(employee);
            console.log('create OR update ', success, message);
            if (success) {
                notify(message, 'success')
            } else {
                notify(message, 'error')
            }
            setShowModal(false);
            resetEmployeeStates();
            fetchEmployees();
            setUpdateMode(false);
        } catch (err) {
            console.error(err);
            notify('Failed to create Employee', 'error')
        }
    }

    const handleModalClose = () => {
        setShowModal(false);
        setUpdateMode(false);
        resetEmployeeStates();
    }
    return (
       <div
  className={`modal fade ${showModal ? 'd-block show' : ''}`}
  tabIndex="-1"
  role="dialog"
  style={{
    display: showModal ? 'block' : 'none',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    backdropFilter: 'blur(3px)',
    transition: 'all 0.3s ease-in-out'
  }}
>
  <div className="modal-dialog modal-lg modal-dialog-centered" role="document">
    <div className="modal-content border-0 shadow-lg rounded-4 animate__animated animate__fadeInDown">
      <div
        className="modal-header text-white"
        style={{
          background: 'linear-gradient(135deg, #4e73df, #1cc88a)',
          borderTopLeftRadius: '1rem',
          borderTopRightRadius: '1rem'
        }}
      >
        <h5 className="modal-title fw-bold">
          {updateMode ? 'Update Employee' : 'Add Employee'}
        </h5>
        <button
          type="button"
          className="btn-close btn-close-white"
          onClick={handleModalClose}
        ></button>
      </div>

      <div className="modal-body px-5 py-4">
        <form onSubmit={handleAddEmployee}>
          {['name', 'email', 'phone', 'department', 'salary'].map((field, i) => (
            <div className="mb-3" key={i}>
              <label className="form-label text-secondary text-capitalize">
                {field}
              </label>
              <input
                type={field === 'email' ? 'email' : 'text'}
                className="form-control form-control-lg border-primary-subtle shadow-sm"
                name={field}
                value={employee[field]}
                onChange={handleChange}
                required
              />
            </div>
          ))}

          <div className="text-center mt-4">
            <button
              type="submit"
              className="btn btn-primary px-5 py-2 fw-semibold rounded-pill shadow-sm"
              style={{
                background: 'linear-gradient(to right, #1d72b8, #2bdac7)',
                border: 'none'
              }}
            >
              {updateMode ? 'Update' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</div>
    )}

export default AddEmployee