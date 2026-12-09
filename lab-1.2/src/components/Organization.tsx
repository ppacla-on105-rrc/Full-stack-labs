import { useState } from "react";
import { roleRepo } from "../repositories/roleRepo";
import { RoleForm } from "./RoleForm";
import "./Organization.css";

export function Organization() {
  const [roleList, setRoleList] = useState(
    () => roleRepo.getRoles()
  );

  function refreshRoles() {
    setRoleList(roleRepo.getRoles());
  }

  return (
    <section>
      <h2>Leadership and Management</h2>

      <table className="organization-table">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Role</th>
          </tr>
        </thead>

        <tbody>
          {roleList.map((person) => (
            <tr key={person.role}>
              <td>
                {person.firstName} {person.lastName}
              </td>
              <td>{person.role}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <RoleForm onAddRole={refreshRoles} />
    </section>
  );
}