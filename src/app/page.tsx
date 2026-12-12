import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import { links } from "@/lib/profile";

export default function Home() {
  return (
    <div className="flex flex-1 justify-center bg-zinc-50 dark:bg-black">
      <main className="flex w-full max-w-md flex-col items-center gap-10 px-5 py-14 sm:py-20">
        <ProfileHeader />
        <LinkList links={links} />
      </main>
    </div>
  );
}
