import { useState } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";
import { Layout } from "./components/Layout";
import { Employees } from "./components/Employees";
import { Organization } from "./components/Organization";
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
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/employees" replace />} />

          <Route
            path="employees"
            element={
              <Employees
                employees={employeeList}
                departments={departments}
                onAddEmployee={addEmployee}
              />
            }
          />

          <Route path="organization" element={<Organization />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;