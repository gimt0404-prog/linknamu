import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 그라데이션 테두리 + 아래로 떨어지는 그림자로 살짝 떠 있는 느낌 */}
      <div className="rounded-full bg-gradient-to-br from-white/60 via-violet-300/30 to-white/5 p-[3px] shadow-[0_12px_32px_-6px_rgba(0,0,0,0.7),0_0_40px_-10px_rgba(139,92,246,0.55)]">
        <div className="relative h-24 w-24 overflow-hidden rounded-full">
          <Image
            src={image}
            alt={`${name} 프로필 사진`}
            width={96}
            height={96}
            priority
            className="h-full w-full object-cover"
          />
          {/* 위쪽 하이라이트와 아래쪽 음영 */}
          <span className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_2px_4px_rgba(255,255,255,0.45),inset_0_-8px_16px_rgba(0,0,0,0.35)]" />
        </div>
      </div>
      <h1 className="mt-5 text-xl font-bold tracking-tight">{name}</h1>
      <p className="mt-1 text-sm text-foreground/60">{bio}</p>
    </header>
  );
}
