import { homeDefaults, type HomeContent } from "@/content/home";
import Link from "next/link";
import { BlockButton, BloomGrid, Photo } from "@/components/brand";
import { Glyph } from "@/components/icons";

type TeamMember = {
  name: string;
  role: string;
  href: string;
  /** The portrait's address. */
  imageSrc?: string;
  /** Shown on hover. */
  bio?: string;
  linkedin?: string;
  /** Label block colour (a bg-* class). */
  tone: string;
};

/** "The people behind the work": the team's portraits and the bloom strip. */
export function Team({
  content: c = homeDefaults.team,
}: {
  content?: HomeContent["team"];
}) {
  const tones = ["bg-navy-100", "bg-lilac-200", "bg-blue-200", "bg-paper-100"];
  const members: TeamMember[] = c.members.map((m, i) => ({
    name: m.name,
    role: m.role,
    href: m.href || "/our-team",
    imageSrc: m.image ?? undefined,
    bio: m.bio,
    linkedin: m.linkedin,
    tone: tones[i % tones.length],
  }));
  return (
    <section className="overflow-hidden bg-blue-900 text-white">
      <div className="mx-auto max-w-[1440px] px-6 pt-20 md:px-16 lg:pt-28">
        <div className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)]">
          <div>
            <p className="mb-4 text-sm text-white/75" data-reveal="rise">
              {c.eyebrow}
            </p>
            <h2 className="type-h2-lg" data-reveal="group">
              {c.title.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </div>
          <div data-reveal="rise">
            <p className="type-body max-w-md text-white/80">{c.body}</p>
            <div className="mt-6">
              <BlockButton href={c.ctaHref} variant="light">
                {c.ctaLabel}
              </BlockButton>
            </div>
          </div>
        </div>

        <ul
          className={`mt-16 grid gap-4 sm:grid-cols-2 lg:mt-24 ${
            members.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"
          }`}
          data-reveal="group"
        >
          {members.map((member, i) => (
            <li key={`${member.name}-${i}`}>
              {/* On hover the photo zooms and a short bio slides up. */}
              <div className="group relative aspect-[4/5] overflow-hidden bg-paper-300 text-blue-900">
                {/* The photo fills the space above the name plate (about 6rem
                    tall), so the plate never covers a face. */}
                <div className="absolute inset-x-0 bottom-24 top-0 transition-transform duration-200 ease-out group-hover:scale-[1.04]">
                  <Photo
                    src={member.imageSrc}
                    alt={member.name}
                    slot="Team portrait"
                    // Tall portraits keep the head; a hotspot is centred in
                    // the photo area, which is a little wider than it is tall.
                    position="50% 0%"
                    frame={1.1}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <Link
                  href={member.href}
                  aria-label={`${member.name}, ${member.role}`}
                  className="absolute inset-0"
                />
                <div
                  className={`pointer-events-none absolute inset-x-0 bottom-0 min-h-24 py-5 pl-6 pr-14 ${member.tone}`}
                >
                  <p className="font-medium leading-snug">{member.name}</p>
                  <p className="mt-1 text-xs text-blue-900/75">{member.role}</p>
                  {(member.bio || member.linkedin) && (
                    <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within:grid-rows-[1fr] group-hover:grid-rows-[1fr] motion-reduce:transition-none">
                      <div className="overflow-hidden">
                        {member.bio && (
                          <p className="pt-3 text-[13px] leading-snug text-blue-900/80">
                            {member.bio}
                          </p>
                        )}
                        {member.linkedin && (
                          <a
                            href={member.linkedin}
                            className="pointer-events-auto mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium underline-offset-2 hover:underline"
                          >
                            LinkedIn
                            <Glyph name="arrow-up-right" size={10} />
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
                <span className="pointer-events-none absolute bottom-0 right-0 flex size-10 items-center justify-center bg-white transition-colors duration-200 group-hover:bg-mist-300">
                  <Glyph name="arrow-up-right" size={13} />
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Bloom strip, cropped at the frame edge */}
      <BloomGrid
        cols={48}
        rows={3}
        budClass="text-blue-700"
        bloomClass="text-tan-300"
        bloomIn="wave"
        className="mt-14 w-[max(100%,1800px)] max-w-none"
      />
    </section>
  );
}
