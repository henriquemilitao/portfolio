import Image from "next/image";
import { perfil } from "@/content/perfil";
import estilos from "./Sobre.module.css";

export function Sobre() {
  return (
    <section className={estilos.secao} aria-labelledby="titulo-sobre">
      <Image
        src="/henrique.webp"
        alt="Henrique Militão, sorrindo, de camisa azul-clara"
        width={900}
        height={1047}
        sizes="(min-width: 700px) 39vw, 100vw"
        className={estilos.foto}
      />
      <div className={estilos.texto}>
        <h2 id="titulo-sobre" className="titulo">
          Sobre mim
        </h2>
        {perfil.sobre.map((paragrafo) => (
          <p key={paragrafo}>{paragrafo}</p>
        ))}
      </div>
    </section>
  );
}
