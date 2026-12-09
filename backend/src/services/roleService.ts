import { roleRepo } from "../repositories/roleRepo";
import type { Role } from "../models/Role";

interface RoleErrors {
  firstName: string;
  lastName: string;
  role: string;
}

type CreateRoleResult =
  | { success: true; data: Role }
  | { success: false; errors: RoleErrors };

export const roleService = {
  getRoles(): Role[] {
    return roleRepo.getRoles();
  },

  createRole(input: unknown): CreateRoleResult {
    const body =
      typeof input === "object" && input !== null
        ? (input as Record<string, unknown>)
        : {};

    const firstName =
      typeof body.firstName === "string" ? body.firstName.trim() : "";

    const lastName =
      typeof body.lastName === "string" ? body.lastName.trim() : "";

    const role =
      typeof body.role === "string" ? body.role.trim() : "";

    const errors: RoleErrors = {
      firstName: "",
      lastName: "",
      role: "",
    };

    if (firstName.length < 3) {
      errors.firstName = "First name must have at least three characters.";
    }

    if (!lastName) {
      errors.lastName = "Please enter a last name.";
    }

    const existingRole = role ? roleRepo.getRole(role) : undefined;

    if (!role) {
      errors.role = "Please enter a role.";
    } else if (
      existingRole &&
      (existingRole.firstName.trim() || existingRole.lastName.trim())
    ) {
      errors.role = "This role is already occupied.";
    }

    if (errors.firstName || errors.lastName || errors.role) {
      return { success: false, errors };
    }

    const person: Role = {
      firstName,
      lastName,
      role,
    };

    if (existingRole) {
      const updatedPerson = roleRepo.updateRole(existingRole.role, person);

      if (updatedPerson) {
        return { success: true, data: updatedPerson };
      }
    }

    return {
      success: true,
      data: roleRepo.createRole(person),
    };
  },
};