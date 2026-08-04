import { Icon } from "./Icons";
import { Reveal } from "./Reveal";
import { Stars } from "./Trust";
import { site } from "@/config/site";

/**
 * Customer reviews.
 *
 * Positioned mid-page on purpose — doubt shows up around halfway down, and
 * that is where proof has to be waiting. Reviews are also the highest-value
 * thing this business can collect: every 0.1 of a star is worth roughly 4.4%
 * more conversion, and a full star up to 44%.
 *
 * Renders nothing while `site.reviews.items` is empty. A brand-new company
 * with invented reviews is one screenshot away from a real problem, and an
 * absent section costs nothing.
 */
export function Reviews() {
  const { items, average, count, url } = site.reviews;
  if (items.length === 0) return null;

  return (
    <section className="border-y border-line bg-surface-2 py-16 md:py-20">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label">Reviews</p>
            <h2 className="mt-3 text-3xl md:text-4xl">
              What our customers say
            </h2>
          </div>

          {Boolean(count && average) && (
            <div className="flex items-center gap-4 rounded-md border border-line bg-white px-5 py-4">
              <span className="font-display text-4xl font-semibold text-ink">
                {average.toFixed(1)}
              </span>
              <span>
                <Stars rating={average} />
                <span className="mt-1 block text-sm text-muted">
                  {count} Google reviews
                </span>
              </span>
            </div>
          )}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((review, i) => (
            <Reveal key={review.author + i} delay={Math.min(i, 5) * 50}>
              <figure className="card flex h-full flex-col p-6">
                <Stars rating={review.rating ?? 5} size="sm" />
                <blockquote className="mt-4 flex-1 leading-relaxed text-ink">
                  {review.quote}
                </blockquote>
                <figcaption className="mt-5 border-t border-line pt-4 text-sm">
                  <span className="font-display font-semibold text-ink">
                    {review.author}
                  </span>
                  {(review.location || review.date) && (
                    <span className="mt-0.5 block text-muted">
                      {[review.location, review.date]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {url && (
          <a
            href={url}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-8 inline-flex items-center gap-2 font-semibold text-accent underline underline-offset-4"
          >
            Read every review on Google
            <Icon name="arrow-up-right" className="size-4" />
          </a>
        )}
      </div>
    </section>
  );
}
