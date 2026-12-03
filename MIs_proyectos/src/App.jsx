import "./App.css";
import Menu from "./components/Menu";
import Cabecera from "./components/Cabecera";
import TiempoActual from "./components/TiempoActual";
import ExperienciaSalas from "./components/ExperienciaSalas";
import Cartelera from "./components/Cartelera";
import RedesSociales from "./components/RedesSociales";

function App() {
  return (
    <div className="contenedor-principal">
      <Menu />
      <Cabecera />
      <TiempoActual />
      <main>
        <ExperienciaSalas />
        <Cartelera />
        <RedesSociales />
      </main>
    </div>
  );
}

export default App;
