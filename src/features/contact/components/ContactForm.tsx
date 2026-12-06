"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import {
  validateContactForm,
  type ContactFormValues,
} from "../schemas/contact.schema";
import { usePreferences } from "@/app/providers/AppPreferencesProvider";

export function ContactForm({ defaultProduct }: { defaultProduct?: string }) {
  const { t } = usePreferences();
  const [values, setValues] = useState<ContactFormValues>({
    name: "",
    email: "",
    phone: "",
    comments: defaultProduct
      ? `${t.catalogUI.defaultQuotePrefix} ${defaultProduct}`
      : "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(values);
    if (!validation.valid) {
      setErrors({
        name: validation.errors.name ? t.form.nameError : undefined,
        email: validation.errors.email ? t.form.emailError : undefined,
        comments: validation.errors.comments ? t.form.commentsError : undefined,
      });
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setValues({ name: "", email: "", phone: "", comments: "" });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
      <div>
        <input
          type="text"
          value={values.name}
          onChange={(e) => setValues({ ...values, name: e.target.value })}
          placeholder={t.form.namePlaceholder}
          className="w-full rounded-xl border border-black/10 bg-surface/60 px-4 py-3.5 text-sm text-ink placeholder:text-body/70 focus:border-brand focus:bg-white focus:outline-none dark:border-white/15 dark:bg-white/[0.06] dark:focus:border-gold"
        />
        {errors.name && (
          <p className="mt-1 text-xs font-medium text-red-500">{errors.name}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <input
            type="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            placeholder={t.form.emailPlaceholder}
            className="w-full rounded-xl border border-black/10 bg-surface/60 px-4 py-3.5 text-sm text-ink placeholder:text-body/70 focus:border-brand focus:bg-white focus:outline-none dark:border-white/15 dark:bg-white/[0.06] dark:focus:border-gold"
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-red-500">
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <input
            type="text"
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            placeholder={t.form.phonePlaceholder}
            className="w-full rounded-xl border border-black/10 bg-surface/60 px-4 py-3.5 text-sm text-ink placeholder:text-body/70 focus:border-brand focus:bg-white focus:outline-none dark:border-white/15 dark:bg-white/[0.06] dark:focus:border-gold"
          />
        </div>
      </div>

      <div>
        <textarea
          rows={4}
          value={values.comments}
          onChange={(e) => setValues({ ...values, comments: e.target.value })}
          placeholder={t.form.commentsPlaceholder}
          className="w-full rounded-xl border border-black/10 bg-surface/60 px-4 py-3.5 text-sm text-ink placeholder:text-body/70 focus:border-brand focus:bg-white focus:outline-none dark:border-white/15 dark:bg-white/[0.06] dark:focus:border-gold"
        />
        {errors.comments && (
          <p className="mt-1 text-xs font-medium text-red-500">
            {errors.comments}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-brand-dark dark:bg-gold dark:text-forest-deep"
      >
        <Send className="h-4 w-4" />
        {t.form.submit}
      </button>

      {submitted && (
        <div className="flex items-center gap-2 rounded-xl border border-brand/30 bg-brand/10 p-4 text-sm font-semibold text-ink">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-brand dark:text-gold" />
          <span>{t.form.success}</span>
        </div>
      )}
    </form>
  );
}
