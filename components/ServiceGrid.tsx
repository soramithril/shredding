import Link from "next/link";
import { Icon } from "./Icons";
import { Reveal } from "./Reveal";
import { services, type Service } from "@/config/content";

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Reveal delay={Math.min(index, 5) * 60} className="h-full">
      <Link
        href={`/services#${service.slug}`}
        className="card card-hover group flex h-full flex-col p-7"
      >
        <span className="inline-flex size-11 items-center justify-center rounded-md bg-paper-2 text-forest transition-colors duration-300 group-hover:bg-lime group-hover:text-ink">
          <Icon name={service.icon} className="size-[1.375rem]" />
        </span>

        <h3 className="mt-6 text-xl leading-snug">{service.title}</h3>
        <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-muted">
          {service.short}
        </p>

        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
          See what&apos;s included
          <Icon
            name="arrow-right"
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </span>
      </Link>
    </Reveal>
  );
}

export function ServiceGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, i) => (
        <ServiceCard key={service.slug} service={service} index={i} />
      ))}
    </div>
  );
}
