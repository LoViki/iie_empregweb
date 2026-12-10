/*
* File: employee-component.ts
* Author: Erős István
* Copyright: 2026, Erős István
* Group: Szoft II-E
* Date: 2026-12-10
* Github: https://github.com/erosistvan/
* Licenc: MIT
*/

import { Component, inject, signal } from '@angular/core';
import { EmployeeService } from '../shared/employee-service';

@Component({
  imports: [],
  selector: 'app-employee-component',
  styleUrl: './employee-component.css',
  templateUrl: './employee-component.html',
})
export class EmployeeComponent {
  employeeService = inject(EmployeeService)

  employeeList = signal<any[]>([])

  ngOnInit() {
    this.getEmployees()
  }
  getEmployees() {
    this.employeeService.findAll().subscribe({
      next: (res:any) => {
        console.log(res.data)
        this.employeeList.set(res.data)
      },
      error: () => {}
    })
  }
}
