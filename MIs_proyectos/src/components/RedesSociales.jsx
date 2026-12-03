function RedesSociales() {
  return (
    <section id="comunidad" className="seccion">
      <h2 className="seccion-titulo">Redes sociales</h2>
      <div className="grid-cinco">
        <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-card">
          <img src="/img/facebook.png" alt="Facebook" className="social-icon" />
          <span>Facebook</span>
        </a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-card">
          <img src="/img/instagram.png" alt="Instagram" className="social-icon" />
          <span>Instagram</span>
        </a>
        <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-card">
          <img src="/img/youtube.png" alt="YouTube" className="social-icon" />
          <span>YouTube</span>
        </a>
        <a href="https://discord.com" target="_blank" rel="noreferrer" className="social-card">
          <img src="/img/discord.png" alt="Discord" className="social-icon" />
          <span>Discord</span>
        </a>
        <a href="https://x.com" target="_blank" rel="noreferrer" className="social-card">
          <img src="/img/x.png" alt="X" className="social-icon" />
          <span>X (Twitter)</span>
        </a>
      </div>
    </section>
  );
}

export default RedesSociales;
