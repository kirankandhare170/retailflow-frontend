
import apiClient from "./apiClient";

// Get all employees
const getEmployees = async (params = {}) => {
  const response = await apiClient.get("/employees", { params });
  return response.data;
};

// Get employee details
const getEmployeeById = async (employeeId) => {
  const response = await apiClient.get(`/employees/${employeeId}`);
  return response.data;
};

// Create an employee account
const createEmployee = async (employeeData) => {
  const response = await apiClient.post("/employees", employeeData);
  return response.data;
};

// Update employee information
const updateEmployee = async (employeeId, employeeData) => {
  const response = await apiClient.put(
    `/employees/${employeeId}`,
    employeeData
  );

  return response.data;
};

// Update employee role
const updateEmployeeRole = async (employeeId, role) => {
  const response = await apiClient.patch(
    `/employees/${employeeId}/role`,
    { role }
  );

  return response.data;
};

// Deactivate an employee
const deactivateEmployee = async (employeeId) => {
  const response = await apiClient.delete(
    `/employees/${employeeId}`
  );

  return response.data;
};

// Assign employee to a store
const assignEmployeeToStore = async (employeeId, storeId) => {
  const response = await apiClient.post(
    `/employees/${employeeId}/stores`,
    { storeId }
  );

  return response.data;
};

const employeeService = {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  updateEmployeeRole,
  deactivateEmployee,
  assignEmployeeToStore
};

export default employeeService;
