import Link from "next/link";
import { Template } from "@/components/template";

export default function NotFound() {
  return (
    <Template>
      <div className="empty-state">
        <h1>Página não encontrada</h1>
        <p>
          O endereço informado não existe. Acesse o catálogo para continuar.
        </p>
        <Link href="/Galeria" className="button primary hover:bg-red-400 hover:text-zinc-950">
          Voltar ao catálogo
        </Link>
      </div>
    </Template>
  );
}
