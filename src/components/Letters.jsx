
import { useState } from "react";
import { Mail, Heart, X } from "lucide-react";
import "./Letters.css";

const cartas = [
  {
    titulo: "Para mi persona favorita",
    subtitulo: "Una carta para ti",
    mensaje: `Mari, quiero que sepas lo especial que eres para mí. Desde que llegaste a mi vida, has hecho que muchos momentos sean más bonitos. Me encanta compartir mi tiempo contigo y crear recuerdos que quiero conservar siempre. Gracias por ser parte de mi vida. Te quiero muchísimo. ❤️`
  },
  {
    titulo: "Gracias por existir",
    subtitulo: "Algo que quiero decirte",
    mensaje: `A veces no encuentro las palabras exactas para expresar lo mucho que significas para mí. Pero quiero que nunca dudes de lo importante que eres. Quiero seguir compartiendo risas, abrazos, aventuras y muchísimos momentos a tu lado.`
  },
  {
    titulo: "Mi deseo para nosotros",
    subtitulo: "Con todo mi cariño",
    mensaje: `Mi deseo es que sigamos construyendo nuestra historia, que nunca nos falten motivos para sonreír y que podamos cumplir muchos sueños juntos. No sé qué nos espera en el futuro, pero sí sé que quiero seguir creando recuerdos contigo.`
  }
];

function Letters() {
  const [activa, setActiva] = useState(null);

  return (
    <section className="letters-section" id="cartas">
      <div className="section-heading">
        <span>PALABRAS QUE NACEN DEL CORAZÓN</span>
        <h2>Cartitas para ti</h2>
        <p>Hay cosas que quiero decirte y las guardé aquí.</p>
      </div>

      <div className="letters-grid">
        {cartas.map((carta, index) => (
          <button
            className="letter-envelope"
            key={carta.titulo}
            onClick={() => setActiva(carta)}
          >
            <div className="envelope-icon">
              <Mail size={38} />
              <Heart size={15} fill="currentColor" />
            </div>
            <h3>{carta.titulo}</h3>
            <span>Toca para abrir ♡</span>
          </button>
        ))}
      </div>

      {activa && (
        <div className="letter-overlay" onClick={() => setActiva(null)}>
          <div className="letter-paper" onClick={(e) => e.stopPropagation()}>
            <button className="letter-close" onClick={() => setActiva(null)}>
              <X size={22} />
            </button>
            <Heart size={27} fill="#e88da9" color="#e88da9" />
            <span>{activa.subtitulo}</span>
            <h3>{activa.titulo}</h3>
            <p>{activa.mensaje}</p>
            <div className="letter-signature">
              Con mucho amor, para Mari. ♡
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Letters;
