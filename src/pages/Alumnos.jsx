import { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  getDocs
} from "firebase/firestore";
import { db } from "../firebase/firebase";

function Alumnos() {
  const [nombre, setNombre] = useState("");
  const [curp, setCurp] = useState("");
  const [fechaNacimiento, setFechaNacimiento] = useState("");
  const [grado, setGrado] = useState("");
  const [grupo, setGrupo] = useState("");
  const [tutor, setTutor] = useState("");
  const [telefono, setTelefono] = useState("");

  const [listaAlumnos, setListaAlumnos] = useState([]);

  const generarMatricula = () => {
    return Date.now().toString();
  };

  const obtenerAlumnos = async () => {
    const datos = await getDocs(collection(db, "alumnos"));

    const alumnos = datos.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }));

    setListaAlumnos(alumnos);
  };

  useEffect(() => {
    obtenerAlumnos();
  }, []);

  const guardarAlumno = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "alumnos"), {
        matricula: generarMatricula(),
        nombre,
        curp,
        fechaNacimiento,
        grado,
        grupo,
        tutor,
        telefono,
        estado: "Activo"
      });

      alert("Alumno registrado correctamente");

      setNombre("");
      setCurp("");
      setFechaNacimiento("");
      setGrado("");
      setGrupo("");
      setTutor("");
      setTelefono("");

      obtenerAlumnos();

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Registro de Alumnos</h1>

      <form onSubmit={guardarAlumno}>

        <input
          type="text"
          placeholder="Nombre completo"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="CURP"
          value={curp}
          onChange={(e) => setCurp(e.target.value)}
          required
        />

        <br /><br />

        <label>Fecha de nacimiento:</label>

        <br />

        <input
          type="date"
          value={fechaNacimiento}
          onChange={(e) => setFechaNacimiento(e.target.value)}
          required
        />

        <br /><br />

        <select
          value={grado}
          onChange={(e) => setGrado(e.target.value)}
          required
        >
          <option value="">Seleccione grado</option>
          <option>1°</option>
          <option>2°</option>
          <option>3°</option>
          <option>4°</option>
          <option>5°</option>
          <option>6°</option>
        </select>

        <br /><br />

        <select
          value={grupo}
          onChange={(e) => setGrupo(e.target.value)}
          required
        >
          <option value="">Seleccione grupo</option>
          <option>A</option>
          <option>B</option>
          <option>C</option>
        </select>

        <br /><br />

        <input
          type="text"
          placeholder="Nombre del tutor"
          value={tutor}
          onChange={(e) => setTutor(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Teléfono"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">
          Guardar Alumno
        </button>

      </form>

      <hr />

      <h2>Lista de Alumnos</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Matrícula</th>
            <th>Nombre</th>
            <th>Grado</th>
            <th>Grupo</th>
            <th>Tutor</th>
          </tr>
        </thead>

        <tbody>
          {listaAlumnos.map((alumno) => (
            <tr key={alumno.id}>
              <td>{alumno.matricula}</td>
              <td>{alumno.nombre}</td>
              <td>{alumno.grado}</td>
              <td>{alumno.grupo}</td>
              <td>{alumno.tutor}</td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default Alumnos;