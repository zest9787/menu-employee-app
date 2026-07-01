import axios from 'axios';
import type {
  DepartmentTreeItem,
  EmployeeSearchCondition,
  EmployeeSearchItem,
  EmployeeSearchResult
} from './employeeSearchTypes';

const ENABLE_MOCKS = import.meta.env.DEV && import.meta.env.VITE_ENABLE_MOCKS !== 'false';
const API_BASE_URL = ENABLE_MOCKS ? '' : import.meta.env.VITE_API_BASE_URL;

const employeeApi = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

export async function fetchEmployees(
  condition: EmployeeSearchCondition
): Promise<EmployeeSearchItem[]> {
  const response = await employeeApi.get<EmployeeSearchResult>('/api/employees/search', {
    params: condition
  });

  return response.data.items;
}

export async function fetchDepartmentTree(): Promise<DepartmentTreeItem[]> {
  const response = await employeeApi.get<{ items: DepartmentTreeItem[] }>(
    '/api/departments/tree'
  );

  return response.data.items;
}

export async function fetchEmployeesByDepartment(
  department: DepartmentTreeItem
): Promise<EmployeeSearchItem[]> {
  const response = await employeeApi.get<EmployeeSearchResult>('/api/employees/search', {
    params: {
      departmentCode: department.departmentCode
    }
  });

  return response.data.items;
}

