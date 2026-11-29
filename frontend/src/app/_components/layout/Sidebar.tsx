"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense } from "react";
import Icon, { type NomeIcone } from "@/app/_components/ui/Icon";
import { iniciais } from "@/lib/format";
import { limparSessao } from "@/lib/session";
import { useUsuario } from "./AuthGuard";
import { useMenuMobile } from "./SistemaShell";

const ITENS: { rotulo: string; href: string; icone: NomeIcone }[] = [
  { rotulo: "Dashboard", href: "/", icone: "home" },
  { rotulo: "Projetos", href: "/projetos", icone: "folder" },
  { rotulo: "Participantes", href: "/participantes", icone: "users" },
  { rotulo: "Financiamentos", href: "/financiamentos", icone: "card" },
  { rotulo: "Produções científicas", href: "/producoes", icone: "file" },
  { rotulo: "Consultas", href: "/consultas", icone: "search" },
];

function ListaLinks({
  pathname,
  onNavegar,
}: {
  pathname: string | null;
  onNavegar?: () => void;
}) {
  return (
    <nav className="flex-1 space-y-1 overflow-y-auto px-3 pt-2">
      {ITENS.map((item) => {
        const ativo =
          pathname !== null &&
          (item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`));
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavegar}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
              ativo ? "bg-sgpp-800 font-medium" : "text-slate-300 hover:bg-white/10"
            }`}
          >
            <Icon nome={item.icone} />
            {item.rotulo}
          </Link>
        );
      })}
    </nav>
  );
}

function NavegacaoSidebar({ onNavegar }: { onNavegar?: () => void }) {
  const pathname = usePathname();
  return <ListaLinks pathname={pathname} onNavegar={onNavegar} />;
}

export default function Sidebar() {
  const router = useRouter();
  const usuario = useUsuario();
  const { menuAberto, fecharMenu } = useMenuMobile();

  function sair() {
    fecharMenu();
    limparSessao();
    router.replace("/login");
  }

  return (
    <>
      {menuAberto && (
        <div
          onClick={fecharMenu}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-[1px] lg:hidden"
        />
      )}

      <aside
        aria-label="Menu principal"
        className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-72 max-w-[85vw] shrink-0 flex-col bg-sgpp-900 text-white shadow-xl transition-transform duration-200 lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:w-60 lg:translate-x-0 lg:shadow-none ${
          menuAberto ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-start justify-between gap-2 px-5 py-5">
          <div>
            <p className="text-2xl font-bold tracking-tight">SGPP</p>
            <p className="text-[11px] leading-tight text-slate-300">Univ. Fed. do Espírito Santo</p>
          </div>
          <button
            type="button"
            onClick={fecharMenu}
            aria-label="Fechar menu"
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <Icon nome="x" className="h-5 w-5" />
          </button>
        </div>

        {usuario && (
          <div className="flex items-center gap-3 border-y border-white/10 px-4 py-3 sm:hidden">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sgpp-700 text-sm font-semibold text-white">
              {iniciais(usuario.nome)}
            </div>
            <div className="min-w-0 leading-tight">
              <p className="truncate text-sm font-medium text-white">{usuario.nome}</p>
              <p className="truncate text-xs text-slate-300">{usuario.perfil}</p>
            </div>
          </div>
        )}

        <Suspense fallback={<ListaLinks pathname={null} />}>
          <NavegacaoSidebar onNavegar={fecharMenu} />
        </Suspense>

        <div className="border-t border-white/10 p-3">
          <button
            type="button"
            onClick={sair}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 hover:bg-white/10"
          >
            <Icon nome="logout" />
            Sair
          </button>
        </div>
      </aside>
    </>
  );
}
