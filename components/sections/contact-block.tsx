"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

export function ContactBlock() {
  const [copied, setCopied] = useState(false);

  function copyEmail() {
    navigator.clipboard?.writeText(site.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="max-w-[610px]">
      <p className="text-lead mb-1">For any inquiries, please email</p>

      <div className="email-row mb-6 flex flex-wrap items-center gap-3">
        <span className="text-lead font-bold">{site.email}</span>
        <button
          className="email-copy-btn font-sans text-sm"
          aria-label="Copy email address"
          onClick={copyEmail}
        >
          {copied ? "Copied!" : "Copy to clipboard"}
        </button>
      </div>

      <Button asChild size="lg">
        <a href={`mailto:${site.email}`}>Email me</a>
      </Button>
    </div>
  );
}
