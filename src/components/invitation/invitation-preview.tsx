import Image from "next/image";
import { CalendarDays, Copy, MapPin, MessageCircle, Share2 } from "lucide-react";
import type { Invitation } from "@/lib/types";

type InvitationPreviewProps = {
  invitation: Invitation;
};

export function InvitationPreview({ invitation }: InvitationPreviewProps) {
  return (
    <article className="w-full max-w-[380px] overflow-hidden rounded-[32px] border border-line bg-cream shadow-2xl shadow-brand/15 ring-1 ring-black/[0.03]">
      <div className="relative aspect-[4/5]">
        <Image
          src={invitation.heroImageUrl}
          alt={`${invitation.groomName} ${invitation.brideName} 모바일 청첩장 대표 이미지`}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-7 text-white">
          <p className="text-xs uppercase tracking-[0.25em] text-white/80">We invite you</p>
          <h2 className="mt-2 text-4xl font-semibold">
            {invitation.groomName} & {invitation.brideName}
          </h2>
          <p className="mt-3 flex items-center gap-2 text-sm">
            <CalendarDays size={16} />
            {invitation.weddingDateLabel}
          </p>
        </div>
      </div>
      <div className="space-y-5 p-6">
        <section>
          <p className="text-center text-sm leading-7 text-muted">{invitation.greeting}</p>
        </section>
        <section className="rounded-2xl border border-line bg-surface p-4">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <MapPin size={16} className="text-brand" />
            {invitation.venueName}
          </p>
          <p className="mt-2 text-sm text-muted">{invitation.venueAddress}</p>
        </section>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "계좌", icon: Copy },
            { label: "방명록", icon: MessageCircle },
            { label: "공유", icon: Share2 }
          ].map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                className="flex h-16 flex-col items-center justify-center gap-1.5 rounded-2xl border border-line bg-surface text-xs font-semibold transition hover:border-brand/40 hover:bg-brand-soft"
                type="button"
              >
                <Icon size={17} className="text-brand" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}
