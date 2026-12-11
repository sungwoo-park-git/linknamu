import Image from "next/image";
import { profile } from "@/lib/profile";

export default function ProfileHeader() {
  return (
    <header className="flex flex-col items-center gap-4 text-center">
      <div className="relative h-28 w-28 overflow-hidden rounded-full bg-zinc-200 ring-4 ring-white shadow-md dark:bg-zinc-800 dark:ring-zinc-900">
        {profile.photoUrl ? (
          <Image
            src={profile.photoUrl}
            alt={`${profile.name} 프로필 사진`}
            fill
            sizes="112px"
            priority
            unoptimized
            className="object-cover"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-3xl font-semibold text-zinc-500 dark:text-zinc-400">
            {profile.name.charAt(0)}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
          {profile.name}
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">{profile.bio}</p>
      </div>
    </header>
  );
}
