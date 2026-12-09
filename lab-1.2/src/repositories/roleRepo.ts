import type { Role } from "../Role";

interface RoleErrors {
  firstName: string;
  lastName: string;
  role: string;
}

type CreateRoleResult =
  | { success: true; data: Role }
  | { success: false; errors: RoleErrors };

const apiUrl = "http://localhost:3000/api/roles";

export const roleRepo = {
  async getRoles(): Promise<Role[]> {
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error("Unable to load organization members.");
    }

    return response.json();
  },

  async createRole(person: Role): Promise<CreateRoleResult> {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(person),
    });

    if (!response.ok && response.status !== 400) {
      throw new Error("Unable to create organization member.");
    }

    return response.json();
  },
};