import { Link } from "react-router-dom";


function Dashboard() {
    return (
        <div style={{ padding: "30px" }}>
            <h1>Sistema Escolar Primaria</h1>

            <h2>Menú Principal</h2>

            <ul>
  <li>
    <Link to="/maestros">
      Registrar maestros
    </Link>
  </li>

  <li>
    <Link to="/alumnos">
      Registrar alumnos
    </Link>
  </li>

  <li>
  <Link to="/calificaciones">
    Capturar calificaciones
  </Link>
</li>

  <li>Asistencias</li>

  <li>Reportes</li>
</ul>
        </div>
    );
}

export default Dashboard;
