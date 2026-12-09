import { roleRepo } from "../repositories/roleRepo";
import type { Role } from "../Role";

export const roleService = {
  async createRole(person: Role) {
    return roleRepo.createRole({
      firstName: person.firstName.trim(),
      lastName: person.lastName.trim(),
      role: person.role.trim(),
    });
  },
};