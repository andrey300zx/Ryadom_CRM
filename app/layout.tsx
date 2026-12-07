import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Рядом — CRM заявок",
  description: "Рабочее пространство сотрудника продукта «Рядом»",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <header className="site-header">
          <div className="header-inner">
            <Link href="/" className="brand" aria-label="Рядом — список заявок">
              <span className="brand-mark" aria-hidden="true">Р</span>
              <span className="brand-text">рядом<span className="brand-period">.</span></span>
            </Link>
            <span className="header-caption">CRM · Работа с заявками</span>
            <nav aria-label="Основная навигация">
              <Link href="/" className="nav-link">Все заявки</Link>
            </nav>
          </div>
        </header>
        <main className="workspace">{children}</main>
        <footer className="site-footer">Рядом · Внутренний учебный прототип</footer>
      </body>
    </html>
  );
}
