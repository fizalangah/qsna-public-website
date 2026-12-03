"use client";

import { useSyncExternalStore, useState } from "react";
import Link from "next/link";
import { AlertCircleIcon, CheckCircle2Icon } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { getCourses, localize } from "@/data";
import type { Dictionary } from "@/i18n";
import { localePath, type Locale } from "@/i18n/config";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  nativeLanguage: string;
  country: string;
  ageGroup: string;
  studentsCount: string;
  courseInterest: string;
  tutorPreference: string;
  classFormat: string;
  days: string[];
  preferredTime: string;
  guardianName: string;
  relationship: string;
  message: string;
  consent: boolean;
};

type FieldName = keyof FormState;
type Errors = Partial<Record<FieldName | "days", string>>;

const initialState: FormState = {
  fullName: "",
  email: "",
  phone: "",
  nativeLanguage: "",
  country: "",
  ageGroup: "",
  studentsCount: "",
  courseInterest: "",
  tutorPreference: "",
  classFormat: "",
  days: [],
  preferredTime: "",
  guardianName: "",
  relationship: "",
  message: "",
  consent: false,
};

const selectClass = "w-full justify-between border-deep/15 bg-white";
const inputClass = "border-deep/15 bg-white";

function subscribe() {
  return () => {};
}

function getTimezoneSnapshot() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone || "";
}

function getServerTimezoneSnapshot() {
  return "";
}

function fieldA11y(id: string, error?: string, hint?: string) {
  return {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined,
  };
}

