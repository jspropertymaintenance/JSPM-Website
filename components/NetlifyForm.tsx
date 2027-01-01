"use client";

import { Fragment, useState, type FormEvent } from "react";
import type { Field, FormConfig } from "@/lib/forms";
import { REPLY_TIME, site } from "@/lib/site";
import { trackEvent } from "@/lib/pixel";
import { compressImage, formatSize, isImage, uploadFile } from "@/lib/uploads";
import { utmValues } from "@/lib/utm";
import { CheckIcon } from "./Icons";

type Status = "idle" | "uploading" | "sending" | "sent" | "error";
type Photo = { id: string; file: File };

const MAX_PHOTO_MB = 10;

// Optional photo upload. Photos are compressed in the browser, then stored
// privately on submit; the email gets a private link to each one.
function PhotosInput({
  field,
  formName,
  photos,
  setPhotos,
}: {
  field: Field;
  formName: string;
  photos: Photo[];
  setPhotos: (update: (prev: Photo[]) => Photo[]) => void;
}) {
  const max = field.max ?? 5;
  const [problem, setProblem] = useState("");
  const [preparing, setPreparing] = useState(false);

  async function add(list: FileList | null) {
    if (!list?.length) return;
    setPreparing(true);
    const problems: string[] = [];
    const accepted: Photo[] = [];
    for (const original of Array.from(list)) {
      if (!isImage(original)) {
        problems.push(`${original.name}: please choose a JPG, PNG or HEIC photo.`);
        continue;
      }
      const file = await compressImage(original);
      if (file.size > MAX_PHOTO_MB * 1024 * 1024) {
        problems.push(`${original.name} is ${formatSize(file.size)}. Photos must be ${MAX_PHOTO_MB}MB or smaller.`);
        continue;
      }
      accepted.push({ id: crypto.randomUUID(), file });
    }
    setPreparing(false);
    setPhotos((prev) => {
      const combined = [...prev, ...accepted];
      if (combined.length > max) problems.push(`You can add up to ${max} photos.`);
      return combined.slice(0, max);
    });
    setProblem(problems.join(" "));
  }

  const picker = (label: string, camera: boolean) => (
    <label className={`btn btn--ghost upload__btn${camera ? " upload__camera" : ""}`}>
      {label}
      <input
        className="sr-only"
        type="file"
        accept={camera ? "image/*" : ".jpg,.jpeg,.png,.heic,.heif,image/*"}
        multiple={!camera}
        capture={camera ? "environment" : undefined}
        onChange={(e) => {
          add(e.target.files);
          e.target.value = "";
        }}
      />
    </label>
  );

  return (
    <div className="field" id={`${formName}-${field.name}`}>
      <span className="apply__label">
        {field.label} <span className="req">(optional)</span>
      </span>
      <div className="upload">
        {picker("Add photos", false)}
        {picker("Take a photo", true)}
        <span className="apply__hint">
          JPG, PNG or HEIC, up to {max} photos
        </span>
      </div>
      {preparing && <p className="apply__hint">Preparing photos…</p>}
      {photos.length > 0 && (
        <ul className="upload__list">
          {photos.map((p) => (
            <li key={p.id}>
              <span className="upload__name">{p.file.name}</span>
              <span className="upload__size">{formatSize(p.file.size)}</span>
              <button
                type="button"
                onClick={() => setPhotos((prev) => prev.filter((x) => x.id !== p.id))}
                aria-label={`Remove ${p.file.name}`}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      {problem && <p className="apply__error">{problem}</p>}
    </div>
  );
}

function Input({ field, formName }: { field: Field; formName: string }) {
  const id = `${formName}-${field.name}`;
  const common = {
    id,
    name: field.name,
    required: field.required,
    autoComplete: field.autoComplete,
  };
  return (
    <div className="field">
      <label htmlFor={id}>
        {field.label} {!field.required && <span className="req">(optional)</span>}
      </label>
      {field.type === "textarea" ? (
        <textarea {...common} />
      ) : field.type === "select" ? (
        <select {...common} defaultValue="">
          <option value="" disabled>
            Please choose
          </option>
          {field.options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input {...common} type={field.type ?? "text"} />
      )}
    </div>
  );
}

// Group consecutive half-width fields into two-column rows.
function layout(fields: Field[]) {
  const rows: Field[][] = [];
  for (const f of fields) {
    const last = rows[rows.length - 1];
    if (f.half && last && last.length === 1 && last[0].half) last.push(f);
    else rows.push([f]);
  }
  return rows;
}

export default function NetlifyForm({ config }: { config: FormConfig }) {
  const [status, setStatus] = useState<Status>("idle");
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [progress, setProgress] = useState("");
  const [errorText, setErrorText] = useState("");
  const photoField = config.fields.find((f) => f.type === "photos");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    for (const [key, value] of Object.entries(utmValues())) data.set(key, value);
    if (config.subject) {
      const value = (name: string) => String(data.get(name) ?? "").trim();
      data.set(
        "subject",
        config.subject.replace(/\{(\w+)\}/g, (_, name: string) =>
          name === "postcode" ? value(name).toUpperCase() : value(name),
        ),
      );
    }
    try {
      if (photoField) {
        const links: string[] = [];
        const appId = crypto.randomUUID();
        for (let i = 0; i < photos.length; i++) {
          setStatus("uploading");
          setProgress(`Uploading photos (${i + 1} of ${photos.length})…`);
          const { file } = photos[i];
          const url = await uploadFile(appId, `photo-${i + 1}`, file, "quote");
          links.push(`- ${file.name} (${formatSize(file.size)}): ${url}`);
        }
        data.set(photoField.name, links.length ? links.join("\n") : "None");
      }
      setStatus("sending");
      // Netlify Forms picks up submissions posted to the static form
      // definition file in /public.
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      setStatus("sent");
      if (config.pixelEvent) trackEvent(config.pixelEvent.name, config.pixelEvent.params);
    } catch (err) {
      setErrorText(err instanceof Error && !err.message.startsWith("Status") ? err.message : "");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="form" role="status">
        <div className="form__success">
          <CheckIcon />
          <h3>{config.successTitle}</h3>
          <p className="form__note">{config.successText}</p>
        </div>
      </div>
    );
  }

  return (
    <form
      className="form"
      name={config.name}
      method="POST"
      action="/thank-you/"
      onSubmit={onSubmit}
    >
      <input type="hidden" name="form-name" value={config.name} />
      <p className="hidden">
        <label>
          Leave this field empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      {layout(config.fields).map((row) =>
        row[0].type === "photos" ? (
          <PhotosInput
            key={row[0].name}
            field={row[0]}
            formName={config.name}
            photos={photos}
            setPhotos={setPhotos}
          />
        ) : (
          <Fragment key={row[0].name}>
            {row[0].groupLabel && <p className="mot__group-label">{row[0].groupLabel}</p>}
            {row.length === 2 ? (
              <div className="form__row">
                <Input field={row[0]} formName={config.name} />
                <Input field={row[1]} formName={config.name} />
              </div>
            ) : (
              <Input field={row[0]} formName={config.name} />
            )}
          </Fragment>
        ),
      )}

      {status === "error" && (
        <p className="form__status" role="alert">
          {errorText ? `${errorText}. ` : ""}Sorry, something went wrong sending your form.
          Please try again or call us on <a href={site.phoneHref}>{site.phone}</a>.
        </p>
      )}

      <p className="form__note">
        By submitting this form, you agree that your details may be shared with a
        member of our team to discuss your enquiry.
      </p>

      <p className="form__note form__reply">{REPLY_TIME}</p>

      <button
        type="submit"
        className="btn"
        disabled={status === "sending" || status === "uploading"}
      >
        {status === "uploading" ? progress : status === "sending" ? "Sending…" : config.submitLabel}
      </button>
    </form>
  );
}
