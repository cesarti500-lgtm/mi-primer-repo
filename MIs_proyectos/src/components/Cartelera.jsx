function TarjetaPelicula({ imagen, titulo, sinopsis }) {
  return (
    <article className="tarjeta cartelera-card">
      <img src={imagen} alt={titulo} className="tarjeta-img poster-img" />
      <div className="tarjeta-cuerpo">
        <h3>{titulo}</h3>
        <p>{sinopsis}</p>
      </div>
    </article>
  );
}

function Cartelera() {
  return (
    <section id="cartelera" className="seccion">
      <h2 className="seccion-titulo">Películas en cartelera</h2>
      <div className="grid-cinco">
        <TarjetaPelicula
          imagen="/img/peli1.jpg"
          titulo="Horizonte Estelar"
          sinopsis="Ciencia ficción • 2h 18m • Aventura espacial más allá de la galaxia."
        />
        <TarjetaPelicula
          imagen="/img/peli2.jpg"
          titulo="Código Sombra"
          sinopsis="Acción / Suspenso • 1h 55m • Un agente encubierto contra el reloj."
        />
        <TarjetaPelicula
          imagen="/img/peli3.jpg"
          titulo="El Último Acorde"
          sinopsis="Drama Musical • 2h 05m • La historia de una banda que marcó una época."
        />
        <TarjetaPelicula
          imagen="/img/peli4.jpg"
          titulo="Guardianes del Bosque"
          sinopsis="Animación • 1h 42m • Una travesía mágica para toda la familia."
        />
        <TarjetaPelicula
          imagen="/img/peli5.jpg"
          titulo="X-men"
          sinopsis="Animación • 1h 42m • Una travesía mágica para toda la familia."
        />
      </div>
    </section>
  );
}

export default Cartelera;