export function FreeTrialForm({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const timezone = useSyncExternalStore(subscribe, getTimezoneSnapshot, getServerTimezoneSnapshot);

  const courses = getCourses();
  const dayKeys = Object.keys(dictionary.trial.days) as (keyof Dictionary["trial"]["days"])[];
  const timeKeys = Object.keys(dictionary.trial.timeWindows) as (keyof Dictionary["trial"]["timeWindows"])[];
  const ageKeys = Object.keys(dictionary.trial.ageGroups) as (keyof Dictionary["trial"]["ageGroups"])[];
  const countKeys = Object.keys(dictionary.trial.studentCounts) as (keyof Dictionary["trial"]["studentCounts"])[];
  const relationshipKeys = Object.keys(dictionary.trial.relationships) as (keyof Dictionary["trial"]["relationships"])[];
  const languageKeys = ["english", "arabic", "urdu", "french", "spanish", "german", "portuguese"] as const;

  function setValue<K extends FieldName>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function selectValue(key: FieldName, value: string | null) {
    setForm((current) => ({ ...current, [key]: value ?? "" }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function toggleDay(day: string) {
    setForm((current) => ({
      ...current,
      days: current.days.includes(day) ? current.days.filter((item) => item !== day) : [...current.days, day],
    }));
    setErrors((current) => ({ ...current, days: undefined }));
  }

  function validate(): Errors {
    const next: Errors = {};
    const required: FieldName[] = [
      "fullName",
      "email",
      "phone",
      "nativeLanguage",
      "country",
      "ageGroup",
      "studentsCount",
      "courseInterest",
      "tutorPreference",
      "classFormat",
      "preferredTime",
    ];

    required.forEach((field) => {
      if (!String(form[field]).trim()) next[field] = dictionary.trial.validation.required;
    });

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = dictionary.trial.validation.email;
    }
    if (form.phone && !/^\+?[0-9\s\-()]{7,}$/.test(form.phone)) {
      next.phone = dictionary.trial.validation.phone;
    }
    if (form.days.length === 0) {
      next.days = dictionary.trial.validation.select;
    }
    if (!form.consent) {
      next.consent = dictionary.trial.validation.consent;
    }
    if (form.ageGroup && form.ageGroup !== "adult") {
      if (!form.guardianName.trim()) next.guardianName = dictionary.trial.validation.guardianName;
      if (!form.relationship) next.relationship = dictionary.trial.validation.guardianRelationship;
    }

    return next;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      window.requestAnimationFrame(() => {
        if (firstError === "days") {
          document.querySelector<HTMLElement>("[data-day-option]")?.focus();
        } else {
          document.getElementById(firstError)?.focus();
        }
      });
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 500);
  }

  function resetForm() {
    setForm(initialState);
    setErrors({});
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <Alert className="border-gold/50 bg-gold/10 p-6 text-deep">
        <CheckCircle2Icon className="size-5 text-mid" aria-hidden="true" />
        <AlertTitle className="font-display text-2xl">{dictionary.trial.successTitle}</AlertTitle>
        <AlertDescription className="space-y-5 pt-2 text-deep/80">
          <p>{dictionary.trial.successText}</p>
          <p className="rounded-lg border border-gold/40 bg-white/70 p-4 text-sm">
            {dictionary.trial.successNotice}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button type="button" onClick={resetForm} className="rounded-full bg-deep text-ivory hover:bg-mid">
              {dictionary.trial.reset}
            </Button>
            <Button
              render={<Link href={localePath(locale)} />}
              type="button"
              variant="outline"
              className="rounded-full border-deep/20 text-deep"
            >
              {dictionary.trial.backHome}
            </Button>
          </div>
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      <Alert className="border-gold/40 bg-gold/10 p-4 text-deep">
        <AlertCircleIcon className="size-4 text-mid" aria-hidden="true" />
        <AlertDescription>{dictionary.trial.demoBanner}</AlertDescription>
      </Alert>

      <fieldset className="grid gap-5 rounded-2xl border border-deep/10 bg-white p-6">
        <legend className="font-display px-2 text-2xl text-deep">{dictionary.trial.sectionPersonal}</legend>
        <div className="grid gap-5 md:grid-cols-2">
          <FormField label={dictionary.trial.fullName} htmlFor="fullName" error={errors.fullName} required>
            <Input
              {...fieldA11y("fullName", errors.fullName)}
              value={form.fullName}
              onChange={(event) => setValue("fullName", event.target.value)}
              className={inputClass}
              autoComplete="name"
            />
          </FormField>
          <FormField label={dictionary.trial.email} htmlFor="email" error={errors.email} required>
            <Input
              {...fieldA11y("email", errors.email)}
              type="email"
              value={form.email}
              onChange={(event) => setValue("email", event.target.value)}
              className={inputClass}
              autoComplete="email"
            />
          </FormField>
          <FormField label={dictionary.trial.phone} htmlFor="phone" hint={dictionary.trial.phoneHint} error={errors.phone} required>
            <Input
              {...fieldA11y("phone", errors.phone, dictionary.trial.phoneHint)}
              type="tel"
              value={form.phone}
              onChange={(event) => setValue("phone", event.target.value)}
              className={inputClass}
              autoComplete="tel"
              placeholder="+92 300 0000000"
            />
          </FormField>
          <FormField label={dictionary.trial.nativeLanguage} htmlFor="nativeLanguage" error={errors.nativeLanguage} required>
            <Select value={form.nativeLanguage} onValueChange={(value) => selectValue("nativeLanguage", value)}>
              <SelectTrigger {...fieldA11y("nativeLanguage", errors.nativeLanguage)} className={selectClass}>
                <SelectValue placeholder={dictionary.trial.selectLanguage} />
              </SelectTrigger>
              <SelectContent>
                {languageKeys.map((language) => (
                  <SelectItem key={language} value={language}>
                    {dictionary.common[language]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormField>
          <FormField label={dictionary.trial.country} htmlFor="country" error={errors.country} required>
            <Input
              {...fieldA11y("country", errors.country)}
              value={form.country}
              onChange={(event) => setValue("country", event.target.value)}
              className={inputClass}
              autoComplete="country-name"
            />
          </FormField>
        </div>
      </fieldset>

      <fieldset className="grid gap-5 rounded-2xl border border-deep/10 bg-white p-6">
        <legend className="font-display px-2 text-2xl text-deep">{dictionary.trial.sectionStudent}</legend>
        <div className="grid gap-5 md:grid-cols-2">
          <FormField label={dictionary.trial.ageGroup} htmlFor="ageGroup" error={errors.ageGroup} required>
            <Select value={form.ageGroup} onValueChange={(value) => selectValue("ageGroup", value)}>
              <SelectTrigger {...fieldA11y("ageGroup", errors.ageGroup)} className={selectClass}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ageKeys.map((key) => (
                  <SelectItem key={key} value={key}>
                    {dictionary.trial.ageGroups[key]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormField>
          <FormField label={dictionary.trial.studentsCount} htmlFor="studentsCount" error={errors.studentsCount} required>
            <Select value={form.studentsCount} onValueChange={(value) => selectValue("studentsCount", value)}>
              <SelectTrigger {...fieldA11y("studentsCount", errors.studentsCount)} className={selectClass}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {countKeys.map((key) => (
                  <SelectItem key={key} value={key}>
                    {dictionary.trial.studentCounts[key]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormField>
          <div className="md:col-span-2">
            <FormField label={dictionary.trial.courseInterest} htmlFor="courseInterest" error={errors.courseInterest} required>
              <Select value={form.courseInterest} onValueChange={(value) => selectValue("courseInterest", value)}>
                <SelectTrigger {...fieldA11y("courseInterest", errors.courseInterest)} className={selectClass}>
                  <SelectValue placeholder={dictionary.trial.selectCourse} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">{dictionary.trial.selectCourse}</SelectItem>
                  {courses.map((course) => (
                    <SelectItem key={course.slug} value={course.slug}>
                      {localize(course, locale).title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormField>
          </div>
        </div>
      </fieldset>

      <fieldset className="grid gap-5 rounded-2xl border border-deep/10 bg-white p-6">
        <legend className="font-display px-2 text-2xl text-deep">{dictionary.trial.sectionTutor}</legend>
        <FormField label={dictionary.trial.tutorPreference} htmlFor="tutorPreference" error={errors.tutorPreference} required>
          <Select value={form.tutorPreference} onValueChange={(value) => selectValue("tutorPreference", value)}>
            <SelectTrigger {...fieldA11y("tutorPreference", errors.tutorPreference)} className={selectClass}>
              <SelectValue placeholder={dictionary.trial.noTutorPreference} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="no-preference">{dictionary.trial.noTutorPreference}</SelectItem>
              <SelectItem value="male">{dictionary.common.male}</SelectItem>
              <SelectItem value="female">{dictionary.common.female}</SelectItem>
            </SelectContent>
          </Select>
        </FormField>
      </fieldset>

      <fieldset className="grid gap-5 rounded-2xl border border-deep/10 bg-white p-6">
        <legend className="font-display px-2 text-2xl text-deep">{dictionary.trial.sectionClass}</legend>
        <div className="grid gap-5 md:grid-cols-2">
          <FormField label={dictionary.trial.classFormat} htmlFor="classFormat" error={errors.classFormat} required>
            <Select value={form.classFormat} onValueChange={(value) => selectValue("classFormat", value)}>
              <SelectTrigger {...fieldA11y("classFormat", errors.classFormat)} className={selectClass}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="one-to-one">{dictionary.common.oneToOne}</SelectItem>
                <SelectItem value="group">{dictionary.common.group}</SelectItem>
                <SelectItem value="flexible">{dictionary.common.flexible}</SelectItem>
              </SelectContent>
            </Select>
          </FormField>
          <FormField label={dictionary.trial.preferredTime} htmlFor="preferredTime" error={errors.preferredTime} required>
            <Select value={form.preferredTime} onValueChange={(value) => selectValue("preferredTime", value)}>
              <SelectTrigger {...fieldA11y("preferredTime", errors.preferredTime)} className={selectClass}>
                <SelectValue placeholder={dictionary.trial.flexibleTime} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="flexible">{dictionary.trial.flexibleTime}</SelectItem>
                {timeKeys.map((key) => (
                  <SelectItem key={key} value={key}>
                    {dictionary.trial.timeWindows[key]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormField>
          <fieldset className="md:col-span-2 space-y-2">
            <legend className="text-sm font-medium text-deep">{dictionary.trial.preferredDays} *</legend>
            <div className="flex flex-wrap gap-2" aria-describedby={errors.days ? "days-error" : undefined}>
              {dayKeys.map((key) => {
                const selected = form.days.includes(key);
                return (
                  <Button
                    key={key}
                    id={`day-${key}`}
                    data-day-option
                    type="button"
                    size="sm"
                    variant={selected ? "default" : "outline"}
                    aria-pressed={selected}
                    onClick={() => toggleDay(key)}
                    className={`rounded-full ${selected ? "bg-deep text-ivory" : "border-deep/15 text-deep"}`}
                  >
                    {dictionary.trial.days[key]}
                  </Button>
                );
              })}
            </div>
            {errors.days && (
              <p id="days-error" role="alert" className="text-xs text-destructive">
                {errors.days}
              </p>
            )}
          </fieldset>
          <div className="md:col-span-2 space-y-2">
            <Label htmlFor="timezone">{dictionary.trial.timezone}</Label>
            <Input
              id="timezone"
              value={timezone || dictionary.trial.timezoneFallback}
              readOnly
              className={`${inputClass} text-muted-foreground`}
            />
          </div>
        </div>
      </fieldset>

      {form.ageGroup && form.ageGroup !== "adult" && (
        <fieldset className="grid gap-5 rounded-2xl border border-gold/30 bg-gold/5 p-6">
          <legend className="font-display px-2 text-2xl text-deep">{dictionary.trial.sectionGuardian}</legend>
          <p className="text-sm text-muted-foreground">{dictionary.trial.sectionGuardianText}</p>
          <div className="grid gap-5 md:grid-cols-2">
            <FormField label={dictionary.trial.guardianName} htmlFor="guardianName" error={errors.guardianName} required>
              <Input
                {...fieldA11y("guardianName", errors.guardianName)}
                value={form.guardianName}
                onChange={(event) => setValue("guardianName", event.target.value)}
                className={inputClass}
              />
            </FormField>
            <FormField label={dictionary.trial.relationship} htmlFor="relationship" error={errors.relationship} required>
              <Select value={form.relationship} onValueChange={(value) => selectValue("relationship", value)}>
                <SelectTrigger {...fieldA11y("relationship", errors.relationship)} className={selectClass}>
                  <SelectValue placeholder={dictionary.trial.selectRelationship} />
                </SelectTrigger>
                <SelectContent>
                  {relationshipKeys.map((key) => (
                    <SelectItem key={key} value={key}>
                      {dictionary.trial.relationships[key]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormField>
          </div>
        </fieldset>
      )}

      <fieldset className="space-y-5 rounded-2xl border border-deep/10 bg-white p-6">
        <legend className="font-display px-2 text-2xl text-deep">{dictionary.trial.sectionMessage}</legend>
        <FormField label={dictionary.trial.message} htmlFor="message">
          <Textarea
            id="message"
            value={form.message}
            onChange={(event) => setValue("message", event.target.value)}
            placeholder={dictionary.trial.messagePlaceholder}
            className={`${inputClass} min-h-32`}
          />
        </FormField>
      </fieldset>

      <fieldset className="space-y-4 rounded-2xl border border-deep/10 bg-white p-6">
        <legend className="font-display px-2 text-2xl text-deep">{dictionary.trial.sectionConsent}</legend>
        <div className="flex items-start gap-3">
          <Checkbox
            id="consent"
            checked={form.consent}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            onCheckedChange={(checked) => setValue("consent", checked === true)}
            className="mt-0.5 border-deep/30 data-checked:border-deep data-checked:bg-deep"
          />
          <Label htmlFor="consent" className="cursor-pointer text-sm leading-relaxed text-muted-foreground">
            {dictionary.trial.consent}
          </Label>
        </div>
        {errors.consent && (
          <p id="consent-error" role="alert" className="text-xs text-destructive">
            {errors.consent}
          </p>
        )}
        <p className="text-xs text-muted-foreground">{dictionary.trial.privacyNotice}</p>
      </fieldset>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          disabled={submitting}
          className="h-12 rounded-full bg-deep px-7 text-ivory hover:bg-mid disabled:opacity-60"
        >
          {submitting ? dictionary.trial.submitting : dictionary.trial.submit}
        </Button>
        <p className="text-xs text-muted-foreground">{dictionary.trial.privacyNotice}</p>
      </div>
    </form>
  );
}

function FormField({
  label,
  htmlFor,
  hint,
  error,
  required: isRequired = false,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor} className="text-deep">
        {label}
        {isRequired && <span className="text-destructive"> *</span>}
      </Label>
      {hint && (
        <p id={htmlFor ? `${htmlFor}-hint` : undefined} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={htmlFor ? `${htmlFor}-error` : undefined} role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
