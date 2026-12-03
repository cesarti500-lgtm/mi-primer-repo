function TarjetaSala({ imagen, titulo, descripcion }) {
  return (
    <article className="tarjeta">
      <img src={imagen} alt={titulo} className="tarjeta-img" />
      <div className="tarjeta-cuerpo">
        <h3>{titulo}</h3>
        <p>{descripcion}</p>
      </div>
    </article>
  );
}

function ExperienciaSalas() {
  return (
    <section id="experiencia" className="seccion">
      <h2 className="seccion-titulo">Experiencia en nuestras salas</h2>
      <div className="grid-cuatro">
        <TarjetaSala
          imagen="/img/sala1.jpg"
          titulo="Salas IMAX 3D"
          descripcion="Pantallas curvas de gran formato con mayor brillo y nitidez en cada escena."
        />
        <TarjetaSala
          imagen="/img/sala2.jpg"
          titulo="Butacas Reclinables VIP"
          descripcion="Asientos ergonómicos de cuero con bandeja individual y atención en sala."
        />
        <TarjetaSala
          imagen="/img/sala3.jpg"
          titulo="Sonido Dolby Atmos"
          descripcion="Audio inmersivo multidireccional que te coloca en el centro de la acción."
        />
        <TarjetaSala
          imagen="/img/sala4.jpg"
          titulo="Pantallas IMAX 4K"
          descripcion="Proyección láser de gran formato con máximo contraste y nitidez."
        />
      </div>
    </section>
  );
}

export default ExperienciaSalas;
