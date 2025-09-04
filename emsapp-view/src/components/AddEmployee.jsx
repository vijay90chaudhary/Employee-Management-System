import React, { useState } from 'react';
import EmployeeService from '../service/EmployeeService';
import { useNavigate } from 'react-router-dom';

const AddEmployee = () => {
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    name: "",
    phone: "",
    email: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
  };

  const saveEmployee = (e) => {
    e.preventDefault();
    EmployeeService.saveEmployee(employee)
      .then((response) => {
        console.log("Saved ", response);
        navigate("/");
      })
      .catch((error) => console.log(error));
  };

  const reset = (e) => {
    e.preventDefault();
    setEmployee({ name: "", phone: "", email: "" });
  };

  return (
    <>
      <h1 className='text-center'>Add New Employee</h1>
      <div className='container'>
        <form onSubmit={saveEmployee} className='m-5'>
          <input
            className='form-control mb-3'
            type='text'
            name='name'
            value={employee.name}
            onChange={handleChange}
            placeholder='Name'
          />
          <input
            className='form-control mb-3'
            type='text'
            name='phone'
            value={employee.phone}
            onChange={handleChange}
            placeholder='Phone'
          />
          <input
            className='form-control mb-3'
            type='email'
            name='email'
            value={employee.email}
            onChange={handleChange}
            placeholder='Email'
          />
          <div>
            <button type='submit' className='btn btn-success'>Save</button>
            <button type='button' onClick={reset} className='btn btn-warning mx-2'>Clear</button>
            <button type='button' onClick={() => navigate("/")} className='btn btn-danger'>Cancel</button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddEmployee;
