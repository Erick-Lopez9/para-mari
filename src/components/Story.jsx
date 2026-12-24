
import { Heart, CalendarDays, Stars } from "lucide-react";
import "./Story.css";

const momentos = [
  {
    fecha: "06 de febrero de 2024",
    titulo: "El comienzo de nosotros",
    texto: "El día en que comenzó nuestra historia. Una fecha que siempre tendrá un lugar especial en mi corazón.",
    emoji: "💗"
  },
  {
    fecha: "Un recuerdo inolvidable",
    titulo: "Nuestros primeros momentos",
    texto: "Poco a poco fuimos creando recuerdos, compartiendo sonrisas y descubriendo lo bonito que es estar juntos.",
    emoji: "🌷"
  },
  {
    fecha: "Un momento especial",
    titulo: "Nuestra primera Navidad juntos",
    texto: "Luces, abrazos y momentos que quiero guardar para siempre. Contigo todo se siente más bonito.",
    emoji: "🎄"
  },
  {
    fecha: "Hoy y todos los días",
    titulo: "Nuestra historia continúa",
    texto: "Todavía nos quedan lugares por conocer, sueños por cumplir y muchísimos recuerdos por crear. Esto recién continúa, Mari.",
    emoji: "✨"
  }
];

function Story() {
  return (
    <section className="story-section" id="historia">
      <div className="section-heading">
        <span>UN CAMINO QUE SEGUIMOS ESCRIBIENDO</span>
        <h2>Nuestra historia</h2>
        <p>Cada momento contigo forma parte de mi historia favorita.</p>
      </div>

      <div className="story-timeline">
        {momentos.map((momento, index) => (
          <article className="story-item" key={momento.titulo}>
            <div className="story-marker">
              <Heart size={17} fill="currentColor" />
            </div>

            <div className="story-card">
              <div className="story-date">
                <CalendarDays size={15} />
                {momento.fecha}
              </div>
              <div className="story-emoji">{momento.emoji}</div>
              <h3>{momento.titulo}</h3>
              <p>{momento.texto}</p>
              {index === 0 && (
                <span className="story-special">
                  <Stars size={14} /> El inicio de todo
                </span>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="story-ending">
        <Heart size={23} fill="currentColor" />
        <p>Mi parte favorita de esta historia es que todavía la estamos escribiendo.</p>
        <span>Con amor, para Mari ♡</span>
      </div>
    </section>
  );
}

export default Story;
