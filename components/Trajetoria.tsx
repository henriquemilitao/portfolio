import { experiencias, tecnologias } from "@/content/perfil";
import estilos from "./Trajetoria.module.css";

export function Experiencia() {
  return (
    <section id="experiencia" className={estilos.secao} aria-labelledby="titulo-experiencia">
      <h2 id="titulo-experiencia" className="titulo">
        Experiência e formação
      </h2>
      <ol className={estilos.lista}>
        {experiencias.map((experiencia) => (
          <li key={experiencia.periodo} className={estilos.item}>
            <p className={estilos.periodo}>{experiencia.periodo}</p>
            <div>
              <h3 className={estilos.cargo}>{experiencia.cargo}</h3>
              <p className={estilos.onde}>{experiencia.onde}</p>
              {experiencia.itens.length > 0 && (
                <ul className={estilos.feitos}>
                  {experiencia.itens.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Tecnologias() {
  return (
    <section className={estilos.secao} aria-labelledby="titulo-tecnologias">
      <h2 id="titulo-tecnologias" className="titulo">
        O que eu uso, e onde usei
      </h2>
      <dl className={estilos.lista}>
        {tecnologias.map((tecnologia) => (
          <div key={tecnologia.nome} className={estilos.tecnologia}>
            <dt>{tecnologia.nome}</dt>
            <dd>{tecnologia.onde}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
