import { employeeRepo } from "../repositories/employeeRepo";
import type { Employee } from "../Employee";

export const employeeService = {
  async createEmployee(employee: Employee) {
    return employeeRepo.createEmployee({
      firstName: employee.firstName.trim(),
      lastName: employee.lastName?.trim(),
      department: employee.department,
    });
  },
};