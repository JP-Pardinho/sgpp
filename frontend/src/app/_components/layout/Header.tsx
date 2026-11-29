"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Icon from "@/app/_components/ui/Icon";
import { iniciais } from "@/lib/format";
import { useUsuario } from "./AuthGuard";
import { useMenuMobile } from "./SistemaShell";

export default function Header({ titulo }: { titulo: string }) {
    const router = useRouter();
    const usuario = useUsuario();
    const { menuAberto, alternarMenu } = useMenuMobile();
    const [busca, setBusca] = useState("");
    const [buscaMobileAberta, setBuscaMobileAberta] = useState(false);

    function buscar(e: FormEvent) {
        e.preventDefault();
        const termo = busca.trim();
        setBuscaMobileAberta(false);
        router.push(termo ? `/projetos?busca=${encodeURIComponent(termo)}` : "/projetos");
    }

    return (
        <header className="border-b border-slate-200 bg-white">
            <div className="flex min-h-16 items-center justify-between gap-2 px-4 py-2 sm:px-6">
                <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                    <button
                        type="button"
                        onClick={alternarMenu}
                        aria-label="Abrir menu de navegação"
                        aria-expanded={menuAberto}
                        className="-ml-1.5 shrink-0 rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
                    >
                        <Icon nome="menu" />
                    </button>
                    <h1 className="truncate text-lg font-semibold text-slate-900 sm:text-xl">{titulo}</h1>
                </div>

                <div className="flex shrink-0 items-center gap-1.5 sm:gap-4">
                    <form onSubmit={buscar} className="relative hidden md:block">
                        <Icon nome="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                            value={busca}
                            onChange={(e) => setBusca(e.target.value)}
                            placeholder="Buscar..."
                            aria-label="Buscar projetos"
                            className="w-48 rounded-lg border border-slate-300 py-1.5 pl-9 pr-3 text-sm outline-none focus:border-sgpp-600 focus:ring-2 focus:ring-sgpp-100 lg:w-56"
                        />
                    </form>

                    <button
                        type="button"
                        onClick={() => setBuscaMobileAberta((v) => !v)}
                        aria-label="Buscar projetos"
                        aria-expanded={buscaMobileAberta}
                        className="rounded-full p-2 text-slate-600 hover:bg-slate-100 md:hidden"
                    >
                        <Icon nome={buscaMobileAberta ? "x" : "search"} />
                    </button>

                    <button type="button" aria-label="Notificações" className="rounded-full p-2 text-slate-600 hover:bg-slate-100">
                        <Icon nome="bell" />
                    </button>

                    {usuario && (
                        <div
                            className="flex items-center gap-3"
                            title={`${usuario.nome} (${usuario.perfil})`}
                        >
                            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sgpp-100 text-sm font-semibold text-sgpp-700">
                                {iniciais(usuario.nome)}
                            </div>
                            <div className="hidden leading-tight sm:block">
                                <p className="text-sm font-medium text-slate-900">{usuario.nome}</p>
                                <p className="text-xs text-slate-500">{usuario.perfil}</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {buscaMobileAberta && (
                <div className="border-t border-slate-100 px-4 py-2.5 md:hidden">
                    <form onSubmit={buscar} className="relative">
                        <Icon nome="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                            value={busca}
                            onChange={(e) => setBusca(e.target.value)}
                            placeholder="Buscar projetos por código ou título..."
                            aria-label="Buscar projetos"
                            autoFocus
                            className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm outline-none focus:border-sgpp-600 focus:ring-2 focus:ring-sgpp-100"
                        />
                    </form>
                </div>
            )}
        </header>
    );
}
