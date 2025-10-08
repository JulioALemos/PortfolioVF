// components/ContactForm.tsx
"use client";

import React from "react";

export default function ContactForm() {
  const categories = [
    "Project Inquiry",
    "Freelance / Contract Work",
    "Full-time Opportunity (Recruiter / Company)",
    "Collaboration / Pairing",
    "Consulting",
    "UI/UX or Code Review",
    "Open-Source Contribution",
    "Speaking / Podcast / Media",
    "Mentorship / Career Advice",
    "Bug Report",
    "Feature Request",
    "Website Feedback",
    "General Question",
    "Other…",
  ];

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // no-op for now
  };

  return (
    <form
      action="#"
      method="post"
      onSubmit={onSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900"
    >
      <h2 className="font-display text-2xl tracking-[0.2em] text-slate-900 dark:text-slate-100 text-center">
        CONTACT FORM
      </h2>

      {/* Name / Email */}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="name" className="block text-sm font-medium">
            Name<span className="text-rose-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 outline-none focus-visible:ring-2 focus-visible:ring-slate-200 focus-visible:border-slate-300 dark:border-gray-700 dark:bg-gray-950 dark:focus-visible:ring-gray-800"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="email" className="block text-sm font-medium">
            Email<span className="text-rose-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 outline-none focus-visible:ring-2 focus-visible:ring-slate-200 focus-visible:border-slate-300 dark:border-gray-700 dark:bg-gray-950 dark:focus-visible:ring-gray-800"
          />
        </div>
      </div>

      {/* Category as pills */}
      <fieldset className="mt-6">
        <legend className="text-sm font-medium">
          Which category most closely relates to your question or feedback?
        </legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {categories.map((label) => (
            <label
              key={label}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2 hover:bg-slate-50 cursor-pointer dark:border-gray-700 dark:bg-gray-950 dark:hover:bg-gray-900"
            >
              <input
                type="radio"
                name="category"
                value={label}
                className="size-4"
                required
              />
              <span className="text-sm">{label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Message */}
      <div className="mt-6 space-y-1.5">
        <label htmlFor="message" className="block text-sm font-medium">
          Message<span className="text-rose-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          maxLength={500}
          required
          className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-slate-200 focus-visible:border-slate-300 dark:border-gray-700 dark:bg-gray-950 dark:focus-visible:ring-gray-800"
        />
        <p className="text-xs text-slate-500 dark:text-slate-400">Max 500 characters.</p>
      </div>

      {/* Consent */}
      <label className="mt-4 flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
        <input type="checkbox" required className="mt-1 size-4" />
        I agree to be contacted about my inquiry and understand this info won’t be shared.
      </label>

      {/* Submit */}
      <div className="mt-6">
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white shadow-sm hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 dark:bg-slate-100 dark:text-slate-900 dark:focus-visible:ring-gray-700"
        >
          Submit
        </button>
        <p className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
          You’ll get an email confirmation after submitting.
        </p>
      </div>
    </form>
  );
}
