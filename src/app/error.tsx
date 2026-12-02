"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLanguage } from "@/lib/contexts/language-context";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { language } = useLanguage();

  useEffect(() => {
    console.error(error);
  }, [error]);

  const pt = language === "pt";

  return (
    <div className="auth-page">
      <section className="auth-card not-found-card" aria-labelledby="auth-error-title">
        <p className="hero-eyebrow">500</p>
        <h1 id="auth-error-title" className="not-found-title">
          {pt ? "Algo deu errado" : "Something went wrong"}
        </h1>
        <p className="auth-card-subtitle">
          {pt
            ? "Ocorreu um erro inesperado ao processar esta tela. Tente novamente ou volte ao início."
            : "An unexpected error occurred while loading this page. Try again or return home."}
        </p>
        <div className="account-actions" style={{ justifyContent: "center", marginTop: "1.25rem" }}>
          <button type="button" onClick={reset} className="btn-primary">
            {pt ? "Tentar novamente" : "Try again"}
          </button>
          <Link href="/" className="btn-ghost">
            {pt ? "Voltar ao início" : "Back to home"}
          </Link>
        </div>
      </section>
    </div>
  );
}
