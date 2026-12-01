import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class EmployeeService {
    http = inject(HttpClient)
    url = 'http://localhost:8000/api/emplyoees'

    findAll() {
        return this.http.get(this.url)
    }
}
