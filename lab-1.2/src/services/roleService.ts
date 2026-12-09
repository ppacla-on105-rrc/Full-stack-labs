import { roleRepo } from "../repositories/roleRepo";
import type { Role } from "../Role";

interface RoleErrors {
  firstName: string;
  lastName: string;
  role: string;
}

type CreateRoleResult =
  | { success: true; data: Role }
  | { success: false; errors: RoleErrors };

export const roleService = {
  validateRole(person: Role): RoleErrors {
    const errors: RoleErrors = {
      firstName: "",
      lastName: "",
      role: "",
    };

    if (person.firstName.trim().length < 3) {
      errors.firstName = "First name must have at least three characters.";
    }

    if (!person.lastName.trim()) {
      errors.lastName = "Please enter a last name.";
    }

    if (!person.role.trim()) {
      errors.role = "Please enter a role.";
    } else {
      const existingPerson = roleRepo.getRole(person.role);

      if (
        existingPerson &&
        (existingPerson.firstName.trim() || existingPerson.lastName.trim())
      ) {
        errors.role = "This role is already occupied.";
      }
    }

    return errors;
  },

  createRole(person: Role): CreateRoleResult {
    const errors = roleService.validateRole(person);

    if (errors.firstName || errors.lastName || errors.role) {
      return { success: false, errors };
    }

    const newPerson: Role = {
      firstName: person.firstName.trim(),
      lastName: person.lastName.trim(),
      role: person.role.trim(),
    };

    const existingRole = roleRepo.getRole(newPerson.role);

    if (existingRole) {
      const updatedPerson = roleRepo.updateRole(existingRole.role, newPerson);

      if (updatedPerson) {
        return { success: true, data: updatedPerson };
      }
    }

    return {
      success: true,
      data: roleRepo.createRole(newPerson),
    };
  },
};