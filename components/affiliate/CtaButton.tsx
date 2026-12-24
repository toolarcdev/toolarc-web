"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { pushEvent } from "@/lib/analytics/gtm";

type CtaButtonVariant = "solid" | "outline" | "article-accent";

type CtaButtonProps = {
  href: string;
  children: ReactNode;
  variant?: CtaButtonVariant;
  outboundLabel?: string;
  onClick?: AnchorHTMLAttributes<HTMLAnchorElement>["onClick"];
} & Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "children" | "onClick" | "className"
>;

const VARIANT_CLASS: Record<CtaButtonVariant, string> = {
  solid:
    "border border-[#1d4ed8] bg-[#2563eb] text-white hover:bg-[#1d4ed8] hover:shadow-sm",
  outline:
    "border border-[#2563eb] bg-white text-[#2563eb] hover:bg-[#eff6ff] hover:shadow-sm",
  "article-accent":
    "inline-flex min-h-[44px] items-center justify-center rounded-[.45rem] bg-[var(--article-accent)] px-[.9rem] py-[.55rem] font-bold text-white hover:bg-[var(--article-hero)]",
};

/**
 * Full-width-leaning text CTA for revenue articles (site design D1).
 * Immediate hover only — no delay / pulse loops.
 */
export function CtaButton({
  href,
  children,
  variant = "solid",
  outboundLabel,
  onClick,
  ...anchorProps
}: CtaButtonProps) {
  return (
    <a
      {...anchorProps}
      href={href}
      onClick={outboundLabel ? (event) => {
        pushEvent("outbound_click", { url: href, link_text: outboundLabel });
        onClick?.(event);
      } : onClick}
      className={variant === "article-accent"
        ? VARIANT_CLASS[variant]
        : `mx-auto my-6 flex w-full max-w-xl items-center justify-center rounded-lg px-5 py-3.5 text-center text-sm font-semibold leading-6 text-pretty transition-colors ${VARIANT_CLASS[variant]}`}
    >
      {children}
    </a>
  );
}
