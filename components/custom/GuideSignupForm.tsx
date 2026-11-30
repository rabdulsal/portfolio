"use client";

import { useState } from "react";
import { inputCls, labelCls, primaryBtnCls } from "@/components/custom/fields";
import { Notice } from "@/components/custom/surfaces";

export default function GuideSignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [website, setWebsite] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const canSubmit = name.trim().length > 1 && business.trim().length > 1 && /.+@.+\..+/.test(email) && status !== "sending";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canSubmit) return;
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/guide-subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, business, website, phone, interest }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Try again.");
      setStatus("sent");
    } catch (err: any) {
      setStatus("error");
      setErrorMsg(err?.message || "Something went wrong. Try again.");
    }
  }

  if (status === "sent") {
    return (
      <Notice>
        <p className="font-mono text-xs text-orange tracking-widest uppercase mb-2">
          One more step
        </p>
        <p className="text-sm leading-relaxed">
          I sent a confirmation link to <span className="font-semibold">{email}</span>. Click it
          and the guide lands in your inbox. If it is not in your main inbox, check Promotions
          or Spam and drag it over.
        </p>
      </Notice>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="guide-name" className={labelCls}>
            Name *
          </label>
          <input
            id="guide-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputCls}
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="guide-email" className={labelCls}>
            Email *
          </label>
          <input
            id="guide-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputCls}
            placeholder="you@yourbusiness.com"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="guide-business" className={labelCls}>
            Business name *
          </label>
          <input
            id="guide-business"
            type="text"
            required
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            className={inputCls}
            placeholder="Practice or company"
          />
        </div>
        <div>
          <label htmlFor="guide-website" className={labelCls}>
            Website (optional)
          </label>
          <input
            id="guide-website"
            type="text"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className={inputCls}
            placeholder="No website? Leave it blank"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="guide-phone" className={labelCls}>
            Phone (optional)
          </label>
          <input
            id="guide-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputCls}
            placeholder="Business phone"
          />
        </div>
      </div>
      <div>
        <label htmlFor="guide-interest" className={labelCls}>
          What brought you here? (optional)
        </label>
        <textarea
          id="guide-interest"
          rows={3}
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          className={inputCls}
          placeholder="Curious about AI search, losing calls, want more booked appointments..."
        />
      </div>
      {status === "error" && (
        <p className="text-sm text-red-400">{errorMsg}</p>
      )}
      <button
        type="submit"
        disabled={!canSubmit}
        className={primaryBtnCls}
      >
        {status === "sending" ? "Sending..." : "Send me the guide"}
      </button>
      <p className="text-xs text-muted-foreground leading-relaxed">
        One confirmation email, then the guide. No list, no spam. I reply personally to every
        signup.
      </p>
    </form>
  );
}
