// src/app/model/employee.model/employee.model.ts

export class LoginModel {
  emailId: string;
  password: string;

  constructor() {
    this.emailId = '';
    this.password = '';
  }
}

export interface LoginResponseData {
  employeeName?: string;
  employeeId?: string;
  token?: string;
  departmentName?: string;
  // Add any other properties here based on actual API response
}

export interface LoginResponse {
  message: string;
  result: boolean;
  data?: LoginResponseData;
}
export interface APIResponseModel {
  messege: string;
  result: boolean;
  data: EmployeeList[];
  totalCount: number;
}

export interface EmployeeList {
  employeeId: number;
  employeeName: string;
  deptId: number;
  deptName?: string;
  contactNo: number;
  emailId: string;
  role: string;
}
export interface DepartmentModel {
  message: string;
  result: boolean;
  data: DeptList[];
}
export interface DeptList {
  deptId: number;
  deptName: string;
  deptHeadName: string;
  deptHeadEmpId: number;
  createdDate: null;
}
export interface RoleModel {
  message: string;
  result: boolean;
  data: string[];
}
export class EmployeeCModel {
  employeeId: number;
  employeeName: string;
  contactNo: string;
  emailId: string;
  deptId: string;
  password: string;
  gender: string;
  role: string;

  constructor() {
    this.contactNo = '';
    this.deptId = '';
    this.emailId = '';
    this.employeeId = 0;
    this.employeeName = '';
    this.gender = '';
    this.role = '';
    this.password = '';
  }
}

export class LeaveModel {
  leaveId: number;
  employeeId: number;
  fromDate: string;
  toDate: string;
  noOfDays: number;
  leaveType: string;
  details: string;
  isApproved: boolean;
  approvedDate: string | null;

  constructor() {
    this.leaveId = 0;
    this.employeeId = 0;
    this.fromDate = '';
    this.toDate = '';
    this.noOfDays = 0;
    this.leaveType = '';
    this.details = '';
    this.isApproved = false;
    this.approvedDate = null;
  }
}

export interface LeaveResponseModel {
     message: string,
  result: true,
  data: LeaveModel[]
}
