export interface EmployeeSearchCondition {
  employeeName?: string;
  employeeNo?: string;
  departmentName?: string;
}

export interface DepartmentTreeItem {
  departmentCode: string;
  departmentName: string;
  children?: DepartmentTreeItem[];
}

export interface EmployeeSearchItem {
  employeeId: string;
  employeeNo: string;
  employeeName: string;
  departmentCode: string;
  departmentName: string;
  positionName?: string;
  email?: string;
}

export interface EmployeeSearchResult {
  items: EmployeeSearchItem[];
  totalCount: number;
}

