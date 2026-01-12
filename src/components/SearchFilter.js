import React from "react";
import { Form, Row, Col } from "react-bootstrap";

const states = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Lakshadweep",
  "Delhi",
  "Puducherry",
  "Ladakh",
];

const SearchFilter = ({
  searchTerm,
  onSearchChange,
  genderFilter,
  onGenderChange,
  statusFilter,
  onStatusChange,
  stateFilter,
  onStateChange,
}) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        // margin: "50px",
      }}
    >
      {" "}
      <Form.Group className="formgroup">
        <Form.Label className="fontLabel">Search by Name</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter name"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </Form.Group>
      {/* </Col> */}
      <Form.Group className="formgroup">
        <Form.Label className="fontLabel">Filter by Gender</Form.Label>
        <Form.Select
          value={genderFilter}
          onChange={(e) => onGenderChange(e.target.value)}
        >
          <option value="">All</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </Form.Select>
      </Form.Group>
      <Form.Group className="formgroup">
        <Form.Label className="fontLabel">Filter by Status</Form.Label>
        <Form.Select
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          <option value="">All</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </Form.Select>
      </Form.Group>
      <Form.Group className="formgroup">
        <Form.Label className="fontLabel">Filter by State</Form.Label>
        <Form.Select
          value={stateFilter}
          onChange={(e) => onStateChange(e.target.value)}
        >
          <option value="">All</option>
          {states.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </Form.Select>
      </Form.Group>
    </div>
  );
};

export default SearchFilter;
