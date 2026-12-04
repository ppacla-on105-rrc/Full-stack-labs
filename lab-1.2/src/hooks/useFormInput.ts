import { useState } from "react";

export function useFormInput(initialValue = "") {
  const [value, setValue] = useState(initialValue);
  const [message, setMessage] = useState("");

  function validate(validator: (value: string) => string): boolean {
    const validationMessage = validator(value);
    setMessage(validationMessage);

    return validationMessage === "";
  }

  function clearMessage() {
    setMessage("");
  }

  function reset() {
    setValue(initialValue);
    setMessage("");
  }

  return {
    value,
    setValue,
    message,
    validate,
    clearMessage,
    reset,
  };
}