import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";
import type { Employee } from "./Employee";
import { Layout } from "./components/Layout";
import { Employees } from "./components/Employees";
import { Organization } from "./components/Organization";
import { employeeRepo } from "./repositories/employeeRepo";

function App() {
  const [employeeList, setEmployeeList] = useState<Employee[]>([]);
  const [departments, setDepartments] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadEmployees() {
      try {
        const [employees, departmentList] = await Promise.all([
          employeeRepo.getEmployees(),
          employeeRepo.getDepartments(),
        ]);

        if (active) {
          setEmployeeList(employees);
          setDepartments(departmentList);
        }
      } catch {
        if (active) {
          setError("Unable to load employees. Check that the backend is running.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadEmployees();

    return () => {
      active = false;
    };
  }, []);

  async function refreshEmployees() {
    const employees = await employeeRepo.getEmployees();
    setEmployeeList(employees);
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/employees" replace />} />

          <Route
            path="employees"
            element={
              loading ? (
                <p>Loading employees...</p>
              ) : error ? (
                <p role="alert">{error}</p>
              ) : (
                <Employees
                  employees={employeeList}
                  departments={departments}
                  onAddEmployee={refreshEmployees}
                />
              )
            }
          />

          <Route path="organization" element={<Organization />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;