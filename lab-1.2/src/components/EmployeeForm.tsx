import type { Employee } from "../Employee";
import { useForm } from "../hooks/useForm";
import { employeeService } from "../services/employeeService";

interface EmployeeFormProps {
  departments: string[];
  onAddEmployee: (employee: Employee) => void;
}

export function EmployeeForm({
  departments,
  onAddEmployee,
}: EmployeeFormProps) {
  const { values, errors, setValue, handleSubmit } = useForm<Employee>(
    {
      firstName: "",
      lastName: "",
      department: "",
    },
    employeeService.createEmployee,
    onAddEmployee
  );

  return (
    <section>
      <h2>Add Employee</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="firstName">First Name</label>
          <input
            id="firstName"
            value={values.firstName}
            onChange={(event) => setValue("firstName", event.target.value)}
          />
          {errors.firstName && (
            <p role="alert">{errors.firstName}</p>
          )}
        </div>

        <div>
          <label htmlFor="lastName">Last Name (optional)</label>
          <input
            id="lastName"
            value={values.lastName ?? ""}
            onChange={(event) => setValue("lastName", event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="department">Department</label>
          <select
            id="department"
            value={values.department}
            onChange={(event) => setValue("department", event.target.value)}
          >
            <option value="">Select a department</option>
            {departments.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
          {errors.department && (
            <p role="alert">{errors.department}</p>
          )}
        </div>

        <button type="submit">Add Employee</button>
      </form>
    </section>
  );
}