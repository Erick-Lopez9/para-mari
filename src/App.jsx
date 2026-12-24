import Home from "./components/Home";
import { useState } from "react";
import {
  Heart,
  Sparkles,
  Music2,
  Gift,
  Stars
} from "lucide-react";

import "./App.css";

function App() {
  const [opened, setOpened] = useState(false);
  const [entered, setEntered] = useState(false);

  const snowflakes = Array.from({ length: 35 }, (_, i) => ({
    id: i,
    left: `${(i * 37) % 100}%`,
    delay: `${(i % 8) * -1.3}s`,
    duration: `${7 + (i % 6)}s`,
    size: `${5 + (i % 5)}px`
  }));

  return (
    <main className="christmas-page">

      {/* Nieve animada */}
      <div className="snow-container">
        {snowflakes.map((snow) => (
          <span
            key={snow.id}
            className="snowflake"
            style={{
              left: snow.left,
              animationDelay: snow.delay,
              animationDuration: snow.duration,
              width: snow.size,
              height: snow.size
            }}
          />
        ))}
      </div>

      {/* Luces decorativas */}
      <div className="lights lights-top">
        ✦　♡　✦　♡　✦　♡　✦
      </div>

      <div className="christmas-content">

        {!entered ? (
          <>
            <div className="top-decoration">
              <Stars size={17} />
              <span>UN REGALO ESPECIAL</span>
              <Stars size={17} />
            </div>

            <h1 className="main-title">
              Feliz Navidad,
              <span>Mari ♡</span>
            </h1>

            <p className="intro-text">
              Este año quería regalarte algo diferente.
              Preparé algo que guarda muchos recuerdos
              y sentimientos de nosotros.
            </p>

            {/* Caja interactiva */}
            <div
              className={`gift-scene ${opened ? "is-open" : ""}`}
              onClick={() => !opened && setOpened(true)}
              role="button"
              tabIndex={0}
              aria-label="Abrir regalo de Navidad"
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && !opened) {
                  e.preventDefault();
                  setOpened(true);
                }
              }}
            >
              <div className="gift-glow" />

              <div className="gift-box">

                <div className="gift-lid">
                  <div className="gift-lid-ribbon" />
                  <div className="gift-bow">
                    <span className="bow-left" />
                    <span className="bow-right" />
                    <span className="bow-center" />
                  </div>
                </div>

                <div className="gift-base">
                  <div className="gift-ribbon" />
                  <div className="gift-heart">
                    <Heart size={23} fill="white" />
                  </div>
                </div>

              </div>

              {opened && (
                <div className="gift-sparkles">
                  <Sparkles size={65} />
                </div>
              )}
            </div>

            {!opened ? (
              <div className="touch-message">
                <Gift size={17} />
                <span>Toca el regalo para abrirlo</span>
                <Heart size={15} />
              </div>
            ) : (
              <div className="opened-message">
                <h2>¡Es para ti, Mari! ♡</h2>
                <p>
                  Hay muchas cositas dentro de esta caja.
                  ¿Quieres descubrirlas?
                </p>

                <button
                  className="continue-button"
                  onClick={() => setEntered(true)}
                >
                  Descubrir mi regalo
                  <Heart size={18} fill="white" />
                </button>
              </div>
            )}
          </>
        ) : (
                   <Home />
                 )}
                  

      </div>

      <footer className="christmas-footer">
        <span>Hecho con mucho amor</span>
        <Heart size={13} fill="#e88da9" />
        <span>Para Mari · Navidad 2026</span>
      </footer>

    </main>
  );
}

export default App;
