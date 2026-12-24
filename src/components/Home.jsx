import Letters from "./Letters";
import Counter from "./Counter";
import Story from "./Story";
import Quiz from "./Quiz";
import Surprise from "./Surprise";
import Music from "./Music";
import { useState } from "react";
import {
  Heart,
  Camera,
  Mail,
  Clock,
  BookHeart,
  Gift,
  Music2,
  Sparkles,
  X,
  ChevronRight
} from "lucide-react";

import "./Home.css";


const fotos = [
  {
    src: "/para-mari/fotos/foto1.webp.jpeg",
    titulo: "Un momento especial",
    mensaje: "De esos abrazos que quisiera repetir mil veces."
  },
  {
    src: "/para-mari/fotos/foto2.webp.jpeg",
    titulo: "Nuestra Navidad",
    mensaje: "Una Navidad que siempre guardaré en mi corazón."
  },
  {
    src: "/para-mari/fotos/foto3.webp.jpeg",
    titulo: "Mi lugar favorito",
    mensaje: "Los momentos contigo siempre tienen algo especial."
  }
];


const secciones = [
  {
    id: "galeria",
    icono: Camera,
    titulo: "Nuestros recuerdos",
    descripcion: "Fotografías de nuestros momentos favoritos.",
    color: "pink"
  },
  {
    id: "cartas",
    icono: Mail,
    titulo: "Cartitas para ti",
    descripcion: "Unas palabras que quiero dedicarte.",
    color: "rose"
  },
  {
    id: "historia",
    icono: BookHeart,
    titulo: "Nuestra historia",
    descripcion: "Un poquito de todo lo que hemos vivido.",
    color: "cream"
  },
  {
    id: "contador",
    icono: Clock,
    titulo: "Nuestro tiempo",
    descripcion: "Cada día, cada hora y cada segundo.",
    color: "pink"
  },
  { id: "juego",
    icono: Heart,
    titulo: "Nuestro jueguito",
    descripcion: "¿Cuánto recuerdas de nosotros?",
    color: "cream" },
  { id: "cancion",
    icono: Music2,
    titulo: "Nuestra canción",
    descripcion: "Una melodía que me recuerda a ti.",
    color: "pink" },
  {
    id: "sorpresa",
    icono: Gift,
    titulo: "Una última sorpresa",
    descripcion: "Todavía queda algo especial para ti.",
    color: "rose"
  }
];

function Home() {
  const [fotoActiva, setFotoActiva] = useState(null);

  const irA = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  return (
    <main className="home-page">

      <header className="home-header">
        <a href="#inicio" className="brand">
          <Heart size={21} fill="currentColor" />
          <span>Para Mari</span>
        </a>

        <span className="header-label">
          HECHO CON AMOR ♡
        </span>
      </header>

      <section className="home-hero" id="inicio">
        <div className="hero-decoration">
          <Sparkles size={18} />
          <span>NUESTRO PEQUEÑO UNIVERSO</span>
          <Sparkles size={18} />
        </div>

        <h1>
          Todo lo bonito
          <span>me recuerda a ti, Mari.</span>
        </h1>

        <p>
          Preparé este pequeño rincón para guardar
          nuestros recuerdos, nuestras historias
          y algunas palabras que quiero regalarte.
        </p>

        <button
          className="hero-button"
          onClick={() => irA("recuerdos")}
        >
          Descubrir nuestros recuerdos
          <Heart size={17} fill="white" />
        </button>

        <div className="hero-hearts">
          ♡　♥　♡
        </div>
      </section>

      <section className="gallery-section" id="galeria">

        <div className="section-heading">
          <span>UN PEDACITO DE NOSOTROS</span>
          <h2>Nuestros recuerdos</h2>
          <p>
            Hay momentos que merecen quedarse
            para siempre.
          </p>
        </div>

        <div className="photo-grid">
          {fotos.map((foto, index) => (
            <button
              className={`photo-card photo-${index + 1}`}
              key={foto.src}
              onClick={() => setFotoActiva(foto)}
            >
              <img
                src={foto.src}
                alt={foto.titulo}
              />

              <span className="photo-heart">
                ♡
              </span>

              <span className="photo-caption">
                {foto.titulo}
              </span>
            </button>
          ))}
        </div>

        <p className="gallery-footer">
          Tres fotografías, muchísimos recuerdos. ♡
        </p>
      </section>

      <section className="menu-section">

        <div className="section-heading">
          <span>HAY MUCHO MÁS POR DESCUBRIR</span>
          <h2>Un regalo, muchas sorpresas</h2>
          <p>
            Cada rincón tiene algo preparado para ti.
          </p>
        </div>

        <div className="menu-grid">
          {secciones.map((item) => {
            const Icon = item.icono;

            return (
              <button
                className={`menu-card ${item.color}`}
                key={item.id}
                onClick={() => irA(item.id)}
              >
                <div className="menu-icon">
                  <Icon size={25} />
                </div>

                <div className="menu-text">
                  <h3>{item.titulo}</h3>
                  <p>{item.descripcion}</p>
                </div>

                <ChevronRight size={19} />
              </button>
            );
          })}
        </div>

      </section>
      <Letters />
      <Counter />
      <Story />
      <Quiz />
      <Surprise />

      <Music />

      <footer className="home-footer">
        <Heart size={17} fill="#e88da9" />
        <p>Con mucho amor, para mi Mari.</p>
        <span>Desde el 06 de febrero de 2024 ♡</span>
      </footer>

      {fotoActiva && (
        <div
          className="photo-modal"
          onClick={() => setFotoActiva(null)}
        >
          <button
            className="modal-close"
            onClick={() => setFotoActiva(null)}
            aria-label="Cerrar fotografía"
          >
            <X size={25} />
          </button>

          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={fotoActiva.src}
              alt={fotoActiva.titulo}
            />

            <h3>{fotoActiva.titulo}</h3>
            <p>{fotoActiva.mensaje}</p>
            <Heart fill="#e88da9" color="#e88da9" />
          </div>
        </div>
      )}

    </main>
  );
}

export default Home;
