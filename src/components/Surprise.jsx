
import { useState } from "react";
import { Gift, Heart, Sparkles, LockKeyhole, Unlock, Stars } from "lucide-react";
import "./Surprise.css";

function Surprise() {
  const [abierto, setAbierto] = useState(false);

  return (
    <section className="surprise-section" id="sorpresa">
      <div className="section-heading">
        <span>GUARDÉ ALGO ESPECIAL PARA EL FINAL</span>
        <h2>Una última sorpresa, Mari</h2>
        <p>Hay un regalito que todavía está esperando por ti.</p>
      </div>

      {!abierto ? (
        <div className="surprise-locked">
          <div className="surprise-gift">
            <Gift size={65} strokeWidth={1.3} />
            <Sparkles className="surprise-sparkle sparkle-one" size={23} />
            <Sparkles className="surprise-sparkle sparkle-two" size={18} />
          </div>

          <h3>Un regalo solo para ti</h3>
          <p>
            No es un regalo cualquiera. Es una pequeña promesa
            que quiero cumplir cuando vuelvas.
          </p>

          <button
            className="surprise-open-button"
            onClick={() => setAbierto(true)}
          >
            <LockKeyhole size={17} />
            Desbloquear mi sorpresa
          </button>
        </div>
      ) : (
        <div className="coupon-card">
          <div className="coupon-top">
            <Stars size={22} />
            <span>UN CUPÓN MUY ESPECIAL</span>
            <Stars size={22} />
          </div>

          <div className="coupon-gift-icon">
            <Gift size={55} />
          </div>

          <span className="coupon-label">VÁLIDO PARA MI MARI</span>
          <h3>Un regalo a tu elección</h3>

          <p className="coupon-message">
            Cuando llegues, tendrás el regalo que quieras.
            Tú eliges, yo lo hago realidad. ❤️
          </p>

          <div className="coupon-divider">
            <span>♡</span>
          </div>

          <p className="coupon-promise">
            No importa qué elijas, lo que más quiero es
            verte feliz y poder darte ese abrazo que tanto espero.
          </p>

          <div className="coupon-footer">
            <Heart size={17} fill="currentColor" />
            <span>Con amor, para Mari</span>
            <Heart size={17} fill="currentColor" />
          </div>

          <div className="coupon-validity">
            Válido cuando regreses ♡
          </div>

          <button
            className="coupon-again"
            onClick={() => setAbierto(false)}
          >
            <Unlock size={15} />
            Volver a guardar mi regalo
          </button>
        </div>
      )}
    </section>
  );
}

export default Surprise;
