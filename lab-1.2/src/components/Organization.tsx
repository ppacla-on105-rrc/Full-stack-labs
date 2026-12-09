import { useEffect, useState } from "react";
import type { Role } from "../Role";
import { roleRepo } from "../repositories/roleRepo";
import { RoleForm } from "./RoleForm";
import "./Organization.css";

export function Organization() {
  const [roleList, setRoleList] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadRoles() {
      try {
        const roles = await roleRepo.getRoles();

        if (active) {
          setRoleList(roles);
        }
      } catch {
        if (active) {
          setError("Unable to load organization members.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadRoles();

    return () => {
      active = false;
    };
  }, []);

  async function refreshRoles() {
    const roles = await roleRepo.getRoles();
    setRoleList(roles);
  }

  if (loading) {
    return <p>Loading organization members...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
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