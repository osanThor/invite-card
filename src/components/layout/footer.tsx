import Link from "next/link";
import { Heart, Mail, MapPin } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface/60">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-[minmax(0,1fr)_180px_180px] md:px-8 lg:px-10">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-sm font-semibold"
          >
            <span className="grid size-9 place-items-center rounded-full bg-brand text-white shadow-sm shadow-brand/25">
              <Heart size={16} fill="currentColor" />
            </span>
            My Journey, Our Invitation
          </Link>
          <p className="mt-4 max-w-md text-sm leading-6 text-muted">
            코딩 없이 클래식·티켓형·게임형 초대장을 만들고 하객에게 개인화된
            경험을 제공하는 인터랙티브 이벤트 초대장 노코드 빌더입니다.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm text-muted">
            <span className="inline-flex items-center gap-1">
              <Mail size={15} />
              hello@wedding-card.local
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin size={15} />
              Seoul, Korea
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-line px-5 py-4 text-center text-xs text-muted">
        © {year} My Journey, Our Invitation. All rights reserved.
      </div>
    </footer>
  );
}
