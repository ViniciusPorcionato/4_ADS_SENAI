import type { ReactNode } from "react";
import { Header, Icon } from "./ui";

export function RenderIf({
  condition = true,
  children,
}: {
  condition?: boolean;
  children: ReactNode;
}) {
  return condition ? children : null;
}

export function Loading({ message = "Carregando..." }: { message?: string }) {
  return (
    <div className="loading-status" role="status" aria-live="polite">
      <Icon name="spinner-red" spin />
      <span>{message}</span>
    </div>
  );
}

export function Template({
  children,
  loading = false,
  loadingMessage,
  className = "",
}: {
  children: ReactNode;
  loading?: boolean;
  loadingMessage?: string;
  className?: string;
}) {
  return (
    <div className="site-layout">
      <Header />
      <main className={className}>
        <RenderIf condition={loading}>
          <Loading message={loadingMessage} />
        </RenderIf>
        <div className={loading ? "animate-pulse" : ""} aria-busy={loading}>
          {children}
        </div>
      </main>
      <footer className="site-footer">
        NEXORA · Informática e eletrônicos
      </footer>
    </div>
  );
}
