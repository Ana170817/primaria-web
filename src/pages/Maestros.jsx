import { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  getDocs
} from "firebase/firestore";
import { db } from "../firebase/firebase";

function Maestros() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [grupo, setGrupo] = useState("");

  const [listaMaestros, setListaMaestros] = useState([]);

  const obtenerMaestros = async () => {
    const datos = await getDocs(collection(db, "maestros"));

    const maestros = datos.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setListaMaestros(maestros);
  };

  useEffect(() => {
    obtenerMaestros();
  }, []);

  const guardarMaestro = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "maestros"), {
        nombre,
        correo,
        grupo,
        rol: "maestro",
      });

      alert("Maestro registrado correctamente");

      setNombre("");
      setCorreo("");
      setGrupo("");

      obtenerMaestros();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Registro de Maestros</h1>

      <form onSubmit={guardarMaestro}>
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <br /><br />

        <input
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Grupo asignado"
          value={grupo}
          onChange={(e) => setGrupo(e.target.value)}
        />

        <br /><br />

        <button type="submit">
          Guardar Maestro
        </button>
      </form>

      <hr />

      <h2>Lista de Maestros</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Grupo</th>
          </tr>
        </thead>

        <tbody>
          {listaMaestros.map((maestro) => (
            <tr key={maestro.id}>
              <td>{maestro.nombre}</td>
              <td>{maestro.correo}</td>
              <td>{maestro.grupo}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Maestros;