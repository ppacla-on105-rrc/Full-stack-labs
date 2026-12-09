import { employeeRepo } from "../repositories/employeeRepo";
import type { Employee } from "../models/Employee";

interface EmployeeErrors {
  firstName: string;
  lastName: string;
  department: string;
}

type CreateEmployeeResult =
  | { success: true; data: Employee }
  | { success: false; errors: EmployeeErrors };

export const employeeService = {
  getEmployees(): Employee[] {
    return employeeRepo.getEmployees();
  },

  getDepartments(): string[] {
    return employeeRepo.getDepartments();
  },

  createEmployee(input: unknown): CreateEmployeeResult {
    const body =
      typeof input === "object" && input !== null
        ? (input as Record<string, unknown>)
        : {};

    const errors: EmployeeErrors = {
      firstName: "",
      lastName: "",
      department: "",
    };

    const firstName =
      typeof body.firstName === "string" ? body.firstName.trim() : "";

    const department =
      typeof body.department === "string" ? body.department : "";

    const lastName =
      typeof body.lastName === "string" ? body.lastName.trim() : "";

    if (firstName.length < 3) {
      errors.firstName = "First name must have at least three characters.";
    }

    if (body.lastName !== undefined && typeof body.lastName !== "string") {
      errors.lastName = "Last name must be text.";
    }

    if (!employeeRepo.getDepartments().includes(department)) {
      errors.department = "Please select an existing department.";
    }

    if (errors.firstName || errors.lastName || errors.department) {
      return { success: false, errors };
    }

    const employee = employeeRepo.createEmployee({
      firstName,
      lastName,
      department,
    });

    return { success: true, data: employee };
  },
};