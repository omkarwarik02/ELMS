import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { APIResponseModel, DepartmentModel, DeptList, LeaveModel, LeaveResponseModel, LoginModel, LoginResponse, RoleModel } from '../../model/employee.model/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  onUpdateLeave(leave: LeaveModel) {
    throw new Error('Method not implemented.');
  }
  http = inject(HttpClient);

  onLogin(obj: LoginModel): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(
      'https://freeapi.miniprojectideas.com/api/EmployeeLeave/Login',
      obj,
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
  }

  getAllEmployees(): Observable<APIResponseModel> {
    return this.http.get<APIResponseModel>('https://freeapi.miniprojectideas.com/api/EmployeeLeave/GetEmployees');
  }

  getDept(): Observable<DeptList[]> {
    return this.http.get<DepartmentModel>('https://freeapi.miniprojectideas.com/api/EmployeeLeave/GetEmployees').pipe(
      map((res: DepartmentModel) => res.data)
    );
  }

  getRole(): Observable<RoleModel> {
    return this.http.get<RoleModel>('https://freeapi.miniprojectideas.com/api/EmployeeLeave/GetAllRoles');
  }

  onSaveEmployee(obj: any) {
    return this.http.post('https://freeapi.miniprojectideas.com/api/EmployeeLeave/CreateEmployee', obj);
  }

  onAddLeave(obj: any) {
    return this.http.post('https://freeapi.miniprojectideas.com/api/EmployeeLeave/AddLeave', obj);
  }

  getAllLeaveByEmpId(empId: number): Observable<LeaveResponseModel> {
    return this.http.get<LeaveResponseModel>(
      'https://freeapi.miniprojectideas.com/api/EmployeeLeave/GetAllLeavesByEmployeeId?id=' + empId
    );
  }
  GetLeavesForApprovalBySuperwiserId(empId:number): Observable<APIResponseModel>{
    return this.http.get<APIResponseModel>("https://freeapi.miniprojectideas.com/api/EmployeeLeave/GetLeavesForApprovalBySuperwiserId?id="+ empId);
  }
}
