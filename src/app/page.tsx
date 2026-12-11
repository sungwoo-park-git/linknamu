import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links } from "@/lib/profile";

export default function Home() {
  return (
    <div className="flex flex-1 justify-center">
      <main className="flex w-full max-w-md flex-col items-center gap-12 px-6 py-16 sm:py-24">
        <ProfileHeader />
        <nav className="flex w-full flex-col gap-5">
          {links.map((link) => (
            <LinkCard key={link.id} link={link} />
          ))}
        </nav>
      </main>
    </div>
  );
}
