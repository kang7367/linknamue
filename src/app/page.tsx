import ProfileHeader from "@/components/ProfileHeader";
import LinkCard from "@/components/LinkCard";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-[26rem] flex-col items-center px-7 pb-10 pt-20 sm:pt-24">
      <div className="absolute right-6 top-6">
        <ThemeToggle />
      </div>

      <ProfileHeader name={profile.name} bio={profile.bio} avatar={profile.avatar} />

      <ul className="mt-12 flex w-full flex-col gap-4">
        {profile.links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} />
          </li>
        ))}
      </ul>

      <footer className="mt-auto pt-16 text-xs font-medium tracking-wide text-stone-400 dark:text-stone-500">
        🌳 링크나무
      </footer>
    </main>
  );
}
