import Link from "next/link";
import { Heart, LogIn, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:px-8 lg:px-10">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 text-sm font-semibold"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand text-white shadow-sm shadow-brand/25">
            <Heart size={16} fill="currentColor" />
          </span>
          <span className="truncate tracking-tight">My Journey, Our Invitation</span>
        </Link>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            href="/login"
            variant="ghost"
            className="hidden sm:inline-flex"
          >
            <LogIn size={16} className="mr-2" />
            로그인
          </Button>
          <Button href="/invitations/new">
            <Sparkles size={16} className="mr-2" />
            만들기
          </Button>
        </div>
      </div>
    </header>
  );
}
