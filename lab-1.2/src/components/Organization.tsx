import "./Organization.css";
import { roles } from "../roles";

export function Organization() {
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
          {roles.map((person) => (
            <tr key={person.role}>
              <td>
                {person.firstName} {person.lastName}
              </td>
              <td>{person.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}