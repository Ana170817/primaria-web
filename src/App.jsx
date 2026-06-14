import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Maestros from "./pages/Maestros";
import Alumnos from "./pages/Alumnos";
import Calificaciones from "./pages/Calificaciones";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/maestros"
          element={<Maestros />}
        />

         <Route
  path="/alumnos"
  element={<Alumnos />}
/>

<Route
  path="/calificaciones"
  element={<Calificaciones />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;