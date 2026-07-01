import type { DepartmentTreeItem, EmployeeSearchItem } from '../pages/employee/employeeSearchTypes';

export const departments: DepartmentTreeItem[] = [
  {
    departmentCode: 'HQ',
    departmentName: '본사',
    children: [
      {
        departmentCode: 'HR',
        departmentName: '인사팀'
      },
      {
        departmentCode: 'FIN',
        departmentName: '재무팀'
      }
    ]
  },
  {
    departmentCode: 'TECH',
    departmentName: '기술본부',
    children: [
      {
        departmentCode: 'PLATFORM',
        departmentName: '플랫폼개발팀'
      },
      {
        departmentCode: 'PRODUCT',
        departmentName: '제품개발팀'
      },
      {
        departmentCode: 'QA',
        departmentName: '품질관리팀'
      }
    ]
  },
  {
    departmentCode: 'SALES',
    departmentName: '영업본부',
    children: [
      {
        departmentCode: 'DOMESTIC',
        departmentName: '국내영업팀'
      },
      {
        departmentCode: 'GLOBAL',
        departmentName: '해외영업팀'
      }
    ]
  }
];

export const employees: EmployeeSearchItem[] = [
  {
    employeeId: 'EMP-1001',
    employeeNo: '1001',
    employeeName: '김서연',
    departmentCode: 'HR',
    departmentName: '인사팀',
    positionName: '팀장',
    email: 'seoyeon.kim@company.com'
  },
  {
    employeeId: 'EMP-1002',
    employeeNo: '1002',
    employeeName: '박민준',
    departmentCode: 'HR',
    departmentName: '인사팀',
    positionName: '매니저',
    email: 'minjun.park@company.com'
  },
  {
    employeeId: 'EMP-1101',
    employeeNo: '1101',
    employeeName: '이하윤',
    departmentCode: 'FIN',
    departmentName: '재무팀',
    positionName: '책임',
    email: 'hayun.lee@company.com'
  },
  {
    employeeId: 'EMP-2001',
    employeeNo: '2001',
    employeeName: '정도윤',
    departmentCode: 'PLATFORM',
    departmentName: '플랫폼개발팀',
    positionName: '수석',
    email: 'doyun.jung@company.com'
  },
  {
    employeeId: 'EMP-2002',
    employeeNo: '2002',
    employeeName: '최지우',
    departmentCode: 'PLATFORM',
    departmentName: '플랫폼개발팀',
    positionName: '선임',
    email: 'jiwoo.choi@company.com'
  },
  {
    employeeId: 'EMP-2101',
    employeeNo: '2101',
    employeeName: '한유진',
    departmentCode: 'PRODUCT',
    departmentName: '제품개발팀',
    positionName: '책임',
    email: 'yujin.han@company.com'
  },
  {
    employeeId: 'EMP-2102',
    employeeNo: '2102',
    employeeName: '오시현',
    departmentCode: 'PRODUCT',
    departmentName: '제품개발팀',
    positionName: '매니저',
    email: 'sihyun.oh@company.com'
  },
  {
    employeeId: 'EMP-2201',
    employeeNo: '2201',
    employeeName: '임나은',
    departmentCode: 'QA',
    departmentName: '품질관리팀',
    positionName: '선임',
    email: 'naeun.lim@company.com'
  },
  {
    employeeId: 'EMP-3001',
    employeeNo: '3001',
    employeeName: '강태오',
    departmentCode: 'DOMESTIC',
    departmentName: '국내영업팀',
    positionName: '팀장',
    email: 'taeo.kang@company.com'
  },
  {
    employeeId: 'EMP-3101',
    employeeNo: '3101',
    employeeName: '송아린',
    departmentCode: 'GLOBAL',
    departmentName: '해외영업팀',
    positionName: '책임',
    email: 'arin.song@company.com'
  }
];
