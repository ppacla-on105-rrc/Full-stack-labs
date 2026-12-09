import { useState } from "react";
import type { FormEvent } from "react";

type FormErrors<T> = Partial<Record<keyof T, string>>;

type FormResult<T> =
  | { success: true; data: T }
  | { success: false; errors: FormErrors<T> };

export function useForm<T extends object>(
  initialValues: T,
  submit: (values: T) => Promise<FormResult<T>>,
  onSuccess: (data: T) => void | Promise<void>
) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FormErrors<T>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function setValue<K extends keyof T>(field: K, value: T[K]) {
    setValues((currentValues) => ({
      ...currentValues,
      [field]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setErrors({});
    setSubmitError("");
    setIsSubmitting(true);

    try {
      const result = await submit(values);

      if (!result.success) {
        setErrors(result.errors);
        return;
      }

      setValues(initialValues);
      await onSuccess(result.data);
    } catch {
      setSubmitError(
        "The request could not be completed. Check that the backend is running."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    values,
    errors,
    setValue,
    handleSubmit,
    submitError,
    isSubmitting,
  };
}