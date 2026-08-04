"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "./Icons";
import { site, telHref } from "@/config/site";
import { checkArea } from "@/lib/estimate";

/**
 * "Do you come to me?" — the question every local-service visitor asks first.
 *
 * Answering it instantly, in one field, removes the main reason someone leaves
 * without contacting anyone. A miss is not a dead end: it still routes to a
 * phone call, because the coverage list will never be perfectly complete.
 */
export function AreaCheck({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [value, setValue] = useState("");
  const [checked, setChecked] = useState(false);

  const result = checkArea(value);
  const dark = tone === "dark";

  return (
    <div
      className={`rounded-md border p-6 md:p-7 ${
        dark ? "border-white/15 bg-white/5" : "border-line bg-white"
      }`}
    >
      <h3 className={`text-xl ${dark ? "text-white" : "text-ink"}`}>
        Do we come to you?
      </h3>
      <p
        className={`mt-2 text-[0.9375rem] ${dark ? "text-white/70" : "text-muted"}`}
      >
        Enter your {site.postcodeLabel} or town and find out in one second.
      </p>

      <form
        className="mt-4 flex flex-col gap-2 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          setChecked(true);
        }}
      >
        <label className="sr-only" htmlFor="area-check">
          {site.postcodeLabel} or town
        </label>
        <input
          id="area-check"
          className="field sm:flex-1"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setChecked(false);
          }}
          placeholder={`${site.serviceAreas[0].postcodes[0]} 1A1`}
          autoComplete="postal-code"
        />
        <button type="submit" className="btn btn-primary">
          Check
        </button>
      </form>

      {checked && result.status === "covered" && (
        <div
          className={`mt-4 rounded-sm border p-4 ${
            dark
              ? "border-white/20 bg-white/10"
              : "border-accent/25 bg-accent-soft"
          }`}
        >
          <p
            className={`flex items-center gap-2 font-display font-semibold ${
              dark ? "text-white" : "text-accent"
            }`}
          >
            <Icon name="check" className="size-5" strokeWidth={3} />
            Yes — we collect in {result.town}.
          </p>
          <Link href="/quote" className="btn btn-primary btn-sm mt-3">
            Get my price
            <Icon name="arrow-right" className="size-4" />
          </Link>
        </div>
      )}

      {checked && result.status === "unknown" && (
        <div
          className={`mt-4 rounded-sm border p-4 ${
            dark ? "border-white/20 bg-white/10" : "border-line-2 bg-surface-2"
          }`}
        >
          <p className={`font-display font-semibold ${dark ? "text-white" : "text-ink"}`}>
            That&apos;s off our usual routes.
          </p>
          <p
            className={`mt-1 text-[0.875rem] ${dark ? "text-white/70" : "text-muted"}`}
          >
            We still travel up to {site.serviceRadius} for bigger jobs. Give us
            a call and we&apos;ll give you a straight answer.
          </p>
          <a href={telHref} className="btn btn-outline btn-sm mt-3">
            <Icon name="phone" className="size-4" />
            {site.phone}
          </a>
        </div>
      )}
    </div>
  );
}
