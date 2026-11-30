import Image from "next/image";
import { TestimonialCarousel } from "@/components/site/testimonial-carousel";
import { clients, testimonials } from "@/lib/site-data";

const cardClass =
  "flex w-full flex-col rounded-3xl border border-black/10 bg-white p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04)]";

function QuoteCard({ item }: { item: (typeof testimonials)[number] }) {
  return (
    <figure className={cardClass}>
      <blockquote className="text-lg/7 text-black/80">
        &ldquo;{item.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-auto pt-6">
        <p className="font-semibold">{item.name}</p>
        <p className="text-sm text-black/60">
          {item.role}, {item.company}
        </p>
      </figcaption>
    </figure>
  );
}

// Shown until real quotes are added to `testimonials` in site-data:
// how my service helped each business, in my own voice (not a client quote).
function ImpactCard({ client }: { client: (typeof clients)[number] }) {
  return (
    <div className={cardClass}>
      <div className="flex items-center gap-3">
        {client.logo && (
          <Image
            src={client.logo}
            alt=""
            width={80}
            height={80}
            className="size-10 rounded-full object-cover"
          />
        )}
        <div>
          <p className="font-semibold">{client.name}</p>
          <p className="text-sm text-black/50">{client.kind}</p>
        </div>
      </div>
      <p className="mt-6 text-base/7 text-black/70">{client.impact}</p>
    </div>
  );
}

export function TestimonialsSection() {
  const hasQuotes = testimonials.length > 0;
  return (
    <section
      id="testimonials"
      className="w-full bg-[#f5f4f3] px-5 pt-24 text-black md:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 text-3xl font-bold tracking-tight md:text-5xl">
          {hasQuotes ? "What clients say" : "How I help businesses"}
        </h2>
        <TestimonialCarousel label={hasQuotes ? "Client feedback" : "How I help businesses"}>
          {hasQuotes
            ? testimonials.map((item) => (
                <QuoteCard key={item.name + item.company} item={item} />
              ))
            : clients.map((client) => (
                <ImpactCard key={client.name} client={client} />
              ))}
        </TestimonialCarousel>
      </div>
    </section>
  );
}
