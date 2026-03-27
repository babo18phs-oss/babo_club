"use client";

import { useMemo, useState } from "react";

type SubmitState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string };

export default function ContactForm() {
  const [state, setState] = useState<SubmitState>({ kind: "idle" });

  const isSubmitting = state.kind === "submitting";
  const helperText = useMemo(() => {
    if (state.kind === "success") return "Sent. I’ll get back to you soon.";
    if (state.kind === "error") return state.message;
    return " ";
  }, [state]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;

    setState({ kind: "submitting" });

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? ""),
      page: typeof window !== "undefined" ? window.location.href : null,
    };

    try {
      const res = await fetch("/api/start-journey", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const text = await res.text().catch(() => "");
        setState({
          kind: "error",
          message: text ? `Failed to send (${res.status}): ${text}` : `Failed to send (${res.status}).`,
        });
        return;
      }

      setState({ kind: "success" });
      form.reset();
    } catch (err) {
      setState({ kind: "error", message: err instanceof Error ? err.message : "Network error." });
    }
  }

  return (
    <form className="space-y-10" onSubmit={onSubmit}>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
        <div className="group relative">
          <label className="mb-2 ml-4 block text-[10px] uppercase tracking-[0.2em] text-[#c7c6cc]/60 font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui]">
            Name
          </label>
          <input
            className="w-full rounded-full bg-[#0a0e14]/50 px-6 py-4 text-[#dfe2eb] outline-none placeholder:text-[#c7c6cc]/30 [border:none] [border-bottom:2px_solid_rgba(70,70,76,0.3)] focus:[border-bottom-color:#e6feff] transition-all"
            placeholder="Your full name"
            type="text"
            name="name"
            autoComplete="name"
            required
            disabled={isSubmitting}
          />
          <div className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 bg-[#e6feff] transition-all duration-500 group-focus-within:w-full" />
        </div>

        <div className="group relative">
          <label className="mb-2 ml-4 block text-[10px] uppercase tracking-[0.2em] text-[#c7c6cc]/60 font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui]">
            Email
          </label>
          <input
            className="w-full rounded-full bg-[#0a0e14]/50 px-6 py-4 text-[#dfe2eb] outline-none placeholder:text-[#c7c6cc]/30 [border:none] [border-bottom:2px_solid_rgba(70,70,76,0.3)] focus:[border-bottom-color:#e6feff] transition-all"
            placeholder="email@address.com"
            type="email"
            name="email"
            autoComplete="email"
            required
            disabled={isSubmitting}
          />
          <div className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 bg-[#e6feff] transition-all duration-500 group-focus-within:w-full" />
        </div>
      </div>

      <div className="group relative">
        <label className="mb-2 ml-4 block text-[10px] uppercase tracking-[0.2em] text-[#c7c6cc]/60 font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui]">
          Your Vision / Message
        </label>
        <textarea
          className="w-full resize-none rounded-[2rem] bg-[#0a0e14]/50 px-6 py-6 text-[#dfe2eb] outline-none placeholder:text-[#c7c6cc]/30 [border:none] [border-bottom:2px_solid_rgba(70,70,76,0.3)] focus:[border-bottom-color:#e6feff] transition-all"
          placeholder="Tell me about your vision..."
          rows={4}
          name="message"
          required
          disabled={isSubmitting}
        />
        <div className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 bg-[#e6feff] transition-all duration-500 group-focus-within:w-full" />
      </div>

      <div className="flex flex-col items-center justify-center gap-3 pt-6">
        <button
          type="submit"
          disabled={isSubmitting}
          className="group relative overflow-hidden rounded-full bg-gradient-to-br from-[#c3c6d7] to-[#262a31] px-10 py-5 shadow-lg transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(230,254,255,0.2)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-70 sm:px-12"
        >
          <span className="relative z-10 text-sm font-bold uppercase tracking-widest text-[#2c303d] font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui]">
            {isSubmitting ? "Sending..." : "Start Journey"}
          </span>
          <span className="absolute inset-0 bg-gradient-to-r from-[#a0d800] to-[#e6feff] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </button>

        <p
          className={`min-h-[1.25rem] text-xs font-['Manrope',ui-sans-serif,system-ui] ${
            state.kind === "error" ? "text-[#ffb4ab]" : "text-[#c7c6cc]/70"
          }`}
          aria-live="polite"
        >
          {helperText}
        </p>
      </div>
    </form>
  );
}

