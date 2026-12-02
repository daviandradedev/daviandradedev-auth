"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { Globe, Mail, Menu, X } from "lucide-react";
import { BrandWordmark } from "@/components/brand-wordmark";
import { LanguageToggle } from "@/components/language-toggle";
import { ThemeToggle } from "@/components/theme-toggle";
import { useLanguage } from "@/lib/contexts/language-context";

export function SiteHeader() {
  const { language, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const openMenuLabel = language === "pt" ? "Abrir menu" : "Open menu";
  const closeMenuLabel = language === "pt" ? "Fechar menu" : "Close menu";

  return (
    <>
      <header className="site-header" aria-label={t("a11y.siteHeader")}>
        <div className="site-header-inner">
          <a href="https://daviandrade.dev" className="brand-lockup header-wordmark">
            <BrandWordmark />
            <span className="sr-only">{t("brand")}</span>
          </a>

          <Link href="/" className="project-brand">
            <span className="project-brand-initial">D</span>AVIANDRADE AUTH
          </Link>

          <div
            className="preferences-bar header-desktop-controls"
            role="group"
            aria-label={t("a11y.preferencesToolbar")}
          >
            <a
              href={`https://daviandrade.dev/contact?lang=${language}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t("contact.nav")}. ${t("a11y.opensInNewTab")}`}
              className="header-nav-link"
            >
              {t("contact.nav")}
            </a>
            <LanguageToggle />
            <ThemeToggle />
          </div>

          <button
            type="button"
            className="header-mobile-trigger"
            aria-label={menuOpen ? closeMenuLabel : openMenuLabel}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </header>

      {menuOpen ? (
        <div
          className="liquid-glass-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="DAVIANDRADE AUTH"
        >
          <button
            type="button"
            className="liquid-glass-backdrop"
            aria-label={closeMenuLabel}
            tabIndex={-1}
            onClick={() => setMenuOpen(false)}
          />
          <button
            type="button"
            className="liquid-glass-close"
            aria-label={closeMenuLabel}
            onClick={() => setMenuOpen(false)}
          >
            <X size={18} aria-hidden="true" />
          </button>

          <div className="liquid-glass-stack">
            <div
              className="liquid-glass-toggles-row"
              style={{ "--lg-i": 0 } as CSSProperties}
            >
              <LanguageToggle />
              <ThemeToggle />
            </div>

            <a
              href={`https://daviandrade.dev/contact?lang=${language}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="liquid-glass-pill"
              style={{ "--lg-i": 1 } as CSSProperties}
            >
              <span className="liquid-glass-icon" aria-hidden="true">
                <Mail size={15} />
              </span>
              <span className="liquid-glass-label">{t("contact.nav")}</span>
              <span className="sr-only"> {t("a11y.opensInNewTab")}</span>
            </a>

            <a
              href="https://daviandrade.dev"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="liquid-glass-pill"
              style={{ "--lg-i": 2 } as CSSProperties}
            >
              <span className="liquid-glass-icon" aria-hidden="true">
                <Globe size={15} />
              </span>
              <span className="liquid-glass-label">daviandrade.dev</span>
              <span className="sr-only"> {t("a11y.opensInNewTab")}</span>
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
