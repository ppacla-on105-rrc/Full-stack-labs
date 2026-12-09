import type { Role } from "../Role";
import { useForm } from "../hooks/useForm";
import { roleService } from "../services/roleService";

interface RoleFormProps {
  onAddRole: (person: Role) => void | Promise<void>;
}

export function RoleForm({ onAddRole }: RoleFormProps) {
  const {
    values,
    errors,
    setValue,
    handleSubmit,
    submitError,
    isSubmitting,
  } = useForm<Role>(
    {
      firstName: "",
      lastName: "",
      role: "",
    },
    roleService.createRole,
    onAddRole
  );

  return (
    <section>
      <h2>Add Organization Member</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="role-firstName">First Name</label>
          <input
            id="role-firstName"
            value={values.firstName}
            onChange={(event) => setValue("firstName", event.target.value)}
          />
          {errors.firstName && (
            <p role="alert">{errors.firstName}</p>
          )}
        </div>

        <div>
          <label htmlFor="role-lastName">Last Name</label>
          <input
            id="role-lastName"
            value={values.lastName}
            onChange={(event) => setValue("lastName", event.target.value)}
          />
          {errors.lastName && (
            <p role="alert">{errors.lastName}</p>
          )}
        </div>

        <div>
          <label htmlFor="role-title">Role</label>
          <input
            id="role-title"
            value={values.role}
            onChange={(event) => setValue("role", event.target.value)}
          />
          {errors.role && (
            <p role="alert">{errors.role}</p>
          )}
        </div>

        {submitError && <p role="alert">{submitError}</p>}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Adding..." : "Add Member"}
        </button>
      </form>
    </section>
  );
}