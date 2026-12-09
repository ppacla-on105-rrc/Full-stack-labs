import { useState } from "react";
import type { FormEvent } from "react";

type FormErrors<T> = Partial<Record<keyof T, string>>;

type FormResult<T> =
  | { success: true; data: T }
  | { success: false; errors: FormErrors<T> };

export function useForm<T extends object>(
  initialValues: T,
  submit: (values: T) => FormResult<T>,
  onSuccess: (data: T) => void
) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FormErrors<T>>({});

  function setValue<K extends keyof T>(field: K, value: T[K]) {
    setValues((currentValues) => ({
      ...currentValues,
      [field]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});

    const result = submit(values);

    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    onSuccess(result.data);
    setValues(initialValues);
  }

  return {
    values,
    errors,
    setValue,
    handleSubmit,
  };
}