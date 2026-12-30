import React, { useEffect, useRef, useState } from "react";
import emailjs from "emailjs-com";
import useLanguage from "../../public/LanguageContext";
import { getTranslatedContent } from "./TranslateRoToRu";
import { PHONE_DISPLAY, PHONE_HREF } from "../../lib/contact";

const SERVICE_ID = "service_uqjphyf";
const TEMPLATE_ID = "template_zud8aun";
const PUBLIC_KEY = "I3DnisvYrfkPlxjpy";

type Field = "name" | "email" | "message";
type Status = "idle" | "sending" | "sent" | "failed";

const FIELDS: Field[] = ["name", "email", "message"];
const EMPTY = { name: "", email: "", message: "" };

const isValid = (field: Field, value: string) =>
  field === "email"
    ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
    : value.trim() !== "";

const EmailForm = () => {
  const { language } = useLanguage();
  const content = getTranslatedContent(language);
  const [values, setValues] = useState(EMPTY);
  const [invalid, setInvalid] = useState<Field[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const summaryRef = useRef<HTMLDivElement>(null);

  // Move focus to the summary after each failed submit, not on every edit.
  useEffect(() => {
    if (attempts > 0) summaryRef.current?.focus();
  }, [attempts]);

  const labels = {
    name: content.Nume,
    email: content.Email,
    message: content.Mesaj,
  };
  const errors = {
    name: content.Err_name,
    email: content.Err_email,
    message: content.Err_message,
  };

  const change = (field: Field, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (isValid(field, value)) {
      setInvalid((current) => current.filter((item) => item !== field));
    }
    if (status !== "sending") setStatus("idle");
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;

    const failed = FIELDS.filter((field) => !isValid(field, values[field]));
    setInvalid(failed);
    if (failed.length > 0) {
      setStatus("idle");
      setAttempts((count) => count + 1);
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          sendername: values.name.trim(),
          to: values.email.trim(),
          message: values.message.trim(),
        },
        PUBLIC_KEY
      );
      setValues(EMPTY);
      setStatus("sent");
    } catch (error) {
      console.error("Email sending error:", error);
      setStatus("failed");
    }
  };

  const fieldProps = (field: Field) => ({
    id: field,
    name: field,
    value: values[field],
    required: true,
    disabled: status === "sending",
    "aria-invalid": invalid.includes(field),
    "aria-describedby": invalid.includes(field) ? `${field}-error` : undefined,
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => change(field, event.target.value),
    className: `w-full rounded-lg border-2 bg-white px-4 py-3 text-base disabled:opacity-60 ${
      invalid.includes(field) ? "border-red-700" : "border-[#77798a]"
    }`,
  });

  return (
    <form onSubmit={submit} noValidate className="card p-5 sm:p-8">
      {invalid.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mb-6 rounded-lg border-2 border-red-700 bg-red-50 p-4"
        >
          <p className="font-bold">{content.Err_summary}</p>
          <ul className="mt-1 list-disc pl-5">
            {invalid.map((field) => (
              <li key={field}>
                <a href={`#${field}`} className="underline">
                  {errors[field]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {FIELDS.map((field) => (
        <div key={field} className="mb-5">
          <label htmlFor={field} className="mb-1 block font-bold">
            {labels[field]} <span aria-hidden="true">*</span>
          </label>
          {field === "message" ? (
            <textarea {...fieldProps(field)} rows={5} />
          ) : (
            <input
              {...fieldProps(field)}
              type={field === "email" ? "email" : "text"}
              autoComplete={field}
            />
          )}
          {invalid.includes(field) && (
            <p
              id={`${field}-error`}
              className="mt-1 text-sm font-semibold text-red-700"
            >
              {errors[field]}
            </p>
          )}
        </div>
      ))}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary w-full disabled:cursor-wait disabled:opacity-60"
      >
        {status === "sending" ? content.Sending : content.Btn_contact}
      </button>

      <div role="status" className="font-semibold">
        {status === "sent" && (
          <p className="mt-4 rounded-lg bg-green-50 p-4 text-green-900">
            {content.Sent}
          </p>
        )}
        {status === "failed" && (
          <p className="mt-4 rounded-lg bg-red-50 p-4 text-red-800">
            {content.Send_fail}{" "}
            <a href={PHONE_HREF} className="whitespace-nowrap underline">
              {PHONE_DISPLAY}
            </a>
          </p>
        )}
      </div>
    </form>
  );
};

export default EmailForm;
