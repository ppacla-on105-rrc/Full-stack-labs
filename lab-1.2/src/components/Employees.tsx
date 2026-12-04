import { EmployeeForm } from "./EmployeeForm";
import type { Employee } from "../Employee";

interface EmployeesProps {
  employees: Employee[];
  departments: string[];
  onAddEmployee: (employee: Employee) => void;
}

export function Employees({
  employees,
  departments,
  onAddEmployee,
}: EmployeesProps) {
  return (
    <>
      {departments.map((department) => (
        <section key={department}>
          <h2>{department}</h2>

          {employees
            .filter((employee) => employee.department === department)
            .map((employee, index) => (
              <p key={`${department}-${index}`}>
                {employee.firstName} {employee.lastName}
              </p>
            ))}
        </section>
      ))}

      <EmployeeForm
        departments={departments}
        onAddEmployee={onAddEmployee}
      />
    </>
  );
}