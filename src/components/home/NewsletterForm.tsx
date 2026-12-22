"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { newsletterSchema } from "@/lib/validators";
import { CheckCircle2, Mail } from "lucide-react";

type NewsletterFormValues = z.input<typeof newsletterSchema>;

export function NewsletterForm({ source = "homepage" }: { source?: string }) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterFormValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "", fullName: "", source, websiteHoneypot: "" },
  });

  const onSubmit = async (data: NewsletterFormValues) => {
    setStatus("idle");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus("error");
        setServerMsg(json.error || "Unable to subscribe right now.");
        return;
      }
      setStatus("success");
      setServerMsg("Subscribed to Lindenmark Executive Briefings.");
      reset({ email: "", fullName: "", source, websiteHoneypot: "" });
    } catch {
      setStatus("error");
      setServerMsg("Network error. Please try again.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-[#0D1B2A]/12 bg-[#FFFFFF] p-6 sm:p-8 shadow-sm"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A9844F]">
            <Mail className="h-3.5 w-3.5" />
            <span>Executive Dispatch</span>
          </div>
          <h3 className="text-2xl font-serif text-[#0D1B2A]">
            Receive Boardroom Briefings on Turnaround, PPP & Climate Finance
          </h3>
          <p className="text-sm text-[#4A5565]">
            Concise quarterly notes authored by Founding Principal Rizwan Ahmad Malik. Zero spam.
          </p>
        </div>

        <div className="flex-1 max-w-md space-y-2">
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
            {...register("websiteHoneypot")}
          />
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="email"
              placeholder="executive@organization.com"
              aria-label="Business email address"
              {...register("email")}
              className="flex-1 rounded-lg border border-[#0D1B2A]/20 bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#121821] placeholder:text-[#4A5565] focus:border-[#1B4D4E] focus:outline-none"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-[#0D1B2A] px-5 py-2.5 text-sm font-semibold text-[#F8F7F4] hover:bg-[#1B4D4E] disabled:opacity-60 transition-colors shrink-0"
            >
              {isSubmitting ? "Subscribing..." : "Subscribe"}
            </button>
          </div>
          {errors.email && (
            <p className="text-xs text-red-700">{errors.email.message}</p>
          )}
          {status === "success" && (
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4D4E]">
              <CheckCircle2 className="h-3.5 w-3.5" /> {serverMsg}
            </p>
          )}
          {status === "error" && (
            <p className="text-xs text-red-700">{serverMsg}</p>
          )}
        </div>
      </div>
    </form>
  );
}
