import type { FormEvent } from "react";
import type { Employee } from "../Employee";
import { useFormInput } from "../hooks/useFormInput";
import { employeeService } from "../services/employeeService";

interface EmployeeFormProps {
  departments: string[];
  onAddEmployee: (employee: Employee) => void;
}

export function EmployeeForm({
  departments,
  onAddEmployee,
}: EmployeeFormProps) {
  const firstName = useFormInput();
  const lastName = useFormInput();
  const department = useFormInput();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    firstName.clearMessage();
    lastName.clearMessage();
    department.clearMessage();

    const result = employeeService.createEmployee({
      firstName: firstName.value,
      lastName: lastName.value,
      department: department.value,
    });

    if (!result.success) {
      firstName.validate(() => result.errors.firstName);
      department.validate(() => result.errors.department);
      return;
    }

    onAddEmployee(result.employee);

    firstName.reset();
    lastName.reset();
    department.reset();
  }

  return (
    <section>
      <h2>Add Employee</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="firstName">First Name</label>
          <input
            id="firstName"
            value={firstName.value}
            onChange={(event) => firstName.setValue(event.target.value)}
          />
          {firstName.message && (
            <p role="alert">{firstName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="lastName">Last Name (optional)</label>
          <input
            id="lastName"
            value={lastName.value}
            onChange={(event) => lastName.setValue(event.target.value)}
          />
          {lastName.message && (
            <p role="alert">{lastName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="department">Department</label>
          <select
            id="department"
            value={department.value}
            onChange={(event) => department.setValue(event.target.value)}
          >
            <option value="">Select a department</option>
            {departments.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
          {department.message && (
            <p role="alert">{department.message}</p>
          )}
        </div>

        <button type="submit">Add Employee</button>
      </form>
    </section>
  );
}