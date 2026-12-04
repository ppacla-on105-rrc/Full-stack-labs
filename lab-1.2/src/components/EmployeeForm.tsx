import { useState } from "react";
import type { FormEvent } from "react";
import type { Employee } from "../Employee";

interface EmployeeFormProps {
  departments: string[];
  onAddEmployee: (employee: Employee) => void;
}

export function EmployeeForm({
  departments,
  onAddEmployee,
}: EmployeeFormProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [department, setDepartment] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors([]);

    const messages: string[] = [];

    if (firstName.trim().length < 3) {
      messages.push("First name must have at least three characters.");
    }

    if (!departments.includes(department)) {
      messages.push("Please select an existing department.");
    }

    if (messages.length > 0) {
      setErrors(messages);
      return;
    }

    onAddEmployee({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      department,
    });

    setFirstName("");
    setLastName("");
    setDepartment("");
  }

  return (
    <section>
      <h2>Add Employee</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="firstName">First Name</label>
          <input
            id="firstName"
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="lastName">Last Name (optional)</label>
          <input
            id="lastName"
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="department">Department</label>
          <select
            id="department"
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
          >
            <option value="">Select a department</option>
            {departments.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        {errors.length > 0 && (
          <ul role="alert">
            {errors.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        )}

        <button type="submit">Add Employee</button>
      </form>
    </section>
  );
}