import type { ReactNode } from "react";
import AuthGuard from "@/app/_components/layout/AuthGuard";
import SistemaShell from "@/app/_components/layout/SistemaShell";

// Layout compartilhado: Sidebar + (Header de cada página) + Rodapé.
// Tudo dentro de app/(sistema)/ exige login.
export default function SistemaLayout({ children }: { children: ReactNode }) {
    return (
        <AuthGuard>
            <SistemaShell>{children}</SistemaShell>
        </AuthGuard>
    );
}
