import { http, HttpResponse } from 'msw';
import { departments, employees } from './data';
import type { DepartmentTreeItem } from '../pages/employee/employeeSearchTypes';

function collectDepartmentCodes(departmentCode: string): string[] {
  const result = new Set<string>();

  const visit = (items: DepartmentTreeItem[]) => {
    items.forEach((item) => {
      if (item.departmentCode === departmentCode || result.has(item.departmentCode)) {
        result.add(item.departmentCode);
        item.children?.forEach((child) => result.add(child.departmentCode));
      }

      if (item.children) {
        visit(item.children);
      }
    });
  };

  const collectDescendants = (items: DepartmentTreeItem[]) => {
    items.forEach((item) => {
      if (result.has(item.departmentCode)) {
        item.children?.forEach((child) => {
          result.add(child.departmentCode);
          collectDescendants([child]);
        });
      } else if (item.children) {
        collectDescendants(item.children);
      }
    });
  };

  visit(departments);
  collectDescendants(departments);

  return [...result];
}

export const handlers = [
  http.get('*/api/departments/tree', () => {
    return HttpResponse.json({
      items: departments
    });
  }),

  http.get('*/api/employees/search', ({ request }) => {
    const url = new URL(request.url);
    const employeeName = url.searchParams.get('employeeName')?.trim();
    const employeeNo = url.searchParams.get('employeeNo')?.trim();
    const departmentName = url.searchParams.get('departmentName')?.trim();
    const departmentCode = url.searchParams.get('departmentCode')?.trim();
    const departmentCodes = departmentCode ? collectDepartmentCodes(departmentCode) : [];

    const items = employees.filter((employee) => {
      if (employeeName && !employee.employeeName.includes(employeeName)) {
        return false;
      }

      if (employeeNo && !employee.employeeNo.includes(employeeNo)) {
        return false;
      }

      if (departmentName && !employee.departmentName.includes(departmentName)) {
        return false;
      }

      if (departmentCodes.length > 0 && !departmentCodes.includes(employee.departmentCode)) {
        return false;
      }

      return true;
    });

    return HttpResponse.json({
      items,
      totalCount: items.length
    });
  })
];
