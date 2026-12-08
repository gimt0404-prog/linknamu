import LinkCard from "@/components/LinkCard";
import BackgroundGlow from "@/components/BackgroundGlow";
import ProfileHeader from "@/components/ProfileHeader";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="relative isolate mx-auto flex w-full max-w-md flex-1 flex-col items-center px-5 py-12 sm:py-16">
      <BackgroundGlow />
      <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />
      <ul className="mt-8 flex w-full flex-col gap-3">
        {profile.links.map((link) => (
          <li key={link.id}>
            <LinkCard {...link} />
          </li>
        ))}
      </ul>
    </main>
  );
}
