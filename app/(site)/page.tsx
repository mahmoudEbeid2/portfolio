import { ExperienceTimeline } from "@/components/about/experience-timeline";
import { VolunteeringTimeline } from "@/components/about/volunteering-timeline";
import { AboutPreview } from "@/components/sections/about-preview";
import { ActivitySection } from "@/components/sections/activity-section";
import { BeyondCode } from "@/components/sections/beyond-code";
import { Contacts } from "@/components/sections/contacts";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Hero } from "@/components/sections/hero";
import { QuoteBlock } from "@/components/sections/quote-block";
import { Skills } from "@/components/sections/skills";
import { PersonJsonLd } from "@/components/seo/person-json-ld";
import { isBeyondCode, isCertificate, isCompetition, isVolunteering } from "@/lib/activities";
import {
  getActivities,
  getExperience,
  getProfile,
  getProjects,
  getQuote,
  getSkills,
} from "@/lib/content";

export default async function HomePage() {
  const [profile, quote, projects, experience, activities, skills] = await Promise.all([
    getProfile(),
    getQuote(),
    getProjects(),
    getExperience(),
    getActivities(),
    getSkills(),
  ]);

  return (
    <>
      <PersonJsonLd profile={profile} />
      <Hero profile={profile} />
      <QuoteBlock quote={quote} />
      <FeaturedProjects projects={projects} />
      <Skills groups={skills} />
      <ExperienceTimeline items={experience.filter((item) => !item.internship)} />
      <ExperienceTimeline
        name="internships"
        items={experience.filter((item) => item.internship)}
      />
      <ActivitySection
        name="certificates"
        type="certificate"
        items={activities.filter(isCertificate)}
      />
      <ActivitySection
        name="competitions"
        type="competition"
        items={activities.filter(isCompetition)}
      />
      <VolunteeringTimeline items={activities.filter(isVolunteering)} />
      <BeyondCode activities={activities.filter(isBeyondCode)} />
      <AboutPreview profile={profile} />
      <Contacts profile={profile} />
    </>
  );
}
