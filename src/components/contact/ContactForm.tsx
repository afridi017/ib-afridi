import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Info, LoaderCircle, Send } from "lucide-react";
import { profile } from "@/data/profile";
import { MESSAGE_MAX, validateContact, type ContactErrors, type ContactValues } from "@/lib/validation";
import { GlassButton } from "@/components/ui/GlassButton";
import { cn } from "@/utils/cn";

type Status = "idle" | "submitting" | "sent" | "mailto" | "error";

const empty: ContactValues = { name: "", email: "", subject: "", message: "" };
const fieldOrder: (keyof ContactValues)[] = ["name", "email", "subject", "message"];

const inputClass =
  "w-full rounded-2xl border bg-ink/[0.04] px-4 py-3 text-ink placeholder:text-muted/70 transition-[border-color,box-shadow,background-color] " +
  "focus:border-glow focus:bg-ink/[0.06] focus:outline-none focus:ring-4 focus:ring-glow/15";

interface FieldProps {
  id: keyof ContactValues;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
}

function Field({ id, label, value, error, onChange, onBlur, type = "text", autoComplete, multiline }: FieldProps) {
  const errorId = `${id}-error`;
  const shared = {
    id,
    name: id,
    value,
    required: true,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    onBlur,
    className: cn(inputClass, error ? "border-red-500/70" : "border-line"),
  };
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {multiline ? (
        <textarea
          {...shared}
          rows={6}
          maxLength={MESSAGE_MAX + 200}
          onChange={(e) => onChange(e.target.value)}
          className={cn(shared.className, "resize-y")}
        />
      ) : (
        <input {...shared} type={type} onChange={(e) => onChange(e.target.value)} />
      )}
      {error && (
        <p id={errorId} className="mt-2 flex items-center gap-1.5 text-sm text-red-600 dark:text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Contact form. With VITE_FORM_ENDPOINT set it posts to that service; otherwise it opens the
 * visitor's email app with a prefilled message. It never claims delivery it cannot confirm.
 */
export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactValues, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const honeypot = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const update = (key: keyof ContactValues) => (value: string) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (touched[key]) setErrors(validateContact(next));
    if (status === "error" || status === "sent" || status === "mailto") setStatus("idle");
  };
  const blur = (key: keyof ContactValues) => () => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors(validateContact(values));
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (honeypot.current?.value) return; // bots fill the hidden field; humans never see it

    const found = validateContact(values);
    setErrors(found);
    setTouched({ name: true, email: true, subject: true, message: true });
    const firstInvalid = fieldOrder.find((key) => found[key]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
      return;
    }

    const clean = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    if (profile.formEndpoint) {
      setStatus("submitting");
      try {
        const response = await fetch(profile.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(clean),
        });
        if (!response.ok) throw new Error(`Form service responded with ${response.status}`);
        setStatus("sent");
        setValues(empty);
        setTouched({});
      } catch {
        setStatus("error");
      }
      return;
    }

    const body = `${clean.message}\n\n— ${clean.name} (${clean.email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(clean.subject)}&body=${encodeURIComponent(body)}`;
    setStatus("mailto");
  };

  const submitting = status === "submitting";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" value={values.name} error={errors.name} onChange={update("name")} onBlur={blur("name")} autoComplete="name" />
        <Field id="email" label="Email address" type="email" value={values.email} error={errors.email} onChange={update("email")} onBlur={blur("email")} autoComplete="email" />
      </div>
      <Field id="subject" label="Subject" value={values.subject} error={errors.subject} onChange={update("subject")} onBlur={blur("subject")} />
      <Field id="message" label="Message" multiline value={values.message} error={errors.message} onChange={update("message")} onBlur={blur("message")} />

      {/* Honeypot: hidden from people and assistive tech */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Leave this field empty
          <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <GlassButton type="submit" variant="primary" size="lg" disabled={submitting} icon={submitting ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}>
          {submitting ? "Sending…" : profile.formEndpoint ? "Send message" : "Compose email"}
        </GlassButton>
        {!profile.formEndpoint && (
          <p className="flex max-w-xs items-start gap-2 text-xs text-muted">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            This opens your email app with the message prefilled. Nothing is sent until you press Send there.
          </p>
        )}
      </div>

      <div aria-live="polite" role="status" className="min-h-0">
        {status === "sent" && (
          <p className="flex items-start gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-200">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            Thanks, your message was submitted to the contact form service.
          </p>
        )}
        {status === "mailto" && (
          <p className="flex items-start gap-2 rounded-2xl border border-glow/40 bg-glow/10 p-4 text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <span>
              Your email app should open with the message ready to send. If nothing opened, write to{" "}
              <a className="font-medium text-accent underline underline-offset-4" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>{" "}
              directly.
            </span>
          </p>
        )}
      </div>
      {status === "error" && (
        <p role="alert" className="flex items-start gap-2 rounded-2xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-800 dark:text-red-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            The message could not be sent. Please try again, or email{" "}
            <a className="font-medium underline underline-offset-4" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>{" "}
            directly.
          </span>
        </p>
      )}
    </form>
  );
}
