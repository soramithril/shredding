import Link from "next/link";
import { Icon } from "@/components/Icons";
import { site, telHref } from "@/config/site";

export default function NotFound() {
  return (
    <section className="on-dark relative flex min-h-[70vh] items-center overflow-hidden bg-ink text-paper">
      <div
        className="shred-strips pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div className="container-page relative py-20 text-center">
        <p className="eyebrow justify-center">Error 404</p>
        <h1 className="mx-auto mt-6 max-w-2xl text-[clamp(2.25rem,1.3rem+3.2vw,3.5rem)] leading-[1.03]">
          This page has been{" "}
          <span className="text-lime">securely destroyed</span>.
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-paper/70">
          At least, that&apos;s our story. Whatever you were looking for
          isn&apos;t here — but everything else is one click away.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-accent btn-lg">
            Back to home
          </Link>
          <Link href="/quote" className="btn btn-ghost-dark btn-lg">
            Get a free quote
            <Icon name="arrow-right" className="size-4" />
          </Link>
        </div>

        <p className="mt-10 text-sm text-paper/50">
          Or just call us on{" "}
          <a href={telHref} className="font-semibold text-paper">
            {site.phone}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
