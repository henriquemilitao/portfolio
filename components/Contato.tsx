import { perfil } from "@/content/perfil";
import { CopiarEmail } from "./CopiarEmail";
import estilos from "./Contato.module.css";

/** Fecha todas as páginas. */
export function Contato() {
  return (
    <footer id="contato" className={estilos.contato}>
      <h2 className={estilos.titulo}>Fale comigo</h2>
      <p className={estilos.chamada}>Busco uma vaga júnior, de back-end ou full stack, remota ou em Campo Grande, MS.</p>
      <p className={estilos.email}>
        <a href={`mailto:${perfil.email}`}>{perfil.email}</a>
        <CopiarEmail email={perfil.email} className={estilos.copiar} />
      </p>
      <ul className={estilos.links}>
        <li>
          <a href={perfil.linkedin} target="_blank" rel="noopener me">
            LinkedIn
          </a>
        </li>
        <li>
          <a href={perfil.github} target="_blank" rel="noopener me">
            GitHub
          </a>
        </li>
        <li>
          <a href={perfil.curriculo} target="_blank">
            Currículo em PDF
          </a>
        </li>
        <li>
          <a href={perfil.repositorio} target="_blank" rel="noopener">
            Código deste site
          </a>
        </li>
      </ul>
    </footer>
  );
}
