"use client";

import { useState } from "react";

/** Nem todo computador abre um programa de e-mail pelo link, então dá para copiar o endereço. */
export function CopiarEmail({ email, className }: { email: string; className?: string }) {
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    await navigator.clipboard.writeText(email);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  }

  return (
    <button type="button" className={className} onClick={copiar} aria-live="polite">
      {copiado ? "E-mail copiado" : "Copiar e-mail"}
    </button>
  );
}
