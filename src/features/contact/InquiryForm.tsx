"use client";

import { useState } from "react";

const eventTypeOptions = [
  "Birthday Party",
  "Quinceañera",
  "Wedding",
  "Baby Shower",
  "Bridal Shower",
  "Church Event",
  "Corporate / Work Event",
  "Valentine's Day / Holiday Gift",
  "Other",
] as const;

const treatOptions = [
  "Chocolate Strawberries",
  "Cake Pops",
  "Dipped Pretzels",
  "Chocolate Oreos",
  "Candy Apples",
  "Rice Krispies",
  "Custom Gift Box",
  "Full Dessert Table",
] as const;

const quantityOptions = [
  "Not sure yet",
  "Under 25 pieces",
  "25–50 pieces",
  "50–100 pieces",
  "100–200 pieces",
  "200+ pieces",
] as const;

type FormData = {
  name: string;
  phone: string;
  eventType: string;
  eventDate: string;
  treats: string[];
  quantity: string;
  notes: string;
};

type FieldErrors = Partial<Record<keyof FormData, string>>;

const labelStyle: React.CSSProperties = {
  fontFamily: "var(--font-sans)",
  fontWeight: 500,
  fontSize: 11,
  textTransform: "uppercase" as const,
  letterSpacing: ".18em",
  color: "var(--muted)",
  display: "block",
  marginBottom: 8,
};

