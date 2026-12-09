import { employees } from "../data/employees";
import type { Employee } from "../models/Employee";

let employeeList: Employee[] = employees.map((employee) => ({
  ...employee,
}));

const departments = [
  ...new Set(employees.map((employee) => employee.department)),
];

export const employeeRepo = {
  getEmployees(): Employee[] {
    return employeeList.map((employee) => ({ ...employee }));
  },

  getDepartments(): string[] {
    return [...departments];
  },

  createEmployee(employee: Employee): Employee {
    const newEmployee = { ...employee };
    employeeList = [...employeeList, newEmployee];

    return { ...newEmployee };
  },
};