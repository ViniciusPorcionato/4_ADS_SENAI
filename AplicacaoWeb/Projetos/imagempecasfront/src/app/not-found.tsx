import Link from "next/link";
import { Header } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="empty-state">
        <h1>Página não encontrada</h1>
        <p>
          O endereço informado não existe. Acesse o catálogo para continuar.
        </p>
        <Link href="/Galeria" className="button primary">
          Voltar ao catálogo
        </Link>
      </main>
    </>
  );
}
