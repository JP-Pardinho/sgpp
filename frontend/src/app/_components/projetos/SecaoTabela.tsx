import Link from "next/link";
import type { ReactNode } from "react";
import Icon from "@/app/_components/ui/Icon";
import { emBreve } from "@/lib/format";

interface Props {
  titulo: string;
  textoBotao?: string;
  hrefBotao?: string;
  colunas: string[];
  vazio: string;
  quantidade: number;
  children: ReactNode; // <tr> das linhas
}

const CLASSE_BOTAO =
  "inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-800";

/** Bloco "título + botão Vincular + tabela" usado na tela de detalhes. */
export default function SecaoTabela({
  titulo,
  textoBotao,
  hrefBotao,
  colunas,
  vazio,
  quantidade,
  children,
}: Props) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-slate-900">{titulo}</h2>
        {textoBotao &&
          (hrefBotao ? (
            <Link href={hrefBotao} className={CLASSE_BOTAO}>
              <Icon nome="plus" className="h-4 w-4" /> {textoBotao}
            </Link>
          ) : (
            <button type="button" onClick={emBreve} className={CLASSE_BOTAO}>
              <Icon nome="plus" className="h-4 w-4" /> {textoBotao}
            </button>
          ))}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              {colunas.map((c, i) => (
                <th key={`${i}-${c}`} className="whitespace-nowrap px-3 py-2 font-semibold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {quantidade === 0 && (
              <tr>
                <td colSpan={colunas.length} className="px-3 py-6 text-center text-slate-500">
                  {vazio}
                </td>
              </tr>
            )}
            {children}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function AcoesLinha() {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={emBreve}
        title="Editar"
        aria-label="Editar"
        className="text-blue-600 hover:text-blue-800"
      >
        <Icon nome="pencil" className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={emBreve}
        title="Remover vínculo"
        aria-label="Remover vínculo"
        className="text-red-500 hover:text-red-700"
      >
        <Icon nome="trash" className="h-4 w-4" />
      </button>
    </div>
  );
}
