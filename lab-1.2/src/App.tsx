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
import { employeeRepo } from "./repositories/employeeRepo";

function App() {
  const [employeeList, setEmployeeList] = useState(
    () => employeeRepo.getEmployees()
  );

  const [departments] = useState(
    () => employeeRepo.getDepartments()
  );

  function refreshEmployees() {
    setEmployeeList(employeeRepo.getEmployees());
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
                onAddEmployee={refreshEmployees}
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