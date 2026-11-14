import { Fragment, type CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { GitHubIcon } from "@/components/ui/icons";
import { Octicon } from "@/components/ui/octicon";
import { ProfilePhoto } from "@/components/ui/profile-photo";
import { SectionMark, SectionMarkFrame } from "@/components/ui/section-mark";
import type { Profile } from "@/lib/content";
import { getCvLink } from "@/lib/cv-link";
import { githubProfileUrl, githubUsername } from "@/lib/site";
import { CvButton } from "./cv-button";

function separator(index: number, total: number): string {
  if (index === 0) return "";
  return index === total - 1 ? " and " : ", ";
}

/** The headline doubles as the hero title; `|` splits it into accent-separated parts. */
function headlineParts(headline: string): string[] {
  return headline
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean);
}

/** Staggers the hero intro: each step starts a little after the one before. */
function step(index: number): CSSProperties {
  return { "--i": index } as CSSProperties;
}

export function Hero({ profile }: { profile: Profile }) {
  const { name, fullName, roles, headline, photo, cvUrl } = profile;
  const [firstName, ...rest] = fullName.split(" ");
  const lastName = rest.join(" ");

  return (
    <section aria-labelledby="hero-title" className="py-12 md:py-16">
      <Container className="grid items-center gap-12 md:grid-cols-[1fr_minmax(0,420px)]">
        <div className="flex flex-col items-start gap-6">
          <p className="hero-rise text-gray" style={step(0)}>
            <span className="text-primary">&gt;</span> hello, I&apos;m
          </p>
          <h1 id="hero-title" className="flex flex-col items-start gap-5">
            <span
              className="hero-rise text-[44px] leading-[1.1] font-bold text-white sm:text-[56px]"
              style={step(1)}
            >
              {firstName} {lastName && <span className="text-primary">{lastName}</span>}
            </span>
            <span aria-hidden="true" className="hero-bar block h-[3px] w-16 bg-primary" />
            <span className="text-lg leading-relaxed font-medium text-gray sm:text-xl">
              {headline ? (
                headlineParts(headline).map((part, index) => (
                  <Fragment key={part}>
                    {index > 0 && (
                      <>
                        <span className="sr-only">, </span>
                        <span
                          aria-hidden="true"
                          className="hero-rise mx-2 text-primary"
                          style={step(index + 2)}
                        >
                          |
                        </span>
                      </>
                    )}
                    <span className="hero-rise" style={step(index + 2)}>
                      {part}
                    </span>
                  </Fragment>
                ))
              ) : (
                <span className="hero-rise" style={step(2)}>
                  {name} is a{" "}
                  {roles.map((role, index) => (
                    <Fragment key={role}>
                      {separator(index, roles.length)}
                      <span className="text-primary">{role}</span>
                    </Fragment>
                  ))}
                </span>
              )}
              <span aria-hidden="true" className="caret" />
            </span>
          </h1>
          <div className="flex flex-wrap gap-4">
            <ButtonLink href="/contacts">Contact me !!</ButtonLink>
            {cvUrl && <CvButton {...getCvLink(cvUrl)} />}
          </div>
        </div>

        <div className="flex flex-col">
          {photo ? (
            <SectionMarkFrame>
              <ProfilePhoto
                src={photo}
                alt={fullName}
                priority
                className="relative aspect-[457/386] w-full"
              />
            </SectionMarkFrame>
          ) : (
            <SectionMark link={{ href: githubProfileUrl, label: "GitHub profile" }}>
              <Octicon name="mark-github" />
            </SectionMark>
          )}
          <a
            href={githubProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center gap-2 border border-line p-2 transition-colors hover:text-white"
          >
            <GitHubIcon className="size-4 shrink-0" />@{githubUsername}
          </a>
        </div>
      </Container>
    </section>
  );
}
