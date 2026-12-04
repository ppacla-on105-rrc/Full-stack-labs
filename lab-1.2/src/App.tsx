import { useState } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { EmployeeForm } from "./components/EmployeeForm";
import { employees } from "./employees";
import type { Employee } from "./Employee";

const departments = [
  ...new Set(employees.map((employee) => employee.department)),
];

function App() {
  const [employeeList, setEmployeeList] = useState<Employee[]>(employees);

  function addEmployee(employee: Employee) {
    setEmployeeList((currentEmployees) => [...currentEmployees, employee]);
  }

  return (
    <>
      <Header />

      <main>
        {departments.map((department) => (
          <section key={department}>
            <h2>{department}</h2>

            {employeeList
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
          onAddEmployee={addEmployee}
        />
      </main>

      <Footer />
    </>
  );
}

export default App;