"use client";

import { useState } from "react";
import {
  inputCls,
  heroInputCls,
  heroBtnCls,
  labelCls,
  primaryBtnCls as buttonCls,
  linkBtnCls,
} from "@/components/custom/fields";
import { Notice } from "@/components/custom/surfaces";

type Phase = "idle" | "running" | "teaser" | "unlocking" | "sent";

export default function AeoDemo({ editorial = false }: { editorial?: boolean }) {
  const [company, setCompany] = useState("");
  const [city, setCity] = useState("");
  const [website, setWebsite] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [teaser, setTeaser] = useState("");
  const [observation, setObservation] = useState("");
  const [token, setToken] = useState("");
  const [askedOn, setAskedOn] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // Editorial variant (used on /presence): sharp square fields and
  // buttons in the Specimen A house style. Default keeps the shared
  // rounded classes from fields.ts, so /aeo is unchanged.
  const eInput = editorial
    ? "w-full px-3 py-2.5 rounded-none bg-foreground/5 border border-foreground/15 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-orange/60 focus:border-orange/60"
    : inputCls;
  const eHeroInput = editorial
    ? "w-full px-5 py-4 rounded-none bg-foreground/5 border border-foreground/15 text-lg text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-orange/60 focus:border-orange/60"
    : heroInputCls;
  const eBtn = editorial
    ? "w-full py-3 rounded-none bg-primary text-primary-foreground font-mono text-sm tracking-widest uppercase hover:opacity-85 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
    : buttonCls;
  const eHeroBtn = editorial
    ? "w-full py-4 rounded-none bg-primary text-primary-foreground font-mono text-base tracking-widest uppercase hover:opacity-85 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
    : heroBtnCls;

  const canRun = company.trim().length > 1 && phase !== "running";
  const canUnlock =
    name.trim().length > 1 && /.+@.+\..+/.test(email) && phase !== "unlocking";

  async function handleRun(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canRun) return;
    setPhase("running");
    setErrorMsg("");
    try {
      const res = await fetch("/api/aeo-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "run", company, city, website }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Try again.");
      setTeaser(data.teaser || "");
      setObservation(data.observation || "");
      setToken(data.token || "");
      setAskedOn(
        new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      );
      setPhase("teaser");
    } catch (err: any) {
      setPhase("idle");
      setErrorMsg(err?.message || "Something went wrong. Try again.");
    }
  }

  async function handleUnlock(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canUnlock) return;
    setPhase("unlocking");
    setErrorMsg("");
    try {
      const res = await fetch("/api/aeo-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "unlock", token, name, email, phone }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Try again.");
      setPhase("sent");
    } catch (err: any) {
      setPhase("teaser");
      setErrorMsg(err?.message || "Something went wrong. Try again.");
    }
  }

  function reset() {
    setPhase("idle");
    setErrorMsg("");
    setTeaser("");
    setObservation("");
    setToken("");
  }

  if (phase === "sent") {
    return (
      <Notice>
        <p className="font-mono text-xs text-orange tracking-widest uppercase mb-2">
          Report sent
        </p>
        <p className="text-sm leading-relaxed">
          The full answer is on its way to <span className="font-semibold">{email}</span>.
          Read it word for word when it lands. What it leaves out is the story. The free
          guide is linked at the bottom of the same email.
        </p>
        <button type="button" onClick={reset} className={linkBtnCls}>
          Check another business
        </button>
      </Notice>
    );
  }

  if (phase === "teaser" || phase === "unlocking") {
    return (
      <div>
        <div className={`${editorial ? "rounded-none" : "rounded-lg"} border border-foreground/10 bg-foreground/5 p-5 mb-5`}>
          <p className="font-mono text-[11px] text-orange tracking-widest uppercase mb-2">
            Perplexity · {askedOn}
          </p>
          <p className="text-sm leading-relaxed">{teaser}</p>
          <p className="mt-3 border-t border-foreground/10 pt-3 text-sm font-medium">
            {observation}
          </p>
        </div>
        <h3 className="font-display text-lg font-semibold mb-1">Get the full answer</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          The complete answer, word for word, with its sources. In your inbox, free.
        </p>
        <form onSubmit={handleUnlock} className="space-y-4">
          <div>
            <label htmlFor="demo-name" className={labelCls}>
              Name *
            </label>
            <input
              id="demo-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={eInput}
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="demo-email" className={labelCls}>
              Email *
            </label>
            <input
              id="demo-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={eInput}
              placeholder="you@yourbusiness.com"
            />
          </div>
          <div>
            <label htmlFor="demo-phone" className={labelCls}>
              Phone (optional)
            </label>
            <input
              id="demo-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={eInput}
              placeholder="Business phone"
            />
          </div>
          {errorMsg && <p className="text-sm text-red-400">{errorMsg}</p>}
          <button type="submit" disabled={!canUnlock} className={eBtn}>
            {phase === "unlocking" ? "Sending..." : "Email me the full report"}
          </button>
        </form>
        <button type="button" onClick={reset} className={linkBtnCls}>
          Start over
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleRun} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2">
          <label htmlFor="demo-company" className={labelCls}>
            Company name *
          </label>
          <input
            id="demo-company"
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className={eHeroInput}
            placeholder="Your business name"
          />
        </div>
        <div>
          <label htmlFor="demo-city" className={labelCls}>
            City (optional)
          </label>
          <input
            id="demo-city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className={eHeroInput}
            placeholder="City and state"
          />
        </div>
      </div>
      {/* Honeypot: hidden from people, filled by bots */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>
      {errorMsg && <p className="text-sm text-red-400">{errorMsg}</p>}
      <button type="submit" disabled={!canRun} className={eHeroBtn}>
        {phase === "running" ? "Asking the AI..." : "Ask the AI"}
      </button>
      {phase === "running" && (
        <p className="text-xs text-muted-foreground leading-relaxed">
          Asking about {company.trim()} now. A live answer takes a few seconds.
        </p>
      )}
    </form>
  );
}
