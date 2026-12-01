import { Component, inject } from '@angular/core';
import { EmployeeService } from '../shared/employee-service';

@Component({
  imports: [],
  selector: 'app-employee-component',
  styleUrl: './employee-component.css',
  templateUrl: './employee-component.html',
})
export class EmployeeComponent {
  employeeService = inject(EmployeeService)

  ngOnInit() {
    this.getEmployees()
  }
  getEmployees() {
    this.employeeService.findAll().subscribe({
      next: (res:any) => {
        console.log(res)
      },
      error: () => {}
    })
  }
}
