import { roles } from "../data/roles";
import type { Role } from "../models/Role";

let roleList: Role[] = roles.map((person) => ({ ...person }));

function normalize(role: string): string {
  return role.trim().toLowerCase();
}

export const roleRepo = {
  getRoles(): Role[] {
    return roleList.map((person) => ({ ...person }));
  },

  getRole(role: string): Role | undefined {
    const person = roleList.find(
      (person) => normalize(person.role) === normalize(role)
    );

    return person ? { ...person } : undefined;
  },

  createRole(person: Role): Role {
    const newPerson = { ...person };
    roleList = [...roleList, newPerson];

    return { ...newPerson };
  },

  updateRole(role: string, updatedPerson: Role): Role | undefined {
    const index = roleList.findIndex(
      (person) => normalize(person.role) === normalize(role)
    );

    if (index === -1) {
      return undefined;
    }

    roleList = roleList.map((person, currentIndex) =>
      currentIndex === index ? { ...updatedPerson } : person
    );

    return { ...updatedPerson };
  },
};