import React, { useState } from "react";
import employeesData from "../data/employees.json";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const Employees = () => {
  const [employees, setEmployees] = useState(employeesData);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    department: "",
    city: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({
      ...employee,
      [name]: value,
    });
  };

  const openAddModal = (e) => {
    setEmployee({
      name: "",
      email: "",
      department: "",
      city: "",
    });
    setShowModal(true);
  };
  const openEditModal = (item) => {
    setEmployee({
      name: item.name,
      email: item.email,
      department: item.department,
      city: item.city,
    });
    setEditId(item.id);
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !employee.name.trim() ||
      !employee.email.trim() ||
      !employee.department ||
      !employee.city.trim()
    ) {
      toast.error("Please fill in all fields.");
      return;
    }
    const duplicateEmail = employees.some(
      (item) =>
        item.email.toLowerCase() === employee.email.toLowerCase() &&
        item.id !== editId,
    );
    if (duplicateEmail) {
      toast.error("Email already exists. Please use different email.");
      return;
    }

    if (editId !== null) {
      const updatedEmployees = employees.map((item) =>
        item.id === editId ? { ...item, ...employee } : item,
      );
      setEmployees(updatedEmployees);
      toast.success("Employee updated successfully!");
      setEditId(null);
      setShowModal(false);
      return;
    } else {
      const newEmployee = {
        ...employee,
        id: Math.max(0, ...employees.map((emp) => emp.id)) + 1,
      };
      setEmployees((prev) => [...prev, newEmployee]);
      toast.success("Employee added successfully!");
    }
    setShowModal(false);
  };

  const handleDelte = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?",
    );
    if (!confirmed) return;
    setEmployees((prev) => prev.filter((item) => item.id !== id));
    toast.success("Employee deleted successfully!");
  };
  return (
    <div className="card shadow-sm">
      <ToastContainer position="top-right" autoClose={2000} />
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h5 className="mb-1">Employee List</h5>
            <p className="text-muted mb-0">Manage your employees here.</p>
          </div>
          <button className="btn btn-primary" onClick={openAddModal}>
            Add Employee
          </button>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>City</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.department}</td>
                  <td>{item.city}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => openEditModal(item)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelte(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {showModal && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editId !== null ? "Edit Employee" : "Add Employee"}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">
                      Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      value={employee.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                      Email
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      value={employee.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="department" className="form-label">
                      Department
                    </label>
                    <select
                      className="form-control"
                      id="department"
                      name="department"
                      value={employee.department}
                      onChange={handleChange}
                    >
                      <option value="">Select Department</option>
                      <option value="Engineering">Engineering</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Sales">Sales</option>
                    </select>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="city" className="form-label">
                      City
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="city"
                      name="city"
                      value={employee.city}
                      onChange={handleChange}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    {editId !== null ? "Update Employee" : "Add Employee"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary ms-2"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Employees;
