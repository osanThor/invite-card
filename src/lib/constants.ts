import type { SectionType, TemplateId } from "@/lib/types";

export const templates: Array<{
  id: TemplateId;
  label: string;
  description: string;
}> = [
  { id: "simple", label: "심플형", description: "여백과 정보 전달 중심의 기본 템플릿" },
  { id: "romantic", label: "감성형", description: "사진과 문장을 부드럽게 보여주는 템플릿" },
  { id: "classic", label: "클래식형", description: "격식 있는 청첩장 톤에 맞춘 템플릿" },
  { id: "modern", label: "모던형", description: "선명한 대비와 간결한 구성의 템플릿" },
  { id: "flower", label: "플라워형", description: "따뜻한 색감과 장식 요소를 더한 템플릿" }
];

export const sectionOptions: Array<{
  type: SectionType;
  label: string;
  description: string;
}> = [
  { type: "banner", label: "메인 배너", description: "대표 이미지, 제목, 부제목을 설정합니다." },
  { type: "gallery", label: "갤러리", description: "여러 장의 사진을 업로드하고 순서를 바꿉니다." },
  { type: "carousel", label: "카라솔", description: "선택한 사진을 슬라이드 형태로 보여줍니다." },
  { type: "map", label: "지도", description: "예식장 위치와 길찾기 버튼을 제공합니다." },
  { type: "account", label: "계좌번호", description: "신랑, 신부, 부모님 계좌를 복사할 수 있습니다." },
  { type: "guestbook", label: "방명록", description: "하객의 축하 메시지를 받고 관리합니다." },
  { type: "music", label: "음악", description: "BGM을 선택하거나 파일을 등록합니다." },
  { type: "schedule", label: "일정", description: "예식 시간과 D-day를 안내합니다." },
  { type: "share", label: "공유", description: "카카오톡 공유, 링크 복사, QR을 준비합니다." }
];

export const mvpFeatures = [
  {
    title: "제작자 편집",
    description: "기본 정보, 템플릿, 섹션 노출 여부를 하나의 편집 플로우에서 관리합니다."
  },
  {
    title: "공개 청첩장",
    description: "하객이 모바일에서 바로 확인할 수 있는 공개 페이지와 OG 메타를 제공합니다."
  },
  {
    title: "하객 인터랙션",
    description: "방명록, 계좌 복사, 지도 열기, 공유 기능을 모바일 UX에 맞춥니다."
  },
  {
    title: "확장 구조",
    description: "RSVP, 음악, 통계, 결제, 관리자 기능을 단계적으로 붙일 수 있게 나눕니다."
  }
];

// 제작자 서비스 플로우 (로그인 → 추억 보관)
export const serviceFlow = [
  "로그인",
  "이벤트 생성",
  "기본 정보 입력",
  "하객 그룹 설정",
  "경험 템플릿 선택",
  "노코드 편집",
  "개인화 링크 생성",
  "추억 보관"
];

// 핵심 가치 제안: 정보 전달 → 경험 설계
export const valueProps: Array<{
  eyebrow: string;
  title: string;
  description: string;
}> = [
  {
    eyebrow: "기존 모바일 청첩장",
    title: "정보를 전달한다",
    description:
      "정형화된 템플릿 안에서 하객은 예식 정보를 한 번 확인하고 끝나는 일회성 소비에 머뭅니다."
  },
  {
    eyebrow: "인터랙티브 이벤트 초대장",
    title: "경험을 설계한다",
    description:
      "하객이 직접 참여하고 상호작용하며, 행사 전·중·후의 모든 순간을 이어 가는 초대 경험을 만듭니다."
  }
];

// 경험 템플릿 (클래식 / 티켓형 / 게임형)
export const experienceTemplates: Array<{
  id: string;
  badge: string;
  title: string;
  description: string;
  items: string[];
}> = [
  {
    id: "classic",
    badge: "Classic",
    title: "클래식 템플릿",
    description: "예식 정보, 갤러리, 지도, 계좌, 방명록을 담은 전통적인 모바일 청첩장.",
    items: ["예식 정보 · 갤러리", "지도 · 계좌", "방명록"]
  },
  {
    id: "ticket",
    badge: "Ticket",
    title: "티켓형 템플릿",
    description: "초대장을 탑승권·티켓처럼 표현해 설레는 첫인상을 만듭니다.",
    items: ["비행기 탑승권", "콘서트 티켓", "기차표"]
  },
  {
    id: "game",
    badge: "Game",
    title: "게임형 템플릿",
    description: "미션을 풀며 청첩장 내용을 확인하는 참여형 경험을 제공합니다.",
    items: ["미션 카드", "진행률 시스템", "스탬프 UI"]
  }
];

// 노코드 빌더 기능
export const builderFeatures: Array<{ title: string; description: string }> = [
  { title: "섹션 추가 · 삭제", description: "필요한 섹션을 골라 자유롭게 구성합니다." },
  { title: "활성화 · 비활성화", description: "노출할 섹션을 토글로 간단히 제어합니다." },
  { title: "드래그 앤 드롭 정렬", description: "원하는 순서로 섹션을 끌어 배치합니다." },
  { title: "실시간 모바일 미리보기", description: "편집 결과를 즉시 모바일 화면으로 확인합니다." }
];

// 하객 맞춤형 시크릿 티켓
export const personalizationItems: Array<{ title: string; description: string }> = [
  {
    title: "하객별 고유 링크",
    description: "모든 하객이 자신만의 개인화 링크를 부여받습니다."
  },
  {
    title: "그룹별 콘텐츠 노출",
    description: "가족·친구·직장 동료 등 관계에 따라 콘텐츠가 다르게 보입니다."
  },
  {
    title: "맞춤 환영 메시지",
    description: "하객 한 명 한 명에게 어울리는 인사로 초대를 시작합니다."
  },
  {
    title: "개인별 미션 제공",
    description: "그룹과 관계에 맞춘 미션으로 참여를 자연스럽게 유도합니다."
  }
];

// 하객 참여 & 행사 종료 후 경험
export const engagementItems: Array<{ title: string; description: string }> = [
  {
    title: "미션 카드",
    description: "방명록 작성, 사진 업로드, 축하 인사 같은 미션으로 함께 참여합니다."
  },
  {
    title: "참여 현황",
    description: "진행률과 스탬프로 참여한 만큼 채워지는 재미를 제공합니다."
  },
  {
    title: "엔딩 크레딧",
    description: "행사 후 감사 메시지와 함께한 하객 목록을 영화 크레딧처럼 보여줍니다."
  },
  {
    title: "개인별 추억 페이지",
    description: "참여 기록과 업로드한 콘텐츠를 추억 타임라인으로 보관합니다."
  }
];
