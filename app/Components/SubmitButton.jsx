"use client";
import { useFormState, useFormStatus } from "react-dom";

export default function SubmitButton() {
  // pending jest true,dopoki formularz nad przyciskiem wysyla dane
  const { pending } = useFormStatus();
  // disabled wylcza przycisk,
  return (
    <button disabled={pending}>{pending ? "Wysyłanie ..." : "Wyślij"}</button>
  );
}
