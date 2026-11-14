import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";
import { activityKey, formatActivityDates } from "@/lib/activities";
import type { ActivityItem } from "@/lib/content";

/** Volunteering and community roles, in the same timeline style as #experience. */
export function VolunteeringTimeline({ items }: { items: readonly ActivityItem[] }) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="volunteering" className="reveal py-12">
      <Container className="flex flex-col gap-12">
        <SectionTitle id="volunteering" name="volunteering" />
        <ol className="flex flex-col gap-6 border-l border-primary pl-6">
          {items.map((item) => (
            <li key={activityKey(item)} className="relative border border-line">
              <span
                aria-hidden="true"
                className="absolute top-5 -left-[29px] size-2.5 bg-primary"
              />
              <div className="flex flex-col justify-between gap-1 border-b border-line p-4 sm:flex-row sm:items-start">
                <div>
                  <h3 className="text-xl font-medium">{item.role || item.title}</h3>
                  <p>
                    <span className="text-primary">@</span>
                    {item.organization}
                    {item.location && <span> · {item.location}</span>}
                  </p>
                </div>
                <p className="shrink-0 text-white">{formatActivityDates(item)}</p>
              </div>
              {item.description && <p className="p-4">{item.description}</p>}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
