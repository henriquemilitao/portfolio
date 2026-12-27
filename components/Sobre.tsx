import { perfil } from "@/content/perfil";
import estilos from "./Sobre.module.css";

export function Sobre() {
  return (
    <section className={estilos.secao} aria-labelledby="titulo-sobre">
      <h2 id="titulo-sobre" className="titulo">
        Sobre mim
      </h2>
      <div className={estilos.texto}>
        {perfil.sobre.map((paragrafo) => (
          <p key={paragrafo}>{paragrafo}</p>
        ))}
      </div>
    </section>
  );
}
