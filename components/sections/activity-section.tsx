import { ActivityCard } from "@/components/activities/activity-card";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";
import { activityKey, type ActivityType } from "@/lib/activities";
import type { ActivityItem } from "@/lib/content";

type ActivitySectionProps = {
  /** Section anchor and title, e.g. "certificates". */
  name: string;
  /** The /activities tab that "View all" opens. */
  type: ActivityType;
  items: readonly ActivityItem[];
};

/** One activity type as a card grid, e.g. #certificates or #competitions. */
export function ActivitySection({ name, type, items }: ActivitySectionProps) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby={name} className="reveal py-12">
      <Container className="flex flex-col gap-12">
        <SectionTitle id={name} name={name} viewAllHref={`/activities?type=${type}`} />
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
