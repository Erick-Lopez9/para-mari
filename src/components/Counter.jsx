
import { useEffect, useState } from "react";
import { Heart, Clock, Sparkles } from "lucide-react";
import "./Counter.css";

function calcularTiempo(inicio, ahora) {
  let fecha = new Date(inicio);
  const fin = new Date(ahora);

  let anios = fin.getFullYear() - fecha.getFullYear();
  let meses = fin.getMonth() - fecha.getMonth();
  let dias = fin.getDate() - fecha.getDate();

  if (dias < 0) {
    meses--;
    const diasMesAnterior = new Date(
      fin.getFullYear(),
      fin.getMonth(),
      0
    ).getDate();
    dias += diasMesAnterior;
  }

  if (meses < 0) {
    anios--;
    meses += 12;
  }

  fecha.setFullYear(fecha.getFullYear() + anios);
  fecha.setMonth(fecha.getMonth() + meses);
  fecha.setDate(fecha.getDate() + dias);

  const diferencia = Math.max(0, fin.getTime() - fecha.getTime());
  const horas = Math.floor(diferencia / 3600000);
  const minutos = Math.floor((diferencia % 3600000) / 60000);
  const segundos = Math.floor((diferencia % 60000) / 1000);

  return { anios, meses, dias, horas, minutos, segundos };
}

function Counter() {
  const [ahora, setAhora] = useState(new Date());

  useEffect(() => {
    const intervalo = setInterval(() => {
      setAhora(new Date());
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  const tiempo = calcularTiempo(
    new Date(2024, 1, 6, 0, 0, 0),
    ahora
  );

  const unidades = [
    { valor: tiempo.anios, nombre: "Años" },
    { valor: tiempo.meses, nombre: "Meses" },
    { valor: tiempo.dias, nombre: "Días" },
    { valor: tiempo.horas, nombre: "Horas" },
    { valor: tiempo.minutos, nombre: "Minutos" },
    { valor: tiempo.segundos, nombre: "Segundos" }
  ];

  return (
    <section className="counter-section" id="contador">
      <div className="counter-decoration">
        <Sparkles size={18} />
        <span>DESDE QUE NUESTRAS HISTORIAS SE UNIERON</span>
        <Sparkles size={18} />
      </div>

      <Heart className="counter-heart" size={42} fill="currentColor" />

      <h2>Todo este tiempo contigo, Mari</h2>
      <p className="counter-description">
        Desde aquel 6 de febrero de 2024, cada día a tu lado
        se ha convertido en un recuerdo especial.
      </p>

      <div className="counter-grid">
        {unidades.map((unidad) => (
          <div className="counter-card" key={unidad.nombre}>
            <strong>{String(unidad.valor).padStart(2, "0")}</strong>
            <span>{unidad.nombre}</span>
          </div>
        ))}
      </div>

      <p className="counter-footer">
        <Clock size={16} />
        Y todavía nos quedan muchísimos momentos por vivir.
      </p>
      <div className="counter-final">Te quiero muchísimo. ♡</div>
    </section>
  );
}

export default Counter;
