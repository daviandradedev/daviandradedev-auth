export type PortfolioApp = {
  id: string;
  nameKey: string;
  href: string;
  description: { en: string; pt: string };
  pair?: string;
};

export type ExternalLink = {
  id: string;
  nameKey: string;
  href: string;
  description: { en: string; pt: string };
};

function appHref(configured: string | undefined, fallback: string) {
  const value = configured?.trim();
  return value || fallback;
}

export const ssoApps: PortfolioApp[] = [
  {
    id: "work-schedule",
    nameKey: "apps.workSchedule",
    href: appHref(process.env.NEXT_PUBLIC_APP_WORK_SCHEDULE_URL, "https://work-schedule.daviandrade.dev"),
    description: {
      en: "On-site work schedule generator.",
      pt: "Gerador de escalas de trabalho presencial.",
    },
  },
  {
    id: "seriesaholic",
    nameKey: "apps.seriesaholic",
    href: appHref(process.env.NEXT_PUBLIC_APP_SERIESAHOLIC_URL, "https://seriesaholic.daviandrade.dev"),
    description: {
      en: "Track series, episodes, and watch progress.",
      pt: "Acompanhe séries, episódios e progresso de visualização.",
    },
  },
  {
    id: "riteflow",
    nameKey: "apps.riteflow",
    href: appHref(process.env.NEXT_PUBLIC_APP_RITEFLOW_URL, "https://riteflow.daviandrade.dev"),
    description: {
      en: "Evidence-first Scrum ceremonies: board signals, retros, dailies, and improvement loops.",
      pt: "Cerimônias Scrum a partir da evidência: sinais do board, retros, dailies e loops de melhoria.",
    },
  },
  {
    id: "clearsplit",
    nameKey: "apps.clearsplit",
    href: appHref(process.env.NEXT_PUBLIC_APP_CLEARSPLIT_URL, "https://clearsplit.daviandrade.dev"),
    description: {
      en: "Group bill splitting with static Pix QR codes, cash tracking, and exportable receipts.",
      pt: "Divisão de contas em grupo com QR Code Pix, pagamentos em espécie e extrato exportável.",
    },
  },
  {
    id: "prospector",
    nameKey: "apps.prospector",
    href: appHref(process.env.NEXT_PUBLIC_APP_PROSPECTOR_URL, "https://prospector.daviandrade.dev"),
    description: {
      en: "Prospecting CRM with Google Maps discovery, site/agency auditing, and manual WhatsApp outreach.",
      pt: "CRM de prospecção com busca no Google Maps, auditoria de sites/agências e abordagem no WhatsApp.",
    },
  },
  {
    id: "asebili-student",
    nameKey: "apps.asebiliStudent",
    pair: "asebili",
    href: appHref(process.env.NEXT_PUBLIC_APP_ASEBILI_STUDENT_URL, "https://asebili-student.daviandrade.dev"),
    description: {
      en: "Asebili LMS Student Portal.",
      pt: "Portal do Aluno Asebili LMS.",
    },
  },
  {
    id: "asebili-instructor",
    nameKey: "apps.asebiliInstructor",
    pair: "asebili",
    href: appHref(process.env.NEXT_PUBLIC_APP_ASEBILI_INSTRUCTOR_URL, "https://asebili-instructor.daviandrade.dev"),
    description: {
      en: "Asebili LMS Instructor Portal.",
      pt: "Portal do Instrutor Asebili LMS.",
    },
  },
];

export const externalLinks: ExternalLink[] = [
  {
    id: "portfolio",
    nameKey: "apps.portfolio",
    href: appHref(process.env.NEXT_PUBLIC_APP_PORTFOLIO_URL, "https://daviandrade.dev"),
    description: {
      en: "Personal portfolio site.",
      pt: "Site do portfólio pessoal.",
    },
  },
];

export const portfolioApps = ssoApps;

export function appNameKeyForHref(href: string) {
  let origin: string;
  try {
    origin = new URL(href).origin;
  } catch {
    return null;
  }

  const match = [...ssoApps, ...externalLinks].find((app) => {
    try {
      return new URL(app.href).origin === origin;
    } catch {
      return false;
    }
  });

  return match?.nameKey ?? null;
}
