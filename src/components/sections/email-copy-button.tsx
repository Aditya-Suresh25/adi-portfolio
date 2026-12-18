"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function EmailCopyButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { setCopied(false); }
  }
  return <button className="copy-button" type="button" onClick={copyEmail} aria-label={copied ? "Email copied" : "Copy email address"}>
    {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}<span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
  </button>;
}
