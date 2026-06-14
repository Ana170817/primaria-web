import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";

function Login() {
    const [correo, setCorreo] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const iniciarSesion = async (e) => {
        e.preventDefault();

        try {
            await signInWithEmailAndPassword(
                auth,
                correo,
                password
            );

            navigate("/dashboard");;
        } catch (error) {
            alert("Error: " + error.message);
        }
    };

    return (
        <div style={{ padding: "50px" }}>
            <h1>Inicio de Sesión</h1>

            <form onSubmit={iniciarSesion}>
                <input
                    type="email"
                    placeholder="Correo"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <br /><br />

                <button type="submit">
                    Iniciar sesión
                </button>
            </form>
        </div>
    );
}

export default Login;