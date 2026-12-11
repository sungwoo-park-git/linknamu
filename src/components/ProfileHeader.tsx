import Image from "next/image";
import { profile } from "@/lib/profile";

export default function ProfileHeader() {
  return (
    <header className="flex flex-col items-center gap-5 text-center">
      <div className="relative h-32 w-32 overflow-hidden rounded-full bg-orange-100 shadow-[0_18px_40px_-12px_rgba(190,110,50,0.45)] ring-[6px] ring-white/80">
        {profile.photoUrl ? (
          <Image
            src={profile.photoUrl}
            alt={`${profile.name} 프로필 사진`}
            fill
            sizes="128px"
            priority
            unoptimized
            className="object-cover object-top"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-3xl font-semibold text-stone-500">
            {profile.name.charAt(0)}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight text-stone-800">
          {profile.name}
        </h1>
        <p className="text-sm leading-relaxed text-stone-600">{profile.bio}</p>
      </div>
    </header>
  );
}
