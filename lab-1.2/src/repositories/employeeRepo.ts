import type { Employee } from "../Employee";

interface EmployeeErrors {
  firstName: string;
  lastName?: string;
  department: string;
}

type CreateEmployeeResult =
  | { success: true; data: Employee }
  | { success: false; errors: EmployeeErrors };

const apiUrl = "http://localhost:3000/api/employees";

export const employeeRepo = {
  async getEmployees(): Promise<Employee[]> {
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error("Unable to load employees.");
    }

    return response.json();
  },

  async getDepartments(): Promise<string[]> {
    const response = await fetch(`${apiUrl}/departments`);

    if (!response.ok) {
      throw new Error("Unable to load departments.");
    }

    return response.json();
  },

  async createEmployee(employee: Employee): Promise<CreateEmployeeResult> {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(employee),
    });

    if (!response.ok && response.status !== 400) {
      throw new Error("Unable to create employee.");
    }

    return response.json();
  },
};