import { World } from "@/components/World";
import { getProjects } from "@/content/projects";
import { getAchievements } from "@/content/achievements";
import { profile } from "@/content/profile";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.name,
            description: profile.title,
            email: profile.email,
            sameAs: [profile.github, profile.telegram],
            affiliation: {
              "@type": "CollegeOrUniversity",
              name: profile.university,
            },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <World projects={getProjects()} achievements={getAchievements()} />
    </>
  );
}
