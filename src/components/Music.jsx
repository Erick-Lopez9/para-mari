
import { Music2, Heart, Headphones } from "lucide-react";
import "./Music.css";

function Music() {
  return (
    <section className="music-section" id="cancion">
      <div className="music-heading">
        <span>NUESTRA CANCIÓN</span>
        <Heart size={25} fill="currentColor" />
        <h2>Una canción que me recuerda a ti</h2>
        <p>
          Quería que también estuviera presente en este pequeño regalo.
          Espero que cada vez que la escuches te acuerdes de nosotros.
        </p>
      </div>

      <div className="music-player-card">
        <div className="music-cover">
          <div className="music-cover-decoration">
            <Heart size={38} fill="currentColor" />
          </div>
          <span>PARA MI MARI ♡</span>
        </div>

        <div className="music-details">
          <span className="music-label">
            <Headphones size={15} /> NUESTRA CANCIÓN
          </span>
          <h3>Daylight</h3>
          <p>Taylor Swift · Lover</p>
        </div>

        <iframe
          className="spotify-player"
          src="https://open.spotify.com/embed/track/1fzAuUVbzlhZ1lJAx9PtY6?utm_source=generator&theme=0"
          width="100%"
          height="152"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          title="Daylight de Taylor Swift en Spotify"
        />

        <p className="music-note-text">
          <Music2 size={15} />
          Dale al play y disfruta nuestra canción. ♡
        </p>
      </div>

      <div className="music-dedication">
        <p>«Quiero seguir compartiendo contigo todos los días bonitos que nos esperan».</p>
        <span>Con mucho amor ♡</span>
      </div>
    </section>
  );
}

export default Music;
