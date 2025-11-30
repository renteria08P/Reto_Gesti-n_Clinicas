import Clinicas from "./Componentes/Clinicas";
import Medicos from "./Componentes/Medicos";
import Pacientes from "./Componentes/Pacientes";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h2>Reto  Gestión Clínicas</h2>

      <div className="cards-row">
        <Clinicas />
        <Medicos />
        <Pacientes />
      </div>
    </div>
  );
}

export default App;
