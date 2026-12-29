import {
  ArrowRight,
  CalendarDays,
  Copy,
  GalleryHorizontalEnd,
  Gamepad2,
  Heart,
  LayoutGrid,
  MapPin,
  MessageCircle,
  Music,
  Share2,
  Sparkles,
  Ticket,
  Trophy,
  UserCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { InvitationPreview } from "@/components/invitation/invitation-preview";
import {
  builderFeatures,
  engagementItems,
  experienceTemplates,
  personalizationItems,
  sectionOptions,
  serviceFlow,
  valueProps
} from "@/lib/constants";
import { sampleInvitation } from "@/lib/sample-data";

const iconMap = {
  banner: Heart,
  gallery: GalleryHorizontalEnd,
  carousel: GalleryHorizontalEnd,
  map: MapPin,
  account: Copy,
  guestbook: MessageCircle,
  music: Music,
  schedule: CalendarDays,
  share: Share2
};

const templateIconMap = {
  classic: Heart,
  ticket: Ticket,
  game: Gamepad2
} as const;

const builderFlow = ["로그인", "이벤트 생성", "노코드 편집", "개인화 링크", "공유"];
const guestFlow = ["개인화 링크 접속", "맞춤 콘텐츠 확인", "RSVP · 미션", "방명록 작성", "엔딩 크레딧"];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-12 md:min-h-[calc(100svh-64px)] md:grid-cols-[minmax(0,1fr)_400px] md:items-center md:px-8 md:py-16 lg:px-10">
        <div className="flex flex-col justify-center gap-10">
          <div className="max-w-3xl">
            <Eyebrow>
              <Sparkles size={13} />
              No-code event invitation builder
            </Eyebrow>
            <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.15] tracking-tight md:text-6xl">
              초대장을 만드는 게 아니라,
              <br />
              <span className="text-brand">경험을 설계</span>합니다
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-muted md:text-lg">
              코딩 없이 클래식·티켓형·게임형 초대장을 직접 만들고, 하객에게는 관계에 맞춘
              개인화된 경험을 제공하는 인터랙티브 이벤트 초대장 노코드 빌더입니다.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/invitations/new" size="lg">
                초대장 만들기
                <ArrowRight size={18} className="ml-2" />
              </Button>
              <Button href="/sample" variant="secondary" size="lg">
                샘플 보기
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 lg:grid-cols-8">
            {serviceFlow.map((item, index) => (
              <div key={item} className="border-t border-line pt-3">
                <p className="font-mono text-xs text-brand">{String(index + 1).padStart(2, "0")}</p>
                <p className="mt-1 text-sm font-semibold leading-snug">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="absolute -inset-8 -z-10 rounded-full bg-brand/10 blur-3xl" />
          <InvitationPreview invitation={sampleInvitation} />
        </div>
      </section>

      {/* 핵심 가치 */}
      <section id="value" className="scroll-mt-20 border-y border-line bg-surface/55">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:px-10">
          <Eyebrow>Our value</Eyebrow>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
            정보 전달을 넘어 경험으로
          </h2>
          <div className="mt-10 grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
            <div className="rounded-2xl border border-line bg-surface p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                {valueProps[0].eyebrow}
              </p>
              <p className="mt-3 text-xl font-semibold">{valueProps[0].title}</p>
              <p className="mt-3 text-sm leading-7 text-muted">{valueProps[0].description}</p>
            </div>
            <div className="grid place-items-center">
              <span className="grid size-11 place-items-center rounded-full border border-brand/30 bg-brand-soft text-brand">
                <ArrowRight className="rotate-90 md:rotate-0" size={20} />
              </span>
            </div>
            <div className="rounded-2xl border border-brand/30 bg-brand-soft p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                {valueProps[1].eyebrow}
              </p>
              <p className="mt-3 text-xl font-semibold">{valueProps[1].title}</p>
              <p className="mt-3 text-sm leading-7 text-muted">{valueProps[1].description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 경험 템플릿 */}
      <section id="templates" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16 md:px-8 lg:px-10">
        <Eyebrow>Experience templates</Eyebrow>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
          목적과 취향에 맞는 경험 템플릿
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {experienceTemplates.map((template) => {
            const Icon = templateIconMap[template.id as keyof typeof templateIconMap] ?? Sparkles;

            return (
              <div
                key={template.id}
                className="group flex flex-col rounded-2xl border border-line bg-surface p-7 transition-all hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl hover:shadow-brand/10"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-brand-soft text-brand">
                    <Icon size={20} />
                  </span>
                  <span className="rounded-full border border-line px-3 py-1 text-xs font-medium tracking-wide text-muted">
                    {template.badge}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold">{template.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{template.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {template.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-cream px-3 py-1 text-xs text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* 노코드 빌더 */}
      <section id="builder" className="scroll-mt-20 border-y border-line bg-surface/55">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[300px_1fr] md:px-8 lg:px-10">
          <div>
            <Eyebrow>No-code builder</Eyebrow>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
              코드 없이 섹션을 조합
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              섹션을 추가하고 정렬해 나만의 초대장을 완성합니다. 모든 변경은 실시간 모바일
              미리보기로 바로 확인됩니다.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {builderFeatures.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-brand/30"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand">
                  <LayoutGrid size={18} />
                </span>
                <h3 className="mt-4 font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 빌더 섹션 */}
      <section id="sections" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16 md:px-8 lg:px-10">
        <Eyebrow>Builder sections</Eyebrow>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
          조합할 수 있는 편집 단위
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sectionOptions.map((section) => {
            const Icon = iconMap[section.type];

            return (
              <div
                key={section.type}
                className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-brand/30"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand">
                  <Icon size={18} />
                </span>
                <h3 className="mt-4 font-semibold">{section.label}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{section.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 시크릿 티켓 */}
      <section id="secret-ticket" className="scroll-mt-20 border-y border-line bg-surface/55">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[300px_1fr] md:px-8 lg:px-10">
          <div>
            <Eyebrow>Secret ticket</Eyebrow>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
              하객 맞춤형 시크릿 티켓
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              모든 하객이 고유한 링크를 받고, 관계에 따라 서로 다른 콘텐츠와 미션을
              경험합니다.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {personalizationItems.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-brand/30"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand">
                  <UserCheck size={18} />
                </span>
                <h3 className="mt-4 font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 행사 전·중·후 */}
      <section id="engagement" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16 md:px-8 lg:px-10">
        <Eyebrow>During &amp; after</Eyebrow>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
          행사 전·중·후를 잇는 경험
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {engagementItems.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-brand/30"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand">
                <Trophy size={18} />
              </span>
              <h3 className="mt-4 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 플로우 */}
      <section id="flow" className="scroll-mt-20 border-t border-line bg-surface/55">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-16 md:grid-cols-2 md:px-8 lg:px-10">
          <div className="rounded-2xl border border-line bg-surface p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              제작자 플로우
            </p>
            <ul className="mt-6 space-y-4">
              {builderFlow.map((step, index) => (
                <li key={step} className="flex items-center gap-3 text-sm">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-soft font-mono text-xs text-brand">
                    {index + 1}
                  </span>
                  <span className="font-medium">{step}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              하객 플로우
            </p>
            <ul className="mt-6 space-y-4">
              {guestFlow.map((step, index) => (
                <li key={step} className="flex items-center gap-3 text-sm">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-cream font-mono text-xs text-muted">
                    {index + 1}
                  </span>
                  <span className="font-medium">{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-brand-soft via-surface to-cream px-6 py-16 text-center">
          <div className="absolute -right-12 -top-12 size-48 rounded-full bg-blush/20 blur-3xl" />
          <div className="absolute -bottom-16 -left-10 size-56 rounded-full bg-brand/10 blur-3xl" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-semibold leading-snug tracking-tight md:text-4xl">
              사람과 사람 사이의 경험을 설계하세요
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted">
              행사 전·중·후의 모든 순간을 연결하는 인터랙티브 이벤트 초대장,
              지금 만들어 보세요.
            </p>
            <div className="mt-9 flex justify-center">
              <Button href="/invitations/new" size="lg">
                <Sparkles size={18} className="mr-2" />
                초대장 만들기
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
