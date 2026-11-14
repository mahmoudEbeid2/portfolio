import { ActivityCard } from "@/components/activities/activity-card";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";
import { activityKey } from "@/lib/activities";
import type { ActivityItem } from "@/lib/content";

/** Certificates as cards, each with its image and a verify link when there is one. */
export function Certificates({ items }: { items: readonly ActivityItem[] }) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="certificates" className="reveal py-12">
      <Container className="flex flex-col gap-12">
        <SectionTitle
          id="certificates"
          name="certificates"
          viewAllHref="/activities?type=certificate"
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={activityKey(item)}>
              <ActivityCard activity={item} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
