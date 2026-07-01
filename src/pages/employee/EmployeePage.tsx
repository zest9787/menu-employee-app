import { useMemo, useState } from 'react';
import { Button, Card, Descriptions, Empty, Space, Tag, Typography } from 'antd';
import {
  SearchOutlined,
  TeamOutlined,
  UserOutlined,
  UserSwitchOutlined
} from '@ant-design/icons';
import { AgGridReact } from 'ag-grid-react';
import type { ColDef } from 'ag-grid-community';
import { EmployeeSearchModal } from '@company/common-ui-module';
import {
  fetchDepartmentTree,
  fetchEmployees,
  fetchEmployeesByDepartment
} from './employeeSearchApi';
import type { DepartmentTreeItem, EmployeeSearchItem } from './employeeSearchTypes';
import './EmployeePage.css';

const singleSearchFields = [
  { name: 'employeeName', label: '사원명', placeholder: '사원명' },
  { name: 'employeeNo', label: '사번', placeholder: '사번' },
  { name: 'departmentName', label: '부서명', placeholder: '부서명' }
];

const evaluationSearchFields = [
  { name: 'employeeName', label: '사원명', placeholder: '이름 검색' },
  { name: 'departmentName', label: '부서', placeholder: '부서명 검색' }
];

const singleEmployeeColumnDefs: ColDef<EmployeeSearchItem>[] = [
  { headerName: '사번', field: 'employeeNo', width: 120 },
  { headerName: '사원명', field: 'employeeName', width: 130 },
  { headerName: '부서명', field: 'departmentName', flex: 1, minWidth: 140 },
  { headerName: '직위', field: 'positionName', width: 110 },
  { headerName: '이메일', field: 'email', flex: 1, minWidth: 180 }
];

const evaluationEmployeeColumnDefs: ColDef<EmployeeSearchItem>[] = [
  { headerName: '사번', field: 'employeeNo', width: 110 },
  { headerName: '사원명', field: 'employeeName', width: 130 },
  { headerName: '부서', field: 'departmentName', flex: 1, minWidth: 150 },
  { headerName: '직위', field: 'positionName', width: 110 }
];

const evaluationSelectedColumnDefs: ColDef<EmployeeSearchItem>[] = [
  { headerName: '사원명', field: 'employeeName', width: 120 },
  { headerName: '부서', field: 'departmentName', flex: 1, minWidth: 130 }
];

export function EmployeePage() {
  const [singleOpen, setSingleOpen] = useState(false);
  const [multipleOpen, setMultipleOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeSearchItem | null>(null);
  const [selectedEmployees, setSelectedEmployees] = useState<EmployeeSearchItem[]>([]);
  const selectedEmployeeColumnDefs = useMemo<ColDef<EmployeeSearchItem>[]>(
    () => [
      { headerName: '사번', field: 'employeeNo', width: 120 },
      { headerName: '사원명', field: 'employeeName', width: 140 },
      { headerName: '부서', field: 'departmentName', flex: 1, minWidth: 150 }
    ],
    []
  );

  return (
    <div className="employee-page">
      <div className="employee-page__header">
        <div>
          <Typography.Text className="employee-page__eyebrow">Employee Directory</Typography.Text>
          <Typography.Title level={2} className="employee-page__title">
            사원 관리
          </Typography.Title>
        </div>
        <Space size={10} wrap>
          <Tag className="employee-page__summary" icon={<UserOutlined />}>
            단건 {selectedEmployee ? 1 : 0}
          </Tag>
          <Tag className="employee-page__summary" icon={<TeamOutlined />}>
            다건 {selectedEmployees.length}
          </Tag>
        </Space>
      </div>

      <div className="employee-page__grid">
        <Card
          className="employee-page__panel"
          title={
            <span className="employee-page__panel-title">
              <UserSwitchOutlined />
              단건 선택
            </span>
          }
          extra={
            <Button type="primary" icon={<SearchOutlined />} onClick={() => setSingleOpen(true)}>
              사원 검색
            </Button>
          }
        >
          {selectedEmployee ? (
            <Descriptions
              className="employee-page__descriptions"
              bordered
              column={1}
              size="middle"
            >
              <Descriptions.Item label="사번">
                {selectedEmployee.employeeNo}
              </Descriptions.Item>
              <Descriptions.Item label="사원명">
                {selectedEmployee.employeeName}
              </Descriptions.Item>
              <Descriptions.Item label="부서">
                {selectedEmployee.departmentName}
              </Descriptions.Item>
              <Descriptions.Item label="이메일">
                {selectedEmployee.email}
              </Descriptions.Item>
            </Descriptions>
          ) : (
            <Empty
              className="employee-page__empty"
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="선택된 사원이 없습니다"
            />
          )}
        </Card>

        <Card
          className="employee-page__panel employee-page__panel--wide"
          title={
            <span className="employee-page__panel-title">
              <TeamOutlined />
              다건 선택
            </span>
          }
          extra={
            <Button icon={<SearchOutlined />} onClick={() => setMultipleOpen(true)}>
              여러 사원 선택
            </Button>
          }
        >
          <div className="ag-theme-quartz employee-page__table-grid">
            <AgGridReact<EmployeeSearchItem>
              rowData={selectedEmployees}
              columnDefs={selectedEmployeeColumnDefs}
              getRowId={({ data }) => data.employeeId}
              overlayNoRowsTemplate="선택된 사원이 없습니다"
            />
          </div>
        </Card>
      </div>

      <EmployeeSearchModal
        open={singleOpen}
        searchFields={singleSearchFields}
        employeeColumnDefs={singleEmployeeColumnDefs}
        fetchEmployees={fetchEmployees}
        fetchDepartmentTree={fetchDepartmentTree}
        fetchEmployeesByDepartment={fetchEmployeesByDepartment}
        getEmployeeRowId={(employee: EmployeeSearchItem) => employee.employeeId}
        getEmployeeDisplayText={(employee: EmployeeSearchItem) =>
          `${employee.employeeName} · ${employee.departmentName}`
        }
        getDepartmentKey={(department: DepartmentTreeItem) => department.departmentCode}
        getDepartmentTitle={(department: DepartmentTreeItem) => department.departmentName}
        getDepartmentChildren={(department: DepartmentTreeItem) => department.children}
        onCancel={() => setSingleOpen(false)}
        onConfirm={(employees) => {
          setSelectedEmployee(employees[0] ?? null);
          setSingleOpen(false);
        }}
      />

      <EmployeeSearchModal
        open={multipleOpen}
        multiple
        title="평가 대상 사원 선택"
        searchFields={evaluationSearchFields}
        employeeColumnDefs={evaluationEmployeeColumnDefs}
        selectedColumnDefs={evaluationSelectedColumnDefs}
        fetchEmployees={fetchEmployees}
        fetchDepartmentTree={fetchDepartmentTree}
        fetchEmployeesByDepartment={fetchEmployeesByDepartment}
        getEmployeeRowId={(employee: EmployeeSearchItem) => employee.employeeId}
        getEmployeeDisplayText={(employee: EmployeeSearchItem) =>
          `${employee.employeeName} · ${employee.departmentName}`
        }
        getDepartmentKey={(department: DepartmentTreeItem) => department.departmentCode}
        getDepartmentTitle={(department: DepartmentTreeItem) => department.departmentName}
        getDepartmentChildren={(department: DepartmentTreeItem) => department.children}
        onCancel={() => setMultipleOpen(false)}
        onConfirm={(employees) => {
          setSelectedEmployees(employees);
          setMultipleOpen(false);
        }}
      />
    </div>
  );
}
