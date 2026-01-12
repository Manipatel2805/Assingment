import React from "react";
import { Table, Button, Image, Form } from "react-bootstrap";

const EmployeeList = ({ employees, onEdit, onDelete, onToggleActive }) => {
  return (
    <Table striped bordered hover responsive className="employee-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Profile</th>
          <th>Full Name</th>
          <th>Gender</th>
          <th>DOB</th>
          <th>State</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((emp) => (
          <tr key={emp.id}>
            <td>{emp.id.slice(0, 8)}</td> {/* Shorten UUID for display */}
            <td>
              <Image
                src={emp.profileImage}
                alt="Profile"
                className="profile-avatar"
              />
            </td>
            <td>{emp.fullName}</td>
            <td>{emp.gender}</td>
            <td>{emp.dob}</td>
            <td>{emp.state}</td>
            <td>
              <Form.Check
                type="switch"
                checked={emp.active}
                onChange={() => onToggleActive(emp.id)}
                label={emp.active ? "Active" : "Inactive"}
              />
            </td>
            <td>
              <button className="btn-edit" onClick={() => onEdit(emp)}>
                Edit
              </button>{" "}
              <button className="btn-delete" onClick={() => onDelete(emp.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default EmployeeList;