export default function InquiryForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    eventType: "",
    eventDate: "",
    treats: [],
    quantity: "",
    notes: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const set =
    (key: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const toggleTreat = (treat: string) =>
    setForm((prev) => ({
      ...prev,
      treats: prev.treats.includes(treat)
        ? prev.treats.filter((t) => t !== treat)
        : [...prev.treats, treat],
    }));

  const validate = (): boolean => {
    const e: FieldErrors = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!form.phone.trim()) e.phone = "We need a number to reach you";
    if (!form.eventType) e.eventType = "Please select an event type";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const body = [
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Event Type: ${form.eventType}`,
      `Event Date: ${form.eventDate || "Not specified"}`,
      `Treats: ${form.treats.length ? form.treats.join(", ") : "Not specified"}`,
      `Quantity: ${form.quantity || "Not specified"}`,
      `Theme / Notes: ${form.notes || "None"}`,
      "",
      "Sent from AbiSugarBliss.com",
    ].join("\n");

    const subject = `Order Inquiry — ${form.eventType} — ${form.name}`;
    window.location.href = `mailto:brivaqz@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className="flex flex-col items-center text-center"
        style={{
          padding: "56px 24px",
          gap: 16,
          background: "rgba(255,255,255,.65)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(201,150,106,.2)",
          borderRadius: 20,
          boxShadow: "0 8px 48px rgba(180,80,80,.07)",
        }}
      >
        <span style={{ fontSize: 40 }}>🍓</span>
        <h3
          className="font-script"
          style={{ color: "var(--gold)", fontSize: 44, margin: 0, lineHeight: 1 }}
        >
          On Its Way!
        </h3>
        <p
          className="font-serif"
          style={{ fontStyle: "italic", color: "var(--text)", fontSize: 17, margin: 0, lineHeight: 1.7, maxWidth: 400 }}
        >
          Your email app should have opened with your inquiry. We&apos;ll reply within 2–3 hours.
        </p>
        <p
          className="font-sans"
          style={{ fontWeight: 300, color: "var(--muted)", fontSize: 14, margin: 0, lineHeight: 1.65 }}
        >
          Prefer a different channel?{" "}
          <a href="https://instagram.com/abisugarbliss" target="_blank" rel="noopener" style={{ color: "var(--gold)" }}>
            DM @abisugarbliss
          </a>{" "}
          or text{" "}
          <a href="tel:+13463297493" style={{ color: "var(--gold)" }}>
            (346) 329-7493
          </a>
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      style={{
        background: "rgba(255,255,255,.65)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(201,150,106,.2)",
        borderRadius: 20,
        padding: "42px 40px",
        boxShadow: "0 8px 48px rgba(180,80,80,.07)",
        display: "flex",
        flexDirection: "column",
        gap: 28,
      }}
    >
      <div>
        <p className="asb-eyebrow" style={{ color: "var(--gold)", margin: "0 0 6px" }}>
          Order Inquiry
        </p>
        <h2
          className="font-serif"
          style={{ fontStyle: "italic", color: "var(--dark)", fontSize: "clamp(24px,3vw,34px)", margin: 0, lineHeight: 1.2 }}
        >
          Tell Us About Your Event
        </h2>
        <p
          className="font-sans"
          style={{ fontWeight: 300, color: "var(--muted)", fontSize: 14, margin: "8px 0 0", lineHeight: 1.65 }}
        >
          Fill out the details below — we&apos;ll follow up within 2–3 hours, Mon–Sat.
        </p>
      </div>

      {/* Name + Phone */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="asb-split-grid">
        <div>
          <label style={labelStyle} htmlFor="inq-name">Your Name</label>
          <input
            id="inq-name"
            className="asb-input"
            type="text"
            placeholder="Maria G."
            value={form.name}
            onChange={set("name")}
            autoComplete="name"
          />
          {errors.name && <p className="asb-form-error">{errors.name}</p>}
        </div>
        <div>
          <label style={labelStyle} htmlFor="inq-phone">Best Phone Number</label>
          <input
            id="inq-phone"
            className="asb-input"
            type="tel"
            placeholder="(713) 555-0100"
            value={form.phone}
            onChange={set("phone")}
            autoComplete="tel"
          />
          {errors.phone && <p className="asb-form-error">{errors.phone}</p>}
        </div>
      </div>

      {/* Event Type + Date */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="asb-split-grid">
        <div>
          <label style={labelStyle} htmlFor="inq-event-type">Event Type</label>
          <select
            id="inq-event-type"
            className="asb-input"
            value={form.eventType}
            onChange={set("eventType")}
          >
            <option value="">Select an event…</option>
            {eventTypeOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          {errors.eventType && <p className="asb-form-error">{errors.eventType}</p>}
        </div>
        <div>
          <label style={labelStyle} htmlFor="inq-date">Event Date</label>
          <input
            id="inq-date"
            className="asb-input"
            type="date"
            value={form.eventDate}
            onChange={set("eventDate")}
          />
        </div>
      </div>

      {/* Treats */}
      <div>
        <label style={labelStyle}>Treats You&apos;re Interested In</label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 4 }}>
          {treatOptions.map((treat) => (
            <button
              key={treat}
              type="button"
              className={`asb-pill-toggle${form.treats.includes(treat) ? " active" : ""}`}
              onClick={() => toggleTreat(treat)}
            >
              {treat}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div>
        <label style={labelStyle} htmlFor="inq-quantity">Estimated Quantity</label>
        <select
          id="inq-quantity"
          className="asb-input"
          value={form.quantity}
          onChange={set("quantity")}
          style={{ maxWidth: 280 }}
        >
          <option value="">Select a range…</option>
          {quantityOptions.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      {/* Notes */}
      <div>
        <label style={labelStyle} htmlFor="inq-notes">Theme, Colors, or Inspiration</label>
        <textarea
          id="inq-notes"
          className="asb-input"
          rows={4}
          placeholder="E.g. princess theme in lavender and gold, or attach a Pinterest board link…"
          value={form.notes}
          onChange={set("notes")}
          style={{ resize: "vertical" }}
        />
      </div>

      {/* Submit */}
      <div className="flex flex-col" style={{ gap: 10 }}>
        <button
          type="submit"
          className="asb-btn asb-btn-filled"
          style={{ width: "100%", fontSize: 13 }}
        >
          <span className="asb-btn-shine" aria-hidden="true" />
          <span style={{ position: "relative", zIndex: 1 }}>Send My Inquiry →</span>
        </button>
        <p
          className="font-sans"
          style={{
            fontWeight: 300,
            color: "var(--muted)",
            fontSize: 12,
            margin: 0,
            textAlign: "center",
            lineHeight: 1.6,
          }}
        >
          ✓ Usually responds within 2–3 hours &nbsp;·&nbsp; Mon–Sat 9am–7pm &nbsp;·&nbsp; No commitment to inquire
        </p>
      </div>
    </form>
  );
}
