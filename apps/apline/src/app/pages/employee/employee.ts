import { Component, inject, OnInit } from '@angular/core';
import { TableModule } from 'primeng/table';
import {  CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee/employeeService';
import {
  APIResponseModel,
  DeptList,
  EmployeeCModel,
  EmployeeList,
  RoleModel,
} from '../../model/employee.model/employee.model';
import { ProgressSpinner } from 'primeng/progressspinner';
import { ButtonModule } from 'primeng/button';
import { Dialog } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';

import { FormsModule } from '@angular/forms';
import { Select } from 'primeng/select';


import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [
    
    TableModule,
    CommonModule,
    ProgressSpinner,
    ButtonModule,
    Dialog,
    InputTextModule,
    FormsModule,
    Select
    
  ],
  templateUrl: './employee.html',
  styleUrl: './employee.scss',
})
export class Employee implements OnInit {
  employeeService = inject(EmployeeService);
  private http = inject(HttpClient);
  employeeList: EmployeeList[] = [];
  deptList: DeptList[]=[]
  selectedDept: DeptList | undefined;
  roles:string[] = [];
  selectedRole ='';
  
  employeeObj:EmployeeCModel = new EmployeeCModel();
  ngOnInit(): void {
    this.getEmployee();
    this.employeeService.getDept().subscribe({
      next:(data:DeptList[])=>{
        this.deptList=data;
        this.employeeService.getRole().subscribe({
          next:(res:RoleModel)=>{
            this.roles = res.data;
          },
          error:(err)=>{
            console.error('Error fetching roles:', err);
          }
        })
        
      }
    })
    
  }
  getEmployee() {
    this.employeeService.getAllEmployees().subscribe({
      next: (response: APIResponseModel) => {
        this.employeeList = response.data;
      },
    });
  }

  visible = false;

  showDialog() {
    this.visible = true;
  }
  onSaveEmployee(){
    this.employeeService.onSaveEmployee(this.employeeObj).subscribe({
      next:(result:any)=>{
        if(result.result){
          this.getEmployee()
          this.employeeList.unshift({
          ...this.employeeObj,
          deptId: Number(this.employeeObj.deptId),
          contactNo: Number(this.employeeObj.contactNo),
          deptName: this.selectedDept?.deptName || 'N/A'
        });
        }else{
          alert(result.message)
        }
        
      },
     
    })
  }
  onEdit(item:any){
    item.isEditable = true;
  }
  onSave(item:any){
    item.isEditable =false; 
  }
  onCancel(item:any){
    item.isEditable =false; 
  }
  
}
