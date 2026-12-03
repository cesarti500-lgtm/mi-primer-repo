import { useState, useEffect } from "react";

function TiempoActual() {
  const obtenerFechaHora = () => {
    const f = new Date();

    const opcionesFecha = {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    };
    const fechaFormateada = f.toLocaleDateString("es-PE", opcionesFecha);

    const h = f.getHours() < 10 ? "0" + f.getHours() : f.getHours();
    const m = f.getMinutes() < 10 ? "0" + f.getMinutes() : f.getMinutes();
    const s = f.getSeconds() < 10 ? "0" + f.getSeconds() : f.getSeconds();

    return {
      fecha: fechaFormateada,
      hora: `${h}:${m}:${s}`
    };
  };

  const [tiempo, setTiempo] = useState(obtenerFechaHora);

  useEffect(() => {
    const reloj = setInterval(() => {
      setTiempo(obtenerFechaHora());
    }, 1000);

    return () => clearInterval(reloj);
  }, []);

  return (
    <div className="barra-tiempo">
      <span>Fecha: {tiempo.fecha}</span>
      <strong>Hora {tiempo.hora}</strong>
    </div>
  );
}

export default TiempoActual;
