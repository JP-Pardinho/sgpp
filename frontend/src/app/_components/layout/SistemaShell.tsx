"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import Rodape from "./Rodape";
import Sidebar from "./Sidebar";

interface MenuMobileContexto {
  menuAberto: boolean;
  abrirMenu: () => void;
  fecharMenu: () => void;
  alternarMenu: () => void;
}

const MenuMobileContext = createContext<MenuMobileContexto>({
  menuAberto: false,
  abrirMenu: () => {},
  fecharMenu: () => {},
  alternarMenu: () => {},
});

export function useMenuMobile() {
  return useContext(MenuMobileContext);
}

/** Gerencia o drawer mobile e organiza Sidebar + Conteúdo + Rodapé. */
export default function SistemaShell({ children }: { children: ReactNode }) {
  const [menuAberto, setMenuAberto] = useState(false);

  const abrirMenu = useCallback(() => setMenuAberto(true), []);
  const fecharMenu = useCallback(() => setMenuAberto(false), []);
  const alternarMenu = useCallback(() => setMenuAberto((prev) => !prev), []);

  useEffect(() => {
    if (!menuAberto) return;

    function aoPressionarTecla(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuAberto(false);
      }
    }

    window.addEventListener("keydown", aoPressionarTecla);
    return () => window.removeEventListener("keydown", aoPressionarTecla);
  }, [menuAberto]);

  const valor = useMemo(
    () => ({ menuAberto, abrirMenu, fecharMenu, alternarMenu }),
    [menuAberto, abrirMenu, fecharMenu, alternarMenu],
  );

  return (
    <MenuMobileContext.Provider value={valor}>
      <div className="flex min-h-screen overflow-x-clip bg-slate-100">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          {children}
          <Rodape />
        </div>
      </div>
    </MenuMobileContext.Provider>
  );
}
