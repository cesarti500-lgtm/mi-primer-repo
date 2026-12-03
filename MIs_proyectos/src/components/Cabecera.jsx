import { useState, useEffect } from "react";

function Cabecera() {
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndice((prevIndice) => (prevIndice === 3 ? 0 : prevIndice + 1));
    }, 3000);

    return () => clearInterval(intervalo);
  }, []);

  let titulo = "Estrenos en pantalla gigante";
  let descripcion = "Vive la emoción del cine con sonido envolvente Dolby Atmos y proyección láser 4K.";
  let imagen = "/img/ban1.jpg";

  if (indice === 1) {
    titulo = "Maratón de Ciencia Ficción";
    descripcion = "Funciones especiales de medianoche y preventa exclusiva para socios CineMax.";
    imagen = "/img/ban2.jpg";
  } else if (indice === 2) {
    titulo = "Combos y dulcería gourmet";
    descripcion = "Disfruta canchita recién hecha, nachos y bebidas heladas directo en tu butaca.";
    imagen = "/img/ban3.jpg";
  }

  return (
    <header id="inicio">
      <div className="titulo-portal">
        <span className="subtitulo-portal">PROYECTO REACT - CINE</span>
        <h1>CineMax Perú</h1>
      </div>

      <section className="banner-hero">
        <div className="banner-texto">
          <span className="etiqueta-cabecera">CARTELERA DESTACADA</span>
          <h2>{titulo}</h2>
          <p>{descripcion}</p>

          <div className="indicadores">
            <span
              className={indice === 0 ? "punto activo" : "punto"}
              onClick={() => setIndice(0)}
            ></span>
            <span
              className={indice === 1 ? "punto activo" : "punto"}
              onClick={() => setIndice(1)}
            ></span>
            <span
              className={indice === 2 ? "punto activo" : "punto"}
              onClick={() => setIndice(2)}
            ></span>
            <span
              className={indice === 3 ? "punto activo" : "punto"}
              onClick={() => setIndice(3)}
            ></span>
          </div>
        </div>

        <div className="banner-imagen-box">
          <img src={imagen} alt={titulo} className="banner-img" />
        </div>
      </section>
    </header>
  );
}

export default Cabecera;
