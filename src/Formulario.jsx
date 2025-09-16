import { useState, useContext } from "react";
import contextoError from "./Contexto";

function Formulario({ crearColor }) {
    const [valorInput, setValorInput] = useState("");
    const { error, setError, msgError, setMsgError } = useContext(contextoError);

    const handleSubmit = async (evento) => {
        evento.preventDefault();
        setError(false);

        // Validación formato: "numero,numero,numero"
        if (/^([0-9]{1,3},){2}[0-9]{1,3}$/.test(valorInput)) {
            let valores = valorInput.split(",").map(Number);

            // Validación de rango 0-255
            if (valores.every(n => n >= 0 && n <= 255)) {
                const [r, g, b] = valores;

                try {
                    const respuesta = await fetch("https://todo-colores-6.onrender.com/colores/nuevo", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ r, g, b })
                    });

                    const data = await respuesta.json();

                    if (data.error) {
                        setMsgError(data.error);
                        setError(true);
                    } else {
                        crearColor({ id: data._id, r, g, b });
                        setValorInput("");
                    }

                } catch (error) {
                    setMsgError("Error al crear el color");
                    setError(true);
                }

                return; // importante para que no siga al final
            }
        }

        // Si falla la validación
        setMsgError("Debes escribir tres valores entre 0 y 255");
        setError(true);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="rrr,ggg,bbb"
                value={valorInput}
                onChange={(evento) => setValorInput(evento.target.value)}
            />
            <p className={`error ${error ? "visible" : ""}`}>
                {msgError}
            </p>
            <input type="submit" value="Crear color" />
        </form>
    );
}

export default Formulario;
