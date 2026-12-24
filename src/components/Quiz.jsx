
import { useState } from "react";
import { Heart, Sparkles, RotateCcw } from "lucide-react";
import "./Quiz.css";

const preguntas = [
  {
    pregunta: "¿Qué día comenzó nuestra historia?",
    opciones: [
      "14 de febrero de 2024",
      "06 de febrero de 2024",
      "25 de diciembre de 2023",
      "01 de enero de 2024"
    ],
    correcta: 1,
    mensaje: "¡Claro que sí! El día en que comenzó nuestra historia. ❤️"
  },
  {
    pregunta: "¿Qué es lo que más me gusta de estar contigo?",
    opciones: [
      "Compartir momentos y sonrisas",
      "Ver películas solamente",
      "Salir a comprar",
      "Jugar videojuegos"
    ],
    correcta: 0,
    mensaje: "¡Exactamente! Lo bonito es compartir cada momento contigo. 💗"
  },
  {
    pregunta: "¿Qué canción forma parte de este regalo?",
    opciones: [
      "Love Story",
      "Enchanted",
      "Daylight",
      "Lover"
    ],
    correcta: 2,
    mensaje: "¡Sí! Daylight, una canción que elegí pensando en nosotros. 🎶"
  },
  {
    pregunta: "¿Qué quiero seguir haciendo contigo?",
    opciones: [
      "Crear más recuerdos",
      "Conocer nuevos lugares",
      "Cumplir sueños juntos",
      "¡Todo lo anterior!"
    ],
    correcta: 3,
    mensaje: "¡Esa es! Todavía nos quedan muchísimas cosas bonitas por vivir. 💕"
  }
];

function Quiz() {
  const [actual, setActual] = useState(0);
  const [seleccion, setSeleccion] = useState(null);
  const [terminado, setTerminado] = useState(false);
  const [aciertos, setAciertos] = useState(0);

  const responder = (indice) => {
    if (seleccion !== null) return;

    setSeleccion(indice);

    if (indice === preguntas[actual].correcta) {
      setAciertos((valor) => valor + 1);
    }
  };

  const siguiente = () => {
    if (actual + 1 < preguntas.length) {
      setActual((valor) => valor + 1);
      setSeleccion(null);
    } else {
      setTerminado(true);
    }
  };

  const reiniciar = () => {
    setActual(0);
    setSeleccion(null);
    setTerminado(false);
    setAciertos(0);
  };

  return (
    <section className="quiz-section" id="juego">
      <div className="section-heading">
        <span>¿CUÁNTO RECUERDAS DE NOSOTROS?</span>
        <h2>Un pequeño juego para ti</h2>
        <p>Responde estas preguntitas y descubre cuánto sabes de nuestra historia.</p>
      </div>

      <div className="quiz-box">
        {!terminado ? (
          <>
            <div className="quiz-top">
              <span>Pregunta {actual + 1} de {preguntas.length}</span>
              <Heart size={19} fill="#e88da9" color="#e88da9" />
            </div>

            <div className="quiz-progress">
              <div
                style={{
                  width: `${((actual + 1) / preguntas.length) * 100}%`
                }}
              />
            </div>

            <h3>{preguntas[actual].pregunta}</h3>

            <div className="quiz-options">
              {preguntas[actual].opciones.map((opcion, indice) => {
                let clase = "";

                if (seleccion !== null) {
                  if (indice === preguntas[actual].correcta) {
                    clase = "correct";
                  } else if (indice === seleccion) {
                    clase = "incorrect";
                  }
                }

                return (
                  <button
                    key={opcion}
                    className={`quiz-option ${clase}`}
                    onClick={() => responder(indice)}
                    disabled={seleccion !== null}
                  >
                    {opcion}
                  </button>
                );
              })}
            </div>

            {seleccion !== null && (
              <div className="quiz-feedback">
                <Heart size={18} fill="currentColor" />
                <p>
                  {seleccion === preguntas[actual].correcta
                    ? preguntas[actual].mensaje
                    : "¡No pasa nada! Lo importante es todo lo bonito que vivimos juntos. ❤️"}
                </p>
                <button onClick={siguiente}>
                  {actual === preguntas.length - 1
                    ? "Ver resultado"
                    : "Siguiente pregunta"}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="quiz-result">
            <Sparkles size={42} color="#d889a4" />
            <h3>¡Terminaste, Mari!</h3>
            <p className="quiz-score">
              Respondiste correctamente {aciertos} de {preguntas.length}.
            </p>
            <p>
              No importa cuántas respuestas acertaste. Para mí, lo más bonito
              es seguir compartiendo esta historia contigo.
            </p>
            <Heart size={25} fill="#e88da9" color="#e88da9" />
            <button onClick={reiniciar}>
              <RotateCcw size={16} /> Volver a jugar
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Quiz;
