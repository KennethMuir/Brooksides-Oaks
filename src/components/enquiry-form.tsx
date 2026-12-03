"use client";

import { useState } from "react";
import type { FormEvent } from "react";

export default function EnquiryForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);

    const fields = [
      ["Full name", data.get("name")],
      ["Email address", data.get("email")],
      ["Telephone", data.get("phone") || "Not provided"],
      ["Residence interest", data.get("residence")],
      ["Preferred viewing date", data.get("viewingDate") || "Not specified"],
      ["Message", data.get("message")],
    ];

    const body = fields
      .map(([label, value]) => `${label}: ${value}`)
      .join("\n\n");

    const subject = encodeURIComponent(
      "BROOKSIDES OAKS - Viewing and Residence Enquiry"
    );

    window.location.href =
      `mailto:vantungcompanyltd@gmail.com?subject=${subject}&body=${encodeURIComponent(body)}`;

    setStatus(
      "Your email application should open with your enquiry prepared. Please review it and press Send to contact the sales team."
    );
  }

  return (
    <div className="enquiry-panel" id="enquiry-form">
      <div className="enquiry-heading">
        <span className="eyebrow">01 / ENQUIRY FORM</span>
        <h3>Tell us what you&apos;re looking for.</h3>
        <p>
          Share your details and the sales team can follow up about
          residence options and viewing arrangements.
        </p>
      </div>

      <form className="enquiry-form" onSubmit={handleSubmit}>
        <div className="enquiry-fields">
          <label>
            Full name <span aria-hidden="true">*</span>
            <input
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Your full name"
              required
            />
          </label>

          <label>
            Email address <span aria-hidden="true">*</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            Telephone number
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              placeholder="+254..."
            />
          </label>

          <label>
            Residence interest <span aria-hidden="true">*</span>
            <select name="residence" defaultValue="" required>
              <option value="" disabled>Select a residence</option>
              <option value="One-bedroom">One-bedroom</option>
              <option value="Two-bedroom">Two-bedroom</option>
              <option value="Three-bedroom">Three-bedroom</option>
              <option value="General enquiry">General enquiry / Not sure</option>
            </select>
          </label>

          <label className="enquiry-full-width">
            Preferred viewing date
            <input type="date" name="viewingDate" />
          </label>

          <label className="enquiry-full-width">
            Your message <span aria-hidden="true">*</span>
            <textarea
              name="message"
              rows={5}
              placeholder="Tell us a little about your enquiry..."
              required
            />
          </label>
        </div>

        <button className="enquiry-submit" type="submit">
          Prepare my enquiry <span aria-hidden="true">↗</span>
        </button>

        <p className="enquiry-privacy">
          Your enquiry is prepared in your own email application and addressed
          to the BROOKSIDES OAKS sales email. This website does not store or
          transmit the form details.
        </p>

        <p className="enquiry-status" role="status" aria-live="polite">
          {status}
        </p>
      </form>
    </div>
  );
}
