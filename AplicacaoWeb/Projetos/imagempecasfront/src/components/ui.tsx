import Image from "next/image";
import Link from "next/link";

const sizes = {
  chip: 24,
  plus: 16,
  search: 16,
  chevron: 16,
  zoom: 14,
  upload: 32,
  alert: 16,
  spinner: 16,
  "spinner-red": 24,
  empty: 36,
  download: 14,
  success: 20,
  close: 10,
  "file-check": 18,
  refresh: 12,
};
export function Icon({
  name,
  spin = false,
}: {
  name: keyof typeof sizes;
  spin?: boolean;
}) {
  return (
    <Image
      src={`/design/${name}.svg`}
      alt=""
      width={sizes[name]}
      height={sizes[name]}
      className={spin ? "icon animate-spin" : "icon"}
      unoptimized
    />
  );
}
export function Brand() {
  return (
    <Link href="/Galeria" className="brand" aria-label="Catálogo NEXORA">
      <Icon name="chip" />
      <span className="brand-label">
        <span>NEXORA</span>
        <small>Informática e eletrônicos</small>
      </span>
    </Link>
  );
}
export function Header() {
  return (
    <header className="site-header">
      <Brand />
      <nav aria-label="Navegação principal">
        <Link className="button primary hover:bg-red-400 hover:text-zinc-950" href="/Formulario">
          <Icon name="plus" />
          Cadastrar peça
        </Link>
      </nav>
    </header>
  );
}
export function Alert({ children }: { children: React.ReactNode }) {
  return (
    <div className="alert error" role="alert">
      <Icon name="alert" />
      <span>{children}</span>
    </div>
  );
}
export function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <span id={id} className="field-error">
      <Icon name="alert" />
      {message}
    </span>
  ) : null;
}
