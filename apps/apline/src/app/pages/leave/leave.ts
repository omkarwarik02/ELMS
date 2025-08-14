import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { EmployeeService } from '../../services/employee/employeeService';
import { CheckboxModule } from 'primeng/checkbox';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { LeaveModel } from '../../model/employee.model/employee.model';
import { MessageService } from 'primeng/api';
import { Router } from '@angular/router'; // Inject Router
import { TabsModule } from 'primeng/tabs';
@Component({
  standalone: true,
  selector: 'app-leave',
  templateUrl: './leave.html',
  styleUrl: './leave.scss',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TableModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    CheckboxModule,
    TagModule,
    ToastModule,
    TabsModule
     // Use TabViewModule instead of TabsModule
  ],
  providers: [MessageService]
})
export class Leave implements OnInit {
  private employeeService = inject(EmployeeService);
  private messageService = inject(MessageService);
  private router = inject(Router);

  addLeaveDialogVisible = false;
  approvlleavelist: LeaveModel[] = []; // Corrected to use LeaveModel
  leaveobj: LeaveModel[] = [];
  newLeave: LeaveModel = new LeaveModel();
  empId: number | null = null;
  loadingLeaves = false;
  loadingSubmit = false;

  toggleApproval(leave: LeaveModel) {
    this.loadingSubmit = true;

    // Invert the isApproved status
    leave.isApproved = !leave.isApproved;


   
  }

  ngOnInit(): void {
    const storedId = localStorage.getItem('employeeId');
    if (!storedId) {
      console.error("No employeeId found in localStorage. Redirecting to login.");
      this.messageService.add({
        severity: 'error',
        summary: 'Authentication Error',
        detail: 'You must log in first.'
      });
      this.router.navigateByUrl('/login');
      return;
    }

    this.empId = Number(storedId);
    console.log("Loaded Employee ID:", this.empId);

    // Load both personal and approval leaves after successful authentication
    this.loadLeaves();
    this.loadLeavesForApproval();
  }

  loadLeaves() {
    if (!this.empId) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Employee ID is missing, please re-login.'
      });
      return;
    }
    this.loadingLeaves = true;
    this.employeeService.getAllLeaveByEmpId(this.empId).subscribe({
      next: (res) => {
        this.loadingLeaves = false;
        console.log("Fetched Leaves:", res.data);
        this.leaveobj = res.data || [];
      },
      error: (err) => {
        this.loadingLeaves = false;
        console.error('Error loading leaves:', err);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Unable to fetch leaves.'
        });
      }
    });
  }

  loadLeavesForApproval() {
    if (!this.empId) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Employee ID is missing, please re-login.'
      });
      return;
    }
    this.employeeService.GetLeavesForApprovalBySuperwiserId(this.empId).subscribe({
      next: (result: any) => {
        // Assuming the API returns a similar structure to LeaveResponseModel
        this.approvlleavelist = result.data || [];
      },
      error: (err) => {
        console.error('Error loading leaves for approval:', err);
      }
    });
  }

  showAddDialog() {
    if (!this.empId) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Employee ID is missing, please re-login.'
      });
      return;
    }
    this.newLeave = new LeaveModel();
    this.newLeave.employeeId = this.empId;
    this.addLeaveDialogVisible = true;
  }

  submitLeave() {
    if (!this.newLeave.fromDate || !this.newLeave.toDate) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Validation',
        detail: 'Please select both From and To dates.'
      });
      return;
    }
    const from = new Date(this.newLeave.fromDate);
    const to = new Date(this.newLeave.toDate);
    if (to < from) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Validation',
        detail: 'The "To" date cannot be before the "From" date.'
      });
      return;
    }
    this.loadingSubmit = true;
    const diffTime = Math.abs(to.getTime() - from.getTime());
    this.newLeave.noOfDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    this.employeeService.onAddLeave(this.newLeave).subscribe({
      next: () => {
        this.loadingSubmit = false;
        this.messageService.add({
          severity: 'success',
          summary: 'Leave Added',
          detail: 'Your leave request has been submitted.'
        });
        this.addLeaveDialogVisible = false;
        this.loadLeaves();
      },
      error: (err) => {
        this.loadingSubmit = false;
        console.error('Error adding leave:', err);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Unable to add leave.'
        });
      }
    });
  }
}
