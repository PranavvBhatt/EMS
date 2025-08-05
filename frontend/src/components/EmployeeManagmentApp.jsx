/*import React, { useEffect, useState } from "react";
import EmployeeTable from "./EmployeeTable";
import { GetAllEmployees } from "../api";



function EmployeeManagmentApp() {

  const [ employeeData, setEmployeeData] = useState({
    "employees ":[],
    "pagination": {
            "totalEmployees": 0,
            "currentPage": 1,
            "totalPages": 1,
            "pageSize": 5
        }
  })
    const fetchEmployees = async(search ='' , page = 1, limit = 5) =>{
      try{
          const data = await GetAllEmployees(search,page,limit);
          console.log("data : ",data);
          
          setEmployeeData(data) 
      }catch(err){
        console.log('error',err)
      }


    }


    useEffect(()=>{
      fetchEmployees();
    },[])

  return (
   <div className="d-flex flex-column justify-content-center alig-items-center w-100 p-3"> 
    <h1>EmployeeManagementApp</h1>

    <div className="d-flex justify-content-center w-100">
      <div className='w-80 border bg-light p3' style={{ width : "80%" }}>
        <div className="d-flex justify-content-center mb-10 border-radius 100%">
          <button className="btn btn-primary" >
             Add
           </button>

          <input type='text'
                  className="form-control w-50 mx-3 "
                  placeholder="Search Employee" />

     
        </div>
        <EmployeeTable
          employees = {employeeData}
          pagination = {employeeData.pagination}
        
        />
      </div>
    </div>
    </div>
  );
}

export default EmployeeManagmentApp;

import React, { useEffect, useState } from "react";
import EmployeeTable from "./EmployeeTable";
import { GetAllEmployees } from "../api";

function EmployeeManagmentApp() {
  const [employeeData, setEmployeeData] = useState({
    employees: [],
    pagination: {
      totalEmployees: 0,
      currentPage: 1,
      totalPages: 1,
      pageSize: 5
    }
  });

  const fetchEmployees = async (search = '', page = 1, limit = 5) => {
    try {
      const data = await GetAllEmployees(search, page, limit);
      setEmployeeData(data);
    } catch (err) {
      console.log('error', err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div className="d-flex flex-column justify-content-center align-items-center w-100 p-3">
      <h1>EmployeeManagementApp</h1>
      <div className="d-flex justify-content-center w-100">
        <div className='w-80 border bg-light p3' style={{ width: "80%" }}>
          <div className="d-flex justify-content-center mb-10 border-radius 100%">
            <button className="btn btn-primary">
              Add
            </button>
            <input
              type='text'
              className="form-control w-50 mx-3 "
              placeholder="Search Employee"
            />
          </div>
          <EmployeeTable
            employees={employeeData.employees}
            pagination={employeeData.pagination}
          />
        </div>
      </div>
    </div>
  );
}

export default EmployeeManagmentApp;
*/
import React, { useEffect, useState } from 'react';
import EmployeeTable from './EmployeeTable';
import AddEmployee from './AddEmployee';
import { DeleteEmployeeById, GetAllEmployees } from '../api';
import { ToastContainer } from 'react-toastify';
import { notify } from '../utils';


const EmployeeManagementApp = () => {
    const [showModal, setShowModal] = useState(false);
    const [employeeObj, setEmployeeObj] = useState(null)
    const [employeesData, setEmployeesData] = useState({
        employees: [],
        pagination: {
            currentPage: 1,
            pageSize: 5,
            totalEmployees: 0,
            totalPages: 0
        }
    });

    const fetchEmployees = async (search = '', page = 1, limit = 5) => {
        console.log('Called fetchEmployees')
        try {
            const data =
                await GetAllEmployees(search, page, limit);
            console.log(data);
            setEmployeesData(data);
        } catch (err) {
            alert('Error', err);
        }
    }
    useEffect(() => {
        fetchEmployees();
    }, [])


    const handleSearch = (e) => {
        fetchEmployees(e.target.value)
    }

    const handleUpdateEmployee = async (emp) => {
        setEmployeeObj(emp);
        setShowModal(true);
    }
    return (
       <div className="d-flex flex-column justify-content-center align-items-center min-vh-100 bg-light px-3">
  <h1 className="text-center text-primary fw-bold mb-4">Employee Management App</h1>

  <div className="w-100 d-flex justify-content-center">
    <div className="border bg-white shadow-lg rounded-4 p-4" style={{ width: '90%', maxWidth: '1000px' }}>
      {/* Top Row with Button + Search */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <button
          className="btn btn-outline-primary fw-semibold px-4 py-2 rounded-pill"
          onClick={() => setShowModal(true)}
        >
          + Add Employee
        </button>

        <input
          onChange={handleSearch}
          type="text"
          placeholder="🔍 Search employees..."
          className="form-control w-50 border-primary shadow-sm"
        />
      </div>

      {/* Employee Table */}
      <EmployeeTable
        employees={employeesData.employees}
        pagination={employeesData.pagination}
        fetchEmployees={fetchEmployees}
        handleUpdateEmployee={handleUpdateEmployee}
      />

      {/* Modal to Add/Update Employee */}
      <AddEmployee
        fetchEmployees={fetchEmployees}
        showModal={showModal}
        setShowModal={setShowModal}
        employeeObj={employeeObj}
      />
    </div>
  </div>

  {/* Toast Notification */}
  <ToastContainer
    position="top-right"
    autoClose={3000}
    hideProgressBar={false}
    newestOnTop
    closeOnClick
    pauseOnHover
    className="mt-3"
  />
</div>

    );
};

export default EmployeeManagementApp;