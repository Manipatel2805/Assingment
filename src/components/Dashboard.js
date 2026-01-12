import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Spinner,
  Pagination,
  Modal,
} from "react-bootstrap";
import EmployeeList from "./EmployeeList";
import EmployeeForm from "./EmployeeForms"; // ← fixed typo (was EmployeeForms)
import SearchFilter from "./SearchFilter";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import mockEmployees from "../data/employees.json";

const Dashboard = ({ onLogout }) => {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [genderFilter, setGenderFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [stateFilter, setStateFilter] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;
  const navigate = useNavigate();

  // Load employees once on mount
  useEffect(() => {
    const storedEmployees = JSON.parse(localStorage.getItem("employees"));
    if (storedEmployees && storedEmployees.length > 0) {
      setEmployees(storedEmployees);
    } else {
      const initializedMock = mockEmployees.map((emp) => ({
        ...emp,
        id: uuidv4(),
      }));
      setEmployees(initializedMock);
      localStorage.setItem("employees", JSON.stringify(initializedMock));
    }
    simulateLoading();
  }, []);

  const simulateLoading = () => {
    setTimeout(() => setIsLoading(false), 1200);
  };

  // Save to localStorage whenever employees change + re-apply filters
  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
    applyFilters();
  }, [employees]);

  const applyFilters = () => {
    let filtered = [...employees]; // always start from full list

    if (searchTerm.trim()) {
      filtered = filtered.filter((emp) =>
        emp.fullName.toLowerCase().includes(searchTerm.toLowerCase().trim())
      );
    }

    if (genderFilter) {
      filtered = filtered.filter((emp) => emp.gender === genderFilter);
    }

    if (statusFilter) {
      const isActive = statusFilter === "Active";
      filtered = filtered.filter((emp) => emp.active === isActive);
    }

    if (stateFilter) {
      filtered = filtered.filter((emp) => emp.state === stateFilter);
    }

    setFilteredEmployees(filtered);
    setCurrentPage(1); // Reset to page 1 when filters change
  };

  // Re-run filters when any filter value changes
  useEffect(() => {
    applyFilters();
  }, [searchTerm, genderFilter, statusFilter, stateFilter]);

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentEmployees = filteredEmployees.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleAddEmployee = () => {
    setSelectedEmployee(null);
    setShowForm(true);
  };

  const handleEditEmployee = (emp) => {
    setSelectedEmployee(emp);
    setShowForm(true);
  };

  const handleSaveEmployee = (employee) => {
    setIsLoading(true);
    setTimeout(() => {
      if (selectedEmployee) {
        // Edit
        setEmployees(
          employees.map((e) => (e.id === employee.id ? employee : e))
        );
      } else {
        // Add
        employee.id = uuidv4();
        setEmployees([...employees, employee]);
      }
      setShowForm(false);
      setSelectedEmployee(null);
      setIsLoading(false);
    }, 800);
  };

  const handleDeleteEmployee = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees(employees.filter((emp) => emp.id !== id));
    }
  };

  const handleToggleActive = (id) => {
    setEmployees(
      employees.map((emp) =>
        emp.id === id ? { ...emp, active: !emp.active } : emp
      )
    );
  };

  const handlePrint = () => {
    window.print();
  };
  const handleLogoutClick = () => {
    onLogout();
    navigate("/login");
  };
  const handleCloseForm = () => {
    setShowForm(false);
    setSelectedEmployee(null);
  };

  const totalEmployees = employees.length;
  const activeCount = employees.filter((emp) => emp.active).length;
  const inactiveCount = totalEmployees - activeCount;

  return (
    <Container className="p-10" style={{ padding: "50px" }}>
      <div className="dashboard-header">
        <h2 className="dashboard-title">Employee Management Dashboard</h2>
        <button className="logout-btn" onClick={handleLogoutClick}>
          Logout
        </button>
      </div>
      <div className="stats-row">
        <div>
          <div className="stat-card">
            <div className="stat-title">Total Employees</div>
            <div className="stat-value">{totalEmployees}</div>
          </div>
          <div
            style={{
              fontSize: "0.95rem",
              color: "#c7d2fe",
              marginTop: "0.5rem",
            }}
          >
            Active: {activeCount} • Inactive: {inactiveCount}
          </div>
        </div>

        <div className="action-buttons">
          <button className="btn-neon btn-add" onClick={handleAddEmployee}>
            + Add Employee
          </button>
          <button className="btn-neon btn-print" onClick={handlePrint}>
            Print List
          </button>
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "400px 1fr",
          gap: "2rem",
        }}
      >
        <div className="filter-sidebar">
          <SearchFilter
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            genderFilter={genderFilter}
            onGenderChange={setGenderFilter}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            stateFilter={stateFilter}
            onStateChange={setStateFilter}
          />
        </div>
        {/* </Col> */}

        <div md={9} lg={9}>
          {isLoading ? (
            <div className="text-center py-5">
              <Spinner animation="border" variant="primary" />
              <p className="mt-3">Loading employees...</p>
            </div>
          ) : filteredEmployees.length === 0 ? (
            <div className="text-center py-5 bg-light rounded border">
              <h4>No employees found</h4>
              <p>Try adjusting your filters or add a new employee</p>
            </div>
          ) : (
            <div className="employee-grid">
              <EmployeeList
                employees={currentEmployees}
                onEdit={handleEditEmployee}
                onDelete={handleDeleteEmployee}
                onToggleActive={handleToggleActive}
              />
              {totalPages > 1 && (
                <div
                  className="pagination-container"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: "1.2rem",
                    margin: "0.5rem 0",
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    className="pagination-arrow"
                    onClick={() => paginate(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                  >
                    ← Prev
                  </button>

                  <span className="pagination-current">
                    Page <strong>{currentPage}</strong> of {totalPages}
                  </span>

                  <button
                    className="pagination-arrow"
                    onClick={() =>
                      paginate(Math.min(totalPages, currentPage + 1))
                    }
                    disabled={currentPage === totalPages}
                  >
                    Next →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      {/* {showForm && ( */}
      <Modal
        show={showForm}
        onHide={handleCloseForm}
        size="lg"
        centered
        backdrop="static"
        keyboard={false}
      >
        <Modal.Body className="p-0">
          <EmployeeForm
            employee={selectedEmployee}
            onSave={handleSaveEmployee}
            onCancel={handleCloseForm}
            isLoading={isLoading}
          />
        </Modal.Body>
      </Modal>
      {/* )} */}
    </Container>
  );
};

export default Dashboard;
