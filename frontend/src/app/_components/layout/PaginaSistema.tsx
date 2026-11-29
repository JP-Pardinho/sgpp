"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import Header from "./Header";

export interface ItemBreadcrumb {
  rotulo: string;
  href?: string;
}

interface Props {
  titulo: string;
  breadcrumb: ItemBreadcrumb[];
  acoes?: ReactNode;
  children: ReactNode;
}

/** Cabeçalho + breadcrumb + área de conteúdo, usado por todas as telas internas. */
export default function PaginaSistema({ titulo, breadcrumb, acoes, children }: Props) {
  return (
    <>
      <Header titulo={titulo} />

      <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-y-1 text-xs text-slate-500 sm:text-sm">
          {breadcrumb.map((item, i) => {
            const ultimo = i === breadcrumb.length - 1;
            return (
              <span key={`${i}-${item.rotulo ?? ""}`}>
                {item.href && !ultimo ? (
                  <Link href={item.href} className="hover:text-sgpp-700 hover:underline">
                    {item.rotulo}
                  </Link>
                ) : (
                  <span className={ultimo ? "text-slate-900" : ""}>{item.rotulo}</span>
                )}
                {!ultimo && <span className="mx-1.5">/</span>}
              </span>
            );
          })}
        </nav>
        {acoes && <div className="flex flex-wrap items-center gap-2">{acoes}</div>}
      </div>

      <main className="flex-1 space-y-4 p-4 sm:space-y-5 sm:p-6">{children}</main>
    </>
  );
}
