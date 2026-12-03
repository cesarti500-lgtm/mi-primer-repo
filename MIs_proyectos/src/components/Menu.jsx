function Menu() {
  return (
    <nav className="menu-superior">
      <a href="#inicio" className="menu-item">Inicio</a>
      <a href="#cartelera" className="menu-item">Cartelera</a>
      <a href="#experiencia" className="menu-item">Salas</a>
      <a href="#comunidad" className="menu-item">Comunidad</a>
      <a href="#promociones" className="menu-item">Promociones</a>
      <a
        href="https://www.imdb.com/"
        target="_blank"
        rel="noreferrer"
        className="menu-item"
      >
        IMDb
      </a>
    </nav>
  );
}

export default Menu;
