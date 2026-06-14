import { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  getDocs
} from "firebase/firestore";
import { db } from "../firebase/firebase";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function Calificaciones() {
  const [alumnos, setAlumnos] = useState([]);
  const [listaCalificaciones, setListaCalificaciones] = useState([]);

  const [alumnoId, setAlumnoId] = useState("");
  const [alumnoNombre, setAlumnoNombre] = useState("");
  const [parcial, setParcial] = useState("");

  const [lenguajes, setLenguajes] = useState("");
  const [saberes, setSaberes] = useState("");
  const [etica, setEtica] = useState("");
  const [humano, setHumano] = useState("");

  useEffect(() => {
    obtenerAlumnos();
    obtenerCalificaciones();
  }, []);

  const obtenerAlumnos = async () => {
    const datos = await getDocs(collection(db, "alumnos"));

    const lista = datos.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }));

    setAlumnos(lista);
  };

  const obtenerCalificaciones = async () => {
    const datos = await getDocs(collection(db, "calificaciones"));

    const lista = datos.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }));

    

    setListaCalificaciones(lista);
  };
  const exportarExcel = () => {
  const datos = listaCalificaciones.map((calificacion) => ({
    Alumno: calificacion.alumnoNombre,
    Parcial: calificacion.parcial,
    Lenguajes: calificacion.lenguajes,
    "Saberes y Pensamiento Científico":
      calificacion.saberesPensamientoCientifico,
    "Ética, Naturaleza y Sociedades":
      calificacion.eticaNaturalezaSociedades,
    "De lo Humano y lo Comunitario":
      calificacion.humanoComunitario,
    Promedio: calificacion.promedio,
    Desempeño: calificacion.desempeno
  }));

  const hoja = XLSX.utils.json_to_sheet(datos);

  const libro = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    libro,
    hoja,
    "Calificaciones"
  );

  const archivoExcel = XLSX.write(libro, {
    bookType: "xlsx",
    type: "array"
  });

  const archivo = new Blob(
    [archivoExcel],
    {
      type:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    }
  );

  saveAs(
    archivo,
    "Calificaciones_Primaria.xlsx"
  );
};
const generarPDF = (calificacion) => {
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text("Boleta de Evaluación", 70, 20);

  doc.setFontSize(12);

  doc.text(`Alumno: ${calificacion.alumnoNombre}`, 14, 40);
  doc.text(`Parcial: ${calificacion.parcial}`, 14, 50);

  doc.text(
    `Promedio: ${calificacion.promedio}`,
    14,
    60
  );

  doc.text(
    `Desempeño: ${calificacion.desempeno}`,
    14,
    70
  );

  autoTable(doc, {
    startY: 80,
    head: [[
      "Campo Formativo",
      "Calificación"
    ]],
    body: [
      [
        "Lenguajes",
        calificacion.lenguajes
      ],
      [
        "Saberes y Pensamiento Científico",
        calificacion.saberesPensamientoCientifico
      ],
      [
        "Ética, Naturaleza y Sociedades",
        calificacion.eticaNaturalezaSociedades
      ],
      [
        "De lo Humano y lo Comunitario",
        calificacion.humanoComunitario
      ]
    ]
  });

  doc.text(
    "______________________",
    20,
    230
  );

  doc.text(
    "Firma del Maestro",
    35,
    240
  );

  doc.text(
    "______________________",
    120,
    230
  );

  doc.text(
    "Firma del Director",
    135,
    240
  );

  doc.save(
    `Boleta_${calificacion.alumnoNombre}.pdf`
  );
};
  const calcularPromedio = () => {
    const promedio =
      (
        Number(lenguajes) +
        Number(saberes) +
        Number(etica) +
        Number(humano)
      ) / 4;

    return promedio.toFixed(1);
  };

  const obtenerDesempeno = () => {
    const promedio = Number(calcularPromedio());

    if (promedio >= 9) {
      return "Excelente";
    }

    if (promedio >= 7) {
      return "Satisfactorio";
    }

    if (promedio >= 6) {
      return "Requiere apoyo";
    }

    return "Riesgo académico";
  };

  const guardarCalificaciones = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "calificaciones"), {
        alumnoId,
        alumnoNombre,
        parcial,
        lenguajes: Number(lenguajes),
        saberesPensamientoCientifico: Number(saberes),
        eticaNaturalezaSociedades: Number(etica),
        humanoComunitario: Number(humano),
        promedio: Number(calcularPromedio()),
        desempeno: obtenerDesempeno()
      });

      alert("Calificaciones guardadas correctamente");

      setAlumnoId("");
      setAlumnoNombre("");
      setParcial("");

      setLenguajes("");
      setSaberes("");
      setEtica("");
      setHumano("");

      obtenerCalificaciones();

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Captura de Calificaciones</h1>

      <form onSubmit={guardarCalificaciones}>

        <select
          value={alumnoId}
          onChange={(e) => {
            setAlumnoId(e.target.value);

            const alumno = alumnos.find(
              a => a.id === e.target.value
            );

            setAlumnoNombre(alumno?.nombre || "");
          }}
          required
        >
          <option value="">
            Seleccione un alumno
          </option>

          {alumnos.map((alumno) => (
            <option
              key={alumno.id}
              value={alumno.id}
            >
              {alumno.nombre}
            </option>
          ))}
        </select>

        <br />

        <br />
        <br />

<button
  type="button"
  onClick={exportarExcel}
>
  Descargar Excel
</button>

        <select
          value={parcial}
          onChange={(e) => setParcial(e.target.value)}
          required
        >
          <option value="">
            Seleccione un parcial
          </option>

          <option>Parcial 1</option>
          <option>Parcial 2</option>
          <option>Parcial 3</option>
        </select>

        <br /><br />

        <input
          type="number"
          min="0"
          max="10"
          placeholder="Lenguajes"
          value={lenguajes}
          onChange={(e) => setLenguajes(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="number"
          min="0"
          max="10"
          placeholder="Saberes y Pensamiento Científico"
          value={saberes}
          onChange={(e) => setSaberes(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="number"
          min="0"
          max="10"
          placeholder="Ética, Naturaleza y Sociedades"
          value={etica}
          onChange={(e) => setEtica(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="number"
          min="0"
          max="10"
          placeholder="De lo Humano y lo Comunitario"
          value={humano}
          onChange={(e) => setHumano(e.target.value)}
          required
        />

        <br /><br />

        <h3>
          Promedio: {calcularPromedio()}
        </h3>

        <h3>
          Desempeño: {obtenerDesempeno()}
        </h3>

        <button type="submit">
          Guardar Calificaciones
        </button>

      </form>

      <hr />

      <h2>Calificaciones Registradas</h2>

      <table border="1" cellPadding="10">
        <thead>
         <tr>
  <th>Alumno</th>
  <th>Parcial</th>
  <th>Promedio</th>
  <th>Desempeño</th>
  <th>Boleta</th>
</tr>
        </thead>

        <tbody>
          {listaCalificaciones.map((calificacion) => (
            <tr key={calificacion.id}>
              <td>{calificacion.alumnoNombre}</td>
              <td>{calificacion.parcial}</td>
              <td>{calificacion.promedio}</td>
              <td>{calificacion.desempeno}</td>
              <td>
  <button
    type="button"
    onClick={() =>
      generarPDF(calificacion)
    }
  >
    Descargar PDF
  </button>
</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default Calificaciones;