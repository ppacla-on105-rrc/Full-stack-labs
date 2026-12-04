import { employeeRepo } from "../repositories/employeeRepo";
import type { Employee } from "../Employee";

interface EmployeeErrors {
  firstName: string;
  department: string;
}

type CreateEmployeeResult =
  | { success: true; employee: Employee }
  | { success: false; errors: EmployeeErrors };

export const employeeService = {
  validateEmployee(employee: Employee): EmployeeErrors {
    const errors: EmployeeErrors = {
      firstName: "",
      department: "",
    };

    if (employee.firstName.trim().length < 3) {
      errors.firstName = "First name must have at least three characters.";
    }

    if (!employeeRepo.getDepartments().includes(employee.department)) {
      errors.department = "Please select an existing department.";
    }

    return errors;
  },

  createEmployee(employee: Employee): CreateEmployeeResult {
    const errors = employeeService.validateEmployee(employee);

    if (errors.firstName || errors.department) {
      return { success: false, errors };
    }

    const newEmployee = employeeRepo.createEmployee({
      ...employee,
      firstName: employee.firstName.trim(),
      lastName: employee.lastName?.trim(),
    });

    return { success: true, employee: newEmployee };
  },
};